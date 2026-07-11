import { NextResponse } from 'next/server';
import { requireSession } from '@test/auth';
import { prisma } from '@test/database';
import { getServerSession } from '@/lib/auth/server';

export async function GET() {
  const session = requireSession(await getServerSession());
  const tasks = await prisma.task.findMany({
    where: { userId: session.sub },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({ tasks });
}
