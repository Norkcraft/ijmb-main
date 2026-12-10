import type { Metadata } from 'next';
import { Suspense } from 'react';
import Register from '@/pages/Register';

export const metadata: Metadata = {
  title: 'Create Account – IJMB & JUPEB Registration Portal',
  description: 'Create your student account and choose between IJMB or JUPEB to start your 200-level Direct Entry admission.',
  alternates: { canonical: 'https://www.ijmb.info/register' },
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <Suspense>
      <Register />
    </Suspense>
  );
}
