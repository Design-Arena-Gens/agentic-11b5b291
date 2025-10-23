'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';

type SignInFormProps = {
  showGoogle: boolean;
};

export const SignInForm = ({ showGoogle }: SignInFormProps) => {
  const [email, setEmail] = useState('reader@example.com');
  const [password, setPassword] = useState('Passw0rd!');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError('Invalid credentials. Please try again.');
    } else {
      window.location.href = '/';
    }
  };

  const handleGoogle = () => {
    void signIn('google');
  };

  return (
    <div className="mx-auto mt-12 max-w-md rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-semibold text-text">Welcome back</h1>
      <p className="mt-2 text-sm text-secondary">
        Sign in to revisit conversations or continue exploring the library.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" aria-label="Email sign in form">
        <div>
          <label htmlFor="email" className="text-sm font-medium text-text">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-xl border border-secondary/30 bg-background px-4 py-3 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
            autoComplete="email"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-medium text-text">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-xl border border-secondary/30 bg-background px-4 py-3 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
            autoComplete="current-password"
            required
          />
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600" role="alert">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full rounded-full bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      {showGoogle && (
        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-secondary/20" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-secondary">or continue with</span>
            </div>
          </div>
          <button
            type="button"
            className="mt-6 w-full rounded-full border border-secondary/30 px-4 py-3 text-sm font-medium text-text transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={handleGoogle}
            aria-label="Sign in with Google"
          >
            Google
          </button>
        </div>
      )}

      <p className="mt-6 text-center text-xs text-secondary">
        Need an account? Use the demo credentials above or explore as a guest from the <Link href="/">library</Link>.
      </p>
    </div>
  );
};
