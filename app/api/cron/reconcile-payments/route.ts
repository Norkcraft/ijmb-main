import { NextRequest, NextResponse } from 'next/server';
import { reconcilePayments } from '@/lib/paymentReconciliation';
export const maxDuration = 300;
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  if (!process.env.CRON_SECRET || request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    const result = await reconcilePayments({ pages: 100 });
    return NextResponse.json(result, { status: result.failed || result.hasMore ? 503 : 200 });
  } catch (error: any) {
    console.error('[cron/reconcile-payments]', error.message);
    return NextResponse.json({ message: 'Reconciliation failed; retry required' }, { status: 503 });
  }
}
