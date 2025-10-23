import { BookCard } from '@/components/BookCard';
import { books } from '@/data/books';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-6 py-12">
      <header className="flex flex-col gap-4 text-center">
        <span className="mx-auto inline-flex items-center rounded-full bg-primary/10 px-4 py-1 text-xs font-medium uppercase tracking-wide text-primary">
          Talk to Books
        </span>
        <h1 className="text-4xl font-semibold text-text md:text-5xl">Discover and Converse with Iconic Books</h1>
        <p className="mx-auto max-w-2xl text-base text-secondary">
          Choose a title below to explore its ideas through an AI conversational partner that draws from chapter-level insights and authentic tones.
        </p>
      </header>

      <section
        aria-label="Book Library"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </section>
    </main>
  );
}
