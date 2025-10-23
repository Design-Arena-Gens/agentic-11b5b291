'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import clsx from 'clsx';

type ChatInputProps = {
  placeholder: string;
  onSend: (message: string) => Promise<void> | void;
  disabled?: boolean;
};

export const ChatInput = ({ placeholder, onSend, disabled }: ChatInputProps) => {
  const [value, setValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!value.trim() || disabled || isSubmitting) {
      return;
    }

    try {
      setIsSubmitting(true);
      await onSend(value.trim());
      setValue('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center rounded-2xl border border-secondary/20 bg-white p-3 shadow-sm"
      aria-label="Send a question to the book"
    >
      <input
        type="text"
        aria-label="Question input"
        placeholder={placeholder}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="flex-1 border-none bg-transparent font-arial text-base text-text outline-none placeholder-secondary/60"
        disabled={disabled || isSubmitting}
      />
      <button
        type="submit"
        className={clsx(
          'ml-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
          (disabled || isSubmitting) && 'cursor-not-allowed opacity-60',
        )}
        aria-label="Send message"
        disabled={disabled || isSubmitting}
      >
        <Send className="h-5 w-5" aria-hidden="true" />
      </button>
    </form>
  );
};
