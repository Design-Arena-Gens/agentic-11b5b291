import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { bookMap } from '@/data/books';
import { retrieveRelevantPassages } from '@/lib/vector-store';
import { getOpenAI } from '@/lib/openai';
import { appendConversationEntry } from '@/lib/conversation-store';
import { getUserContext } from '@/lib/user-session';
import { checkRateLimit } from '@/lib/rate-limiter';
import { extractClientIp } from '@/lib/request-utils';

type ChatRequest = {
  bookId: string;
  message: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
};

export async function POST(request: Request) {
  try {
    const { bookId, message, history = [] } = (await request.json()) as ChatRequest;

    if (!bookId || !message) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const book = bookMap.get(bookId);

    if (!book) {
      return NextResponse.json({ error: 'Book not found.' }, { status: 404 });
    }

    const user = await getUserContext();
    const ip = extractClientIp(request);
    const rateLimitKey = `${user.id}:${ip}:${bookId}`;
    const rateLimit = checkRateLimit(rateLimitKey);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: 'Too many requests. Please slow down and try again shortly.',
          retryAfter: rateLimit.retryAfter,
        },
        { status: 429 },
      );
    }

    const passages = await retrieveRelevantPassages(book.id, message, 3);
    const openai = getOpenAI();

    const contextBlock = passages.length
      ? passages
          .map(
            (passage, index) =>
              `Excerpt ${index + 1} (Chapter ${passage.chapterId}): ${passage.content}\nSummary: ${passage.summary}`,
          )
          .join('\n\n')
      : 'No relevant passages were retrieved from the book. If you cannot answer confidently, acknowledge the limitation.';

    const systemPrompt = `You are "${book.title}" by ${book.author}. ${book.tonePrompt} Use the retrieved excerpts to ground your answers. If the information is not present, acknowledge the limitation. Present concise yet insightful responses.`;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_CHAT_MODEL ?? 'gpt-4-turbo',
      temperature: 0.7,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'system', content: `Relevant passages from the book:\n${contextBlock}` },
        ...history,
        { role: 'user', content: message },
      ],
    });

    const answer = completion.choices[0]?.message?.content?.trim();

    if (!answer) {
      return NextResponse.json(
        { error: 'The AI was unable to generate a response. Please try again.' },
        { status: 502 },
      );
    }

    const entry = await appendConversationEntry({
      id: randomUUID(),
      bookId: book.id,
      userId: user.id,
      question: message,
      answer,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      answer,
      citations: passages.map((passage) => ({
        chapterId: passage.chapterId,
        excerpt: passage.content,
      })),
      history: entry,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Unexpected error processing the request.',
      },
      { status: 500 },
    );
  }
}
