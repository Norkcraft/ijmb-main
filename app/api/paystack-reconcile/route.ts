import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';
import { reconcilePayments } from '@/lib/paymentReconciliation';
export const maxDuration = 300;
export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
    if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    const { data: { user }, error } = await supabaseServer.auth.getUser(token);
    if (error || !user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    const { data: app, error: appError } = await supabaseServer.from('applications').select('id').eq('user_id', user.id).single();
    if (appError || !app) return NextResponse.json({ message: 'Application unavailable' }, { status: 404 });
    const result = await reconcilePayments({ userId: user.id, applicationId: app.id });
    return NextResponse.json({ repaired: result.repaired, failed: result.failed, hasMore: result.hasMore });
  } catch (error: any) {
    console.error('[paystack-reconcile]', error.message);
    return NextResponse.json({ message: 'Unable to check payments. Please retry; do not pay again if already charged.' }, { status: 503 });
  }
}
