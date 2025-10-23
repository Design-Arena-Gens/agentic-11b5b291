'use client';

import { signIn, signOut, useSession } from 'next-auth/react';

export const AuthControls = () => {
  const { data: session, status } = useSession();

  const handleSignIn = () => {
    void signIn();
  };

  const handleSignOut = () => {
    void signOut();
  };

  if (status === 'loading') {
    return <span className="text-sm text-secondary">Checking session...</span>;
  }

  if (!session?.user) {
    return (
      <button
        type="button"
        className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        onClick={handleSignIn}
        aria-label="Sign in"
      >
        Sign in
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-secondary">{session.user.name ?? session.user.email}</span>
      <button
        type="button"
        className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        onClick={handleSignOut}
        aria-label="Sign out"
      >
        Sign out
      </button>
    </div>
  );
};
