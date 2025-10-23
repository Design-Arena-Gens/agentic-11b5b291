import Image from 'next/image';
import Link from 'next/link';
import type { Book } from '@/data/books';

type BookCardProps = {
  book: Book;
};

export const BookCard = ({ book }: BookCardProps) => {
  return (
    <article className="group flex flex-col rounded-2xl bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative mb-4 aspect-[3/4] w-full overflow-hidden rounded-xl bg-secondary/10">
        <Image
          src={book.coverImage}
          alt={`${book.title} cover art`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority
        />
      </div>
      <h3 className="text-lg font-semibold leading-tight text-text">{book.title}</h3>
      <p className="text-sm text-secondary">{book.author}</p>
      <p className="mt-3 text-sm text-secondary/90">{book.description}</p>
      <Link
        href={`/books/${book.slug}`}
        className="mt-5 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-label={`Open chat for ${book.title}`}
      >
        Talk to this book
      </Link>
    </article>
  );
};
