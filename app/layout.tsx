import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/AppProviders';
import { PageHeader } from '@/components/PageHeader';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'Talk to Books',
  description: 'Converse with your favorite books using AI-powered insights.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="min-h-screen bg-background text-text">
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <PageHeader />
            <div className="flex-1">{children}</div>
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
