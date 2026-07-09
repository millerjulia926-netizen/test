import { NextResponse } from 'next/server';
import { requireSession } from '@test/auth';
import { getServerSession } from '@/lib/auth/server';

export async function GET() {
  const session = requireSession(await getServerSession());
  return NextResponse.json({
    user: {
      id: session.sub,
      email: session.email,
    },
  });
}
