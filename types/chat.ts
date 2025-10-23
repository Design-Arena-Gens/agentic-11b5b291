export type Role = 'user' | 'assistant';

export type ChatMessage = {
  id: string;
  role: Role;
  content: string;
};

export type ConversationEntry = {
  id: string;
  bookId: string;
  userId: string;
  question: string;
  answer: string;
  createdAt: string;
};
