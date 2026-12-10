import { NextRequest, NextResponse } from 'next/server';
import { reconcilePayments } from '@/lib/paymentReconciliation';
export const maxDuration = 300;
export async function POST(request: NextRequest) {
  const secret = process.env.INTERNAL_API_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  try {
    const body = await request.json().catch(() => ({}));
    const result = await reconcilePayments({ pages: body.pages, apply: body.apply === true });
    return NextResponse.json({ mode: body.apply === true ? 'apply' : 'dry-run', ...result });
  } catch (error: any) {
    console.error('[reconcile-payments]', error.message);
    return NextResponse.json({ message: 'Reconciliation failed; retry required' }, { status: 503 });
  }
}
