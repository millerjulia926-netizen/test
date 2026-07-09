import { NextResponse } from 'next/server';
import { prisma } from '@test/database';
import { serializeDocument } from '@/lib/ingest/process-document';

type RouteContext = {
  params: Promise<{ projectId: string; documentId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { projectId, documentId } = await context.params;

  const document = await prisma.document.findFirst({
    where: { id: documentId, projectId },
  });

  if (!document) {
    return NextResponse.json(
      { error: { code: 'NOT_FOUND', message: 'Document not found' } },
      { status: 404 },
    );
  }

  return NextResponse.json({ document: serializeDocument(document) });
}
