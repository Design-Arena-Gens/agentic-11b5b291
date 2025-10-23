'use client';

import clsx from 'clsx';
import type { ChatMessage } from '@/types/chat';

type ChatBubbleProps = {
  message: ChatMessage;
};

export const ChatBubble = ({ message }: ChatBubbleProps) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={clsx('flex w-full', isUser ? 'justify-end' : 'justify-start')}
      aria-live="polite"
    >
      <div
        className={clsx(
          'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
          isUser
            ? 'bg-[#DCF8C6] text-text'
            : 'bg-white text-text border border-secondary/10',
        )}
        role="text"
      >
        {message.content}
      </div>
    </div>
  );
};
