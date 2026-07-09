import { NextResponse } from 'next/server';
import { prisma } from '@test/database';
import { validateProjectScopeInput } from '@test/ingest';

type RouteContext = {
  params: Promise<{ projectId: string }>;
};

type ScopeBody = {
  problemStatement?: string;
  primaryUsers?: string;
  successGoals?: string;
};

export async function PATCH(request: Request, context: RouteContext) {
  const { projectId } = await context.params;

  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) {
    return NextResponse.json(
      { error: { code: 'NOT_FOUND', message: 'Project not found' } },
      { status: 404 },
    );
  }

  let body: ScopeBody;
  try {
    body = (await request.json()) as ScopeBody;
  } catch {
    return NextResponse.json(
      { error: { code: 'INVALID_JSON', message: 'Request body must be valid JSON' } },
      { status: 400 },
    );
  }

  const missingFields = validateProjectScopeInput(body);
  if (missingFields.length > 0) {
    return NextResponse.json(
      {
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Required fields are missing',
          details: { missingFields },
        },
      },
      { status: 400 },
    );
  }

  const updated = await prisma.project.update({
    where: { id: projectId },
    data: {
      problemStatement: body.problemStatement!.trim(),
      primaryUsers: body.primaryUsers!.trim(),
      successGoals: body.successGoals!.trim(),
    },
  });

  return NextResponse.json({
    project: {
      id: updated.id,
      name: updated.name,
      problemStatement: updated.problemStatement,
      primaryUsers: updated.primaryUsers,
      successGoals: updated.successGoals,
      updatedAt: updated.updatedAt.toISOString(),
    },
  });
}
