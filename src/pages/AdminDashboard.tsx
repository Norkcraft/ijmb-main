'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/hooks/use-toast';
import SEOHead from '@/components/SEOHead';
import { useRouter, useSearchParams } from "next/navigation";
import AdminDashboardOverview from '@/components/admin/AdminDashboardOverview';
import AdminApplications from '@/components/admin/AdminApplications';
import AdminCentres from '@/components/admin/AdminCentres';
import AdminSubjects from '@/components/admin/AdminSubjects';
import AdminSessions from '@/components/admin/AdminSessions';
import AdminPayments from '@/components/admin/AdminPayments';
import AdminFees from '@/components/admin/AdminFees';
import AdminStudents from '@/components/admin/AdminStudents';
import AdminMessaging from '@/components/admin/AdminMessaging';
import AdminEmailLogs from '@/components/admin/AdminEmailLogs';
import AdminAdmittedDocuments from '@/components/admin/AdminAdmittedDocuments';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminMobileHeader } from '@/components/admin/AdminMobileHeader';
import type { ProgrammeCode } from '@/lib/programmes';

export type AdminProgrammeFilter = 'ALL' | ProgrammeCode;

function parseAdminProgrammeFilter(raw: string | null | undefined): AdminProgrammeFilter {
  const upper = (raw || '').trim().toUpperCase();
  if (upper === 'IJMB' || upper === 'JUPEB') return upper;
  return 'ALL';
}

const AdminDashboard = () => {
  const { signOut, user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams?.get('tab') || 'overview';
  const programmeFilter = parseAdminProgrammeFilter(searchParams?.get('programme'));
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newNotifications, setNewNotifications] = useState(false);
  const [newStudentNotification, setNewStudentNotification] = useState(false);

  const setProgrammeFilter = (next: AdminProgrammeFilter) => {
    const params = new URLSearchParams(searchParams?.toString() || '');
    if (next === 'ALL') {
      params.delete('programme');
    } else {
      params.set('programme', next.toLowerCase());
    }
    const qs = params.toString();
    router.replace(qs ? `/portal-admin?${qs}` : '/portal-admin');
  };

  useEffect(() => {
    // Listen for new payments in real-time
    const paymentsChannel = supabase
      .channel('admin-dashboard-payments')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'payments' },
        (payload) => {
          const payment = payload.new;
          const prog = payment.programme_code ? `${payment.programme_code} · ` : '';
          toast({
            title: "New Payment Received!",
            description: `${prog}Amount: ₦${payment.amount?.toLocaleString()}`,
            duration: 10000,
          });
          setNewNotifications(true);
        }
      )
      .subscribe();

    // Listen for new student registrations in real-time
    const studentsChannel = supabase
      .channel('admin-dashboard-students')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'profiles' },
        (payload) => {
          const profile = payload.new;
          if (profile.role === 'student') {
            toast({
              title: "New Student Registered!",
              description: `${profile.full_name || 'A new student'} just signed up.`,
              duration: 10000,
            });
            setNewStudentNotification(true);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(paymentsChannel);
      supabase.removeChannel(studentsChannel);
    };
  }, [toast]);

  useEffect(() => {
    if (currentTab === 'payments') setNewNotifications(false);
  }, [currentTab]);

  const showProgrammeSwitcher = currentTab !== 'emails';

  return (
    <>
      <SEOHead title="Admin Dashboard – IJMB & JUPEB Portal" description="Admissions admin dashboard for managing IJMB and JUPEB applications." canonical="https://www.ijmb.info/portal-admin" />

      <div className="flex h-screen bg-muted/20 overflow-hidden">
        {/* Sidebar (Desktop) */}
        <AdminSidebar
          user={user}
          signOut={signOut}
          newNotifications={newNotifications}
          newStudentNotification={newStudentNotification}
        />

        {/* Mobile Header & Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <AdminMobileHeader
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            signOut={signOut}
            newNotifications={newNotifications}
            newStudentNotification={newStudentNotification}
          />

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto bg-muted/20">
            <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6">

              {/* Top Bar: Page Title + Global Programme Filter */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-heading font-bold text-foreground capitalize">
                    {currentTab === 'overview' ? 'Admissions Overview' : currentTab}
                  </h1>
                  <p className="text-muted-foreground text-xs mt-0.5">
                    IJMB &amp; JUPEB Admin Portal · {programmeFilter === 'ALL' ? 'All Programmes' : `${programmeFilter} Only`}
                  </p>
                </div>

                {showProgrammeSwitcher && (
                  <div className="inline-flex items-center rounded-xl border bg-white p-1 shadow-sm" role="group" aria-label="Filter by Programme">
                    {(
                      [
                        { value: 'ALL', label: 'All Programmes' },
                        { value: 'IJMB', label: 'IJMB' },
                        { value: 'JUPEB', label: 'JUPEB' },
                      ] as { value: AdminProgrammeFilter; label: string }[]
                    ).map((opt) => {
                      const active = programmeFilter === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setProgrammeFilter(opt.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            active
                              ? opt.value === 'JUPEB'
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : opt.value === 'IJMB'
                                  ? 'bg-emerald-700 text-white shadow-sm'
                                  : 'bg-primary text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className={currentTab !== 'overview' ? "bg-white rounded-2xl border shadow-sm" : ""}>
                {currentTab === 'overview' && <AdminDashboardOverview programmeFilter={programmeFilter} />}
                {currentTab === 'applications' && <AdminApplications programmeFilter={programmeFilter} />}
                {currentTab === 'payments' && <AdminPayments programmeFilter={programmeFilter} />}
                {currentTab === 'centres' && <AdminCentres programmeFilter={programmeFilter} />}
                {currentTab === 'subjects' && <AdminSubjects programmeFilter={programmeFilter} />}
                {currentTab === 'sessions' && <AdminSessions programmeFilter={programmeFilter} />}
                {currentTab === 'fees' && <AdminFees programmeFilter={programmeFilter} />}
                {currentTab === 'students' && <AdminStudents programmeFilter={programmeFilter} onMount={() => setNewStudentNotification(false)} />}
                {currentTab === 'messaging' && <AdminMessaging programmeFilter={programmeFilter} />}
                {currentTab === 'emails' && <AdminEmailLogs />}
                {currentTab === 'documents' && <AdminAdmittedDocuments programmeFilter={programmeFilter} />}
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
