import { NextResponse } from 'next/server';
import { ExtractionStatus, prisma } from '@test/database';
import { scheduleDocumentParsing, serializeDocument } from '@/lib/ingest/process-document';

export const runtime = 'nodejs';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

type RouteContext = {
  params: Promise<{ projectId: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  const { projectId } = await context.params;

  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) {
    return NextResponse.json(
      { error: { code: 'NOT_FOUND', message: 'Project not found' } },
      { status: 404 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: { code: 'INVALID_FORM', message: 'Request must be multipart form data' } },
      { status: 400 },
    );
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: { code: 'VALIDATION_ERROR', message: 'file is required' } },
      { status: 400 },
    );
  }

  if (file.type !== 'application/pdf') {
    return NextResponse.json(
      { error: { code: 'VALIDATION_ERROR', message: 'Only PDF uploads are supported' } },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.byteLength === 0) {
    return NextResponse.json(
      { error: { code: 'VALIDATION_ERROR', message: 'Uploaded file is empty' } },
      { status: 400 },
    );
  }

  if (buffer.byteLength > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: { code: 'VALIDATION_ERROR', message: 'PDF must be 10 MB or smaller' } },
      { status: 400 },
    );
  }

  const document = await prisma.document.create({
    data: {
      projectId,
      fileName: file.name,
      mimeType: file.type,
      extractionStatus: ExtractionStatus.PENDING,
    },
  });

  await scheduleDocumentParsing(document.id, buffer);

  return NextResponse.json({ document: serializeDocument(document) }, { status: 202 });
}
