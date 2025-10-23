import Link from 'next/link';
import { AuthControls } from './AuthControls';

export const PageHeader = () => {
  return (
    <header className="border-b border-secondary/10 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-lg font-semibold text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Go to home"
        >
          Talk to Books
        </Link>
        <AuthControls />
      </div>
    </header>
  );
};
