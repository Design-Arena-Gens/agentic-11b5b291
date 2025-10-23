import { NextResponse } from 'next/server';
import { getConversationHistory } from '@/lib/conversation-store';
import { getUserContext } from '@/lib/user-session';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bookId = searchParams.get('bookId');

  if (!bookId) {
    return NextResponse.json({ error: 'Missing bookId parameter.' }, { status: 400 });
  }

  const user = await getUserContext();
  const history = await getConversationHistory(user.id, bookId);

  return NextResponse.json({ history });
}
