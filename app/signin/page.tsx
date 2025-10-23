import type { Metadata } from 'next';
import { SignInForm } from '@/components/SignInForm';

export const metadata: Metadata = {
  title: 'Sign in | Talk to Books',
};

export default function SignInPage() {
  const showGoogle = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-start px-6 py-12">
      <SignInForm showGoogle={showGoogle} />
    </main>
  );
}
