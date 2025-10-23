import { notFound } from 'next/navigation';
import Link from 'next/link';
import { bookMap } from '@/data/books';
import { getUserContext } from '@/lib/user-session';
import { getConversationHistory } from '@/lib/conversation-store';
import { ChatClient } from './ChatClient';

type BookChatPageProps = {
  params: { slug: string };
};

export default async function BookChatPage({ params }: BookChatPageProps) {
  const book = bookMap.get(params.slug);

  if (!book) {
    notFound();
  }

  const user = await getUserContext();
  const history = await getConversationHistory(user.id, book.id);

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-6 py-8">
      <nav className="flex items-center justify-between">
        <Link
          href="/"
          className="text-sm text-secondary transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Back to library"
        >
          ← Back to library
        </Link>
        <span className="text-sm text-secondary">Chatting as {user.name}</span>
      </nav>

      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold text-text">{book.title}</h1>
        <p className="text-secondary">{book.author}</p>
        <p className="max-w-3xl text-sm text-secondary/90">{book.description}</p>
      </header>

      <ChatClient book={book} initialHistory={history} />
    </main>
  );
}
