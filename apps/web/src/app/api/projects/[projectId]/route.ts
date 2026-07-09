import { NextResponse } from 'next/server';
import { prisma } from '@test/database';
import { serializeDocument } from '@/lib/ingest/process-document';

type RouteContext = {
  params: Promise<{ projectId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { projectId } = await context.params;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      documents: {
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!project) {
    return NextResponse.json(
      { error: { code: 'NOT_FOUND', message: 'Project not found' } },
      { status: 404 },
    );
  }

  return NextResponse.json({
    project: {
      id: project.id,
      name: project.name,
      problemStatement: project.problemStatement,
      primaryUsers: project.primaryUsers,
      successGoals: project.successGoals,
      updatedAt: project.updatedAt.toISOString(),
      documents: project.documents.map(serializeDocument),
    },
  });
}
