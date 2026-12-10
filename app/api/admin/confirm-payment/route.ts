import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { paymentConfirmationEmail } from '@/lib/emailTemplates';
import { sendEmail } from '@/lib/resendClient';
import { normalizeProgrammeCode } from '@/lib/programmes';

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace(/^Bearer\s+/i, '').trim();
    if (!token) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const isInternalSecret =
      !!process.env.INTERNAL_API_SECRET && token === process.env.INTERNAL_API_SECRET;

    if (!isInternalSecret) {
      const { data: { user }, error: authError } = await supabase.auth.getUser(token);
      if (authError || !user) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
      }
      const { data: callerProfile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .maybeSingle();
      if (!callerProfile || !['super_admin', 'coordinator', 'admin'].includes(callerProfile.role)) {
        return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
      }
    }

    const { paymentId } = await request.json();
    if (!paymentId) return NextResponse.json({ message: 'Missing paymentId' }, { status: 400 });

    const { data: payment, error: fetchError } = await supabase
      .from('payments')
      .select('*')
      .eq('id', paymentId)
      .single();

    if (fetchError || !payment) {
      return NextResponse.json({ message: 'Payment not found' }, { status: 404 });
    }

    if (payment.status === 'success') {
      return NextResponse.json({ message: 'Payment already confirmed' });
    }

    const paymentType = payment.metadata?.payment_type || payment.fee_type || payment.type;
    const appId = payment.application_id;
    let programmeCode = normalizeProgrammeCode(payment.programme_code || payment.metadata?.programme_code);

    if (appId) {
      const { data: app } = await supabase
        .from('applications')
        .select('programme_code')
        .eq('id', appId)
        .maybeSingle();
      if (app?.programme_code) {
        programmeCode = normalizeProgrammeCode(app.programme_code);
      }
    }

    await supabase
      .from('payments')
      .update({ status: 'success', programme_code: programmeCode })
      .eq('id', paymentId);

    if (appId && paymentType) {
      const updates: Record<string, any> = { updated_at: new Date().toISOString() };

      if (paymentType === 'form_fee') {
        updates.form_fee_paid = true;
        updates.status = 'submitted';
      } else if (paymentType === 'acceptance_fee') {
        updates.status = 'fees_pending';
      } else if (paymentType === 'tuition_fee') {
        updates.tuition_payment_status = 'fully_paid';
        updates.tuition_amount_paid = payment.amount;
        updates.status = 'active';
      } else if (paymentType === 'hostel_fee') {
        updates.hostel_fee_paid = true;
      } else if (paymentType === 'exam_fee') {
        updates.exam_fee_paid = true;
      }

      await supabase.from('applications').update(updates).eq('id', appId);
    }

    if (paymentType === 'tuition_fee' && payment.user_id) {
      const [{ data: profile }, { data: authUser }] = await Promise.all([
        supabase.from('profiles').select('full_name, email').eq('id', payment.user_id).maybeSingle(),
        supabase.auth.admin.getUserById(payment.user_id),
      ]);
      const recipient = profile?.email || authUser?.user?.email;
      if (recipient) {
        const { html, subject } = paymentConfirmationEmail(
          profile?.full_name || 'Student',
          Number(payment.amount),
          payment.reference,
          paymentType,
          programmeCode,
        );
        await sendEmail({
          to: recipient,
          subject,
          html,
          emailType: 'payment_confirmation',
        });
      }
    }

    return NextResponse.json({ message: 'Payment confirmed' });
  } catch (err: any) {
    console.error('[confirm-payment] Error:', err);
    return NextResponse.json({ message: err?.message || 'Internal server error' }, { status: 500 });
  }
}
