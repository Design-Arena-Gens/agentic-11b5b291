'use client';

import { useEffect, useRef, useState } from 'react';
import type { Book } from '@/data/books';
import { ChatBubble } from '@/components/ChatBubble';
import { ChatInput } from '@/components/ChatInput';
import { LoadingIndicator } from '@/components/LoadingIndicator';
import type { ChatMessage, ConversationEntry } from '@/types/chat';

type ChatClientProps = {
  book: Book;
  initialHistory: ConversationEntry[];
};

const createMessageId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

export const ChatClient = ({ book, initialHistory }: ChatClientProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [history, setHistory] = useState<ConversationEntry[]>(initialHistory);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);

  const handleSend = async (input: string) => {
    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: 'user',
      content: input,
    };

    let optimisticMessages: ChatMessage[] = [];
    setMessages((prev) => {
      optimisticMessages = [...prev, userMessage];
      return optimisticMessages;
    });
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookId: book.id,
          message: input,
          history: optimisticMessages.slice(-4).map(({ role, content }) => ({ role, content })),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error ?? 'Failed to get response');
      }

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: createMessageId(),
        role: 'assistant',
        content: data.answer,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setHistory(data.history);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <section className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="flex flex-col rounded-3xl bg-white p-6 shadow-md">
        <div
          className="flex-1 space-y-4 overflow-y-auto pr-2"
          role="log"
          aria-live="polite"
          aria-busy={isLoading}
        >
          {messages.length === 0 && (
            <p className="text-sm text-secondary/80">
              Ask any question and the response will be grounded in the most relevant passages of the book,
              mimicking the author&apos;s tone.
            </p>
          )}
          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}
          {isLoading && <LoadingIndicator label={`${book.title} is reflecting`} />}
          <div ref={scrollAnchorRef} />
        </div>

        {error && (
          <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600" role="alert">
            {error}
          </div>
        )}

        <div className="mt-4">
          <ChatInput
            placeholder={`Ask ${book.title} anything...`}
            onSend={handleSend}
            disabled={isLoading}
          />
        </div>
      </div>

      <aside className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-md">
        <h2 className="text-lg font-semibold text-text">Recent conversations</h2>
        {history.length === 0 ? (
          <p className="text-sm text-secondary/80">
            Your last five conversations with this book will appear here for quick reference.
          </p>
        ) : (
          <ol className="space-y-4" aria-label="Conversation history">
            {history.map((entry) => (
              <li key={entry.id} className="rounded-2xl border border-secondary/10 bg-background p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-secondary">{new Date(entry.createdAt).toLocaleString()}</p>
                <p className="mt-2 text-sm font-medium text-text">You: {entry.question}</p>
                <p className="mt-2 text-sm text-secondary">Book: {entry.answer}</p>
              </li>
            ))}
          </ol>
        )}
      </aside>
    </section>
  );
};
