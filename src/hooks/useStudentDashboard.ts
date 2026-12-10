'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DEFAULT_PROGRAMME, normalizeProgrammeCode, type ProgrammeCode } from '@/lib/programmes';
import { resolveFeeAmount } from '@/lib/feeResolver';

export const calculateApplicationStatus = (
  currentStatus: string | undefined,
  submit: boolean,
  formFeePaid: boolean,
  isFeePaidNow: boolean
): string => {
  if (submit) {
    return (currentStatus === 'submitted' || formFeePaid || isFeePaidNow) ? 'submitted' : 'payment_pending';
  }
  return currentStatus || 'draft';
};

export const useStudentDashboard = () => {
  const { user, profile, refreshProfile } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Local UI state
  const [uploading, setUploading] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);

  // Sync profile to local state
  useEffect(() => {
    if (profile) {
      setEditName(profile.full_name || '');
      setEditPhone(profile.phone || '');
    }
  }, [profile]);

  // Query: Static Data (Programmes, Sessions, Centres + programme fees, Combos, Fees)
  const { data: staticData, isLoading: loadingStatic } = useQuery({
    queryKey: ['dashboard-static'],
    queryFn: async () => {
      const [progRes, sessRes, centreRes, cpFeesRes, comboRes, feeRes] = await Promise.all([
        supabase.from('programmes').select('*').order('sort_order', { ascending: true }),
        supabase.from('sessions').select('*').eq('status', 'open'),
        supabase.from('centres').select('*').eq('active', true),
        supabase.from('centre_programme_fees').select('*'),
        supabase.from('subject_combinations').select('*').eq('active', true),
        supabase.from('fees').select('programme_code, name, amount, description'),
      ]);
      return {
        programmes: progRes.data || [],
        sessions: sessRes.data || [],
        centres: centreRes.data || [],
        centreProgrammeFees: cpFeesRes.data || [],
        combos: comboRes.data || [],
        fees: feeRes.data || [],
      };
    },
    staleTime: 1000 * 60 * 15, // 15 minutes
  });

  // Query: User Application Data (single query with joined O-level results)
  const { data: userData, isLoading: loadingUser, isError: userQueryError } = useQuery({
    queryKey: ['dashboard-user', user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data: appData, error } = await supabase
        .from('applications')
        .select('*, olevel_results(*)')
        .eq('user_id', user.id)
        .maybeSingle();
      if (error) throw error;
      return {
        application: appData ? { ...appData, olevel_results: undefined } : null,
        olevelResults: appData?.olevel_results || [],
      };
    },
    enabled: !!user,
    retry: 2,
    refetchInterval: 15000,
    refetchOnWindowFocus: true,
  });

  const loading = loadingStatic || loadingUser;
  // Only treat as null if query succeeded — errors should not fall through to the form
  const application = userQueryError ? undefined : (userData?.application || null);
  const programmeCode: ProgrammeCode = normalizeProgrammeCode(application?.programme_code, DEFAULT_PROGRAMME);

  const reconciledApplication = useRef<string | null>(null);
  useEffect(() => {
    if (!user || !application?.id || application.form_fee_paid || reconciledApplication.current === application.id) return;
    reconciledApplication.current = application.id;
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) return;
      const response = await fetch('/api/paystack-reconcile', {
        method: 'POST', headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (!response.ok) throw new Error('Payment reconciliation is temporarily unavailable');
      await queryClient.invalidateQueries({ queryKey: ['dashboard-user', user.id] });
    }).catch(error => { console.error('[dashboard-payment-reconciliation]', error.message); });
  }, [user?.id, application?.id, application?.form_fee_paid, queryClient]);

  const olevelResults = userData?.olevelResults || [];
  const programmes = staticData?.programmes || [];

  // Filter sessions, centres, and combinations strictly by active programme
  const sessions = (staticData?.sessions || []).filter(
    (s: any) => !s.programme_code || normalizeProgrammeCode(s.programme_code) === programmeCode
  );

  const cpFees = staticData?.centreProgrammeFees || [];
  const centres = (staticData?.centres || []).filter((c: any) => {
    const progRow = cpFees.find((cp: any) => cp.centre_id === c.id && cp.programme_code === programmeCode);
    if (progRow) return progRow.active !== false;
    // Before Part B seeds centre_programme_fees for JUPEB, legacy centres apply to IJMB only
    return programmeCode === 'IJMB' && c.active !== false;
  });

  const combos = (staticData?.combos || []).filter(
    (c: any) => normalizeProgrammeCode(c.programme_code, 'IJMB') === programmeCode
  );

  // Deduplicate combinations by name if legacy DB has duplicate IJMB seed rows
  const uniqueCombos = combos.filter((c: any, idx: number, arr: any[]) =>
    arr.findIndex((other: any) => other.name === c.name) === idx
  );

  const allFees = staticData?.fees || [];
  const formFee = resolveFeeAmount({
    programmeCode,
    feeType: 'form_fee',
    programmeFees: allFees,
  });
  const acceptanceFee = resolveFeeAmount({
    programmeCode,
    feeType: 'acceptance_fee',
    programmeFees: allFees,
  });

  // Auto-create a draft application for new users.
  // Also resets any payment_pending application that was created without the form
  // being completed (e.g. from a previous pay-first session) back to draft.
  const autoCreateRef = useRef(false);
  useEffect(() => {
    if (!user || loadingUser || userQueryError) return;
    if (userData === undefined || userData === null || autoCreateRef.current) return;

    const app = userData.application;
    if (app === null) {
      autoCreateRef.current = true;
      const metaProg = normalizeProgrammeCode(user.user_metadata?.programme_code, DEFAULT_PROGRAMME);
      supabase.from('applications').insert({
        user_id: user.id,
        status: 'draft',
        programme_code: metaProg,
      }).then(() => {
        queryClient.invalidateQueries({ queryKey: ['dashboard-user', user.id] });
      });
    } else if (
      app.status === 'payment_pending' &&
      !app.form_fee_paid &&
      !app.subject_combination_id
    ) {
      autoCreateRef.current = true;
      supabase.from('applications')
        .update({ status: 'draft', updated_at: new Date().toISOString() })
        .eq('id', app.id)
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ['dashboard-user', user.id] });
        });
    }
  }, [user?.id, loadingUser, userData, userQueryError, queryClient]);

  // Mutation: Switch Programme (only allowed before payment & while in draft/payment_pending)
  const switchProgrammeMutation = useMutation({
    mutationFn: async (newProgramme: ProgrammeCode) => {
      if (!user || !application?.id) throw new Error('Application not found');
      if (application.form_fee_paid || !['draft', 'payment_pending'].includes(application.status)) {
        throw new Error('Programme cannot be changed after payment or submission.');
      }
      if (normalizeProgrammeCode(application.programme_code) === newProgramme) return newProgramme;

      const { error } = await supabase
        .from('applications')
        .update({
          programme_code: newProgramme,
          preferred_centre_id: null,
          subject_combination_id: null,
          session_id: null,
          status: 'draft',
          updated_at: new Date().toISOString(),
        })
        .eq('id', application.id)
        .eq('user_id', user.id);

      if (error) throw error;
      return newProgramme;
    },
    onSuccess: async (newProgramme) => {
      await queryClient.invalidateQueries({ queryKey: ['dashboard-user', user?.id] });
      toast({
        title: `Switched to ${newProgramme}`,
        description: 'Please select your study centre and subject combination for this programme.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Unable to change programme',
        description: error?.message || 'Programme cannot be changed.',
        variant: 'destructive',
      });
    },
  });

  // Mutation: Save Application
  const saveMutation = useMutation({
    mutationFn: async ({ data, submit, silent }: { data: any; submit: boolean; silent: boolean }) => {
      if (!user) return;
      const lockedStatuses = ['submitted', 'review', 'admitted', 'fees_pending', 'active', 'rejected'];
      const isLocked = application?.status && lockedStatuses.includes(application.status);
      if (isLocked && !submit) {
        if (!silent) toast({ title: 'Application locked', description: 'Your application has been submitted and can no longer be edited.', variant: 'destructive' });
        return;
      }

      if (submit) {
        const { data: freshApp } = await supabase
          .from('applications')
          .select('passport_path, olevel_path')
          .eq('user_id', user.id)
          .maybeSingle();

        if (!freshApp?.passport_path) {
          toast({ title: 'Passport required', description: 'Please upload your passport photo before submitting.', variant: 'destructive' });
          throw new Error('Passport required');
        }
        if (!data.olevel_awaiting && !freshApp?.olevel_path) {
          toast({ title: 'O-Level result required', description: 'Please upload your O-Level result before submitting.', variant: 'destructive' });
          throw new Error('O-Level result required');
        }
      }

      const { olevelResults: newOlevels, olevel_awaiting, ...appData } = data;

      const currentStatus = application?.status;
      const formFeePaid = !!application?.form_fee_paid;
      const isFeePaidNow = !!appData.form_fee_paid;

      const statusForSave = calculateApplicationStatus(currentStatus, submit, formFeePaid, isFeePaidNow);

      const payload: any = {
        user_id: user.id,
        status: statusForSave,
        programme_code: application?.programme_code || normalizeProgrammeCode(appData.programme_code || user.user_metadata?.programme_code),
        updated_at: new Date().toISOString(),
      };

      if (appData.programme_data && typeof appData.programme_data === 'object') {
        payload.programme_data = appData.programme_data;
      }

      const textFields = [
        'surname', 'first_name', 'middle_name', 'gender', 'state_of_origin',
        'lga', 'residential_address', 'guardian_phone', 'intended_course',
        'olevel_exam_type', 'olevel_exam_year', 'olevel_exam_number',
      ];

      textFields.forEach(field => {
        if (appData[field] !== undefined && appData[field] !== '') {
          payload[field] = appData[field];
        }
      });

      const uuidFields = ['session_id', 'preferred_centre_id', 'subject_combination_id'];
      uuidFields.forEach(field => {
        if (appData[field] && appData[field] !== '') {
          payload[field] = appData[field];
        } else {
          payload[field] = null;
        }
      });

      if (appData.date_of_birth && appData.date_of_birth !== '') {
        payload.date_of_birth = appData.date_of_birth;
      }

      if (olevel_awaiting !== undefined) {
        payload.olevel_status = olevel_awaiting ? 'awaiting' : 'uploaded';
      }

      let res;
      const existingId = application?.id || (await supabase
        .from('applications')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle()
      ).data?.id;

      if (existingId) {
        // Never overwrite programme_code during a normal form save if already set in DB
        if (application?.programme_code) delete payload.programme_code;
        res = await supabase.from('applications').update(payload).eq('id', existingId).select().single();
      } else {
        res = await supabase.from('applications').insert(payload).select().single();
      }

      if (res.error) {
        throw res.error;
      }

      const savedApp = res.data;

      if (savedApp && newOlevels && Array.isArray(newOlevels)) {
        await supabase.from('olevel_results').delete().eq('application_id', savedApp.id);

        if (newOlevels.length > 0) {
          const resultsToInsert = newOlevels.map((r: any) => ({
            application_id: savedApp.id,
            subject: r.subject,
            exam_type: r.exam_type,
            exam_year: r.exam_year,
            grade: r.grade,
          }));

          await supabase.from('olevel_results').insert(resultsToInsert);
        }
      }

      return { submit, silent };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['dashboard-user', user?.id] });
      if (data?.submit) {
        toast({ title: 'Application submitted for review!' });
        window.scrollTo(0, 0);
      } else if (!data?.silent) {
        toast({ title: 'Application saved successfully.' });
      }
    },
    onError: (error: any, variables) => {
      const isFirstSave = !variables.data?.id;
      if (!variables.silent || isFirstSave) {
        console.error('Save error:', error);
        toast({ title: 'Error saving', description: error.message || 'Failed to save application. Please try again.', variant: 'destructive' });
      }
    },
  });

  const saveApplication = async (data: any, submit = false, silent = false) => {
    await saveMutation.mutateAsync({ data, submit, silent });
  };

  const handleFileUpload = async (type: 'passport' | 'olevel') => {
    if (!user) return;

    if (!application?.id) {
      const metaProg = normalizeProgrammeCode(user.user_metadata?.programme_code, DEFAULT_PROGRAMME);
      const { data, error } = await supabase.from('applications').insert({
        user_id: user.id,
        status: 'draft',
        programme_code: metaProg,
      }).select().single();
      if (error || !data) {
        toast({ title: 'Error', description: 'Could not initialize application. Please try saving the form first.', variant: 'destructive' });
        return;
      }
      queryClient.setQueryData(['dashboard-user', user.id], (old: any) => ({ ...old, application: data }));
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.jpg,.jpeg,.png,.pdf';
    input.onchange = async (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        toast({ title: 'File too large', description: 'Max 5MB allowed', variant: 'destructive' });
        return;
      }

      const allowed = ['image/jpeg', 'image/png', 'application/pdf'];
      if (!allowed.includes(file.type)) {
        toast({ title: 'Invalid file type', description: 'Only JPG, PNG, and PDF are allowed', variant: 'destructive' });
        return;
      }

      setUploading(type);

      let uploadFile: File | Blob = file;
      let uploadMime = file.type;
      if (file.type === 'image/jpeg' || file.type === 'image/png') {
        try {
          const compressed = await new Promise<Blob>((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
              const MAX = 1024;
              let { width, height } = img;
              if (width > MAX || height > MAX) {
                if (width > height) { height = Math.round(height * MAX / width); width = MAX; }
                else { width = Math.round(width * MAX / height); height = MAX; }
              }
              const canvas = document.createElement('canvas');
              canvas.width = width; canvas.height = height;
              canvas.getContext('2d')!.drawImage(img, 0, 0, width, height);
              canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Compression failed')), 'image/jpeg', 0.82);
            };
            img.onerror = reject;
            img.src = URL.createObjectURL(file);
          });
          uploadFile = compressed;
          uploadMime = 'image/jpeg';
        } catch {
          // If compression fails, upload original
        }
      }

      const ext = uploadMime === 'image/jpeg' ? 'jpg' : uploadMime === 'image/png' ? 'png' : 'pdf';
      const path = `${user.id}/${type}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('student-documents')
        .upload(path, uploadFile, { contentType: uploadMime, upsert: true });

      if (uploadError) {
        toast({ title: 'Upload failed', description: uploadError.message, variant: 'destructive' });
        setUploading(null);
        return;
      }

      const appId = application?.id || (await supabase.from('applications').select('id').eq('user_id', user.id).maybeSingle()).data?.id;
      if (appId) {
        const column = type === 'passport' ? 'passport_path' : 'olevel_path';
        const updateData: Record<string, any> = {
          [column]: path,
          updated_at: new Date().toISOString(),
        };
        if (type === 'olevel' && application?.olevel_status === 'awaiting') {
          updateData.olevel_status = 'pending';
        }
        await supabase.from('applications').update(updateData).eq('id', appId);
      }

      queryClient.invalidateQueries({ queryKey: ['dashboard-user', user.id] });
      toast({ title: `${type === 'passport' ? 'Passport photo' : 'O-Level result'} uploaded successfully!` });
      setUploading(null);
    };
    input.click();
  };

  const updateProfile = async () => {
    if (!user) return;
    const { error } = await supabase.from('profiles').update({ full_name: editName, phone: editPhone }).eq('id', user.id);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Profile updated!' });
      await refreshProfile();
      setEditingProfile(false);
    }
  };

  const handlePaymentSuccess = async (paymentType: string = 'form_fee', _amountPaid?: number, _reference?: string) => {
    if (!application?.id) return;

    await queryClient.invalidateQueries({ queryKey: ['dashboard-user', user?.id] });
    const serverMessages: Record<string, string> = {
      form_fee: 'Your application has been submitted and is now under review.',
      acceptance_fee: 'Acceptance confirmed. You can now pay your programme fees.',
      tuition_fee: 'Tuition fee paid. You are now an active student!',
      hostel_fee: 'Hostel fee confirmed.',
      exam_fee: 'Exam fee confirmed.',
    };
    toast({ title: 'Payment Successful!', description: serverMessages[paymentType] || 'Payment recorded successfully.' });
  };

  const fetchData = async () => {
    await queryClient.invalidateQueries({ queryKey: ['dashboard-user', user?.id] });
    await queryClient.invalidateQueries({ queryKey: ['dashboard-static'] });
  };

  return {
    user,
    profile,
    application,
    programmeCode,
    programmes,
    allFees,
    olevelResults,
    sessions,
    centres,
    combos: uniqueCombos,
    formFee,
    acceptanceFee,
    loading,
    loadError: userQueryError,
    saving: saveMutation.isPending,
    switchingProgramme: switchProgrammeMutation.isPending,
    uploading,
    editName,
    setEditName,
    editPhone,
    setEditPhone,
    editingProfile,
    setEditingProfile,
    saveApplication,
    switchProgramme: switchProgrammeMutation.mutateAsync,
    handleFileUpload,
    updateProfile,
    handlePaymentSuccess,
    fetchData,
  };
};
