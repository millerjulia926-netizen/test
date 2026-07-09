import { ExtractionStatus, prisma } from '@test/database';
import {
  classifyExtraction,
  enqueueParseJob,
  extractPdfText,
  extractSections,
} from '@test/ingest';

export async function scheduleDocumentParsing(documentId: string, fileBuffer: Buffer): Promise<void> {
  enqueueParseJob({
    id: documentId,
    context: { documentId, fileBuffer },
    run: async ({ documentId: id, fileBuffer: buffer }) => {
      try {
        const { text } = await extractPdfText(buffer);
        const outcome = classifyExtraction(text);

        if (outcome === 'OCR_REQUIRED') {
          await prisma.document.update({
            where: { id },
            data: {
              extractionStatus: ExtractionStatus.OCR_REQUIRED,
              extractedText: text.trim() || null,
            },
          });
          return;
        }

        const sections = extractSections(text);
        const normalizedText =
          sections.length > 0
            ? sections.map((section) => `## ${section.heading}\n${section.content}`).join('\n\n')
            : text.trim();

        await prisma.document.update({
          where: { id },
          data: {
            extractionStatus: ExtractionStatus.SUCCESS,
            extractedText: normalizedText,
          },
        });
      } catch {
        await prisma.document.update({
          where: { id },
          data: {
            extractionStatus: ExtractionStatus.FAILED,
            extractedText: null,
          },
        });
      }
    },
  });
}

export function serializeDocument(document: {
  id: string;
  projectId: string;
  fileName: string;
  mimeType: string;
  extractionStatus: string;
  extractedText: string | null;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: document.id,
    projectId: document.projectId,
    fileName: document.fileName,
    mimeType: document.mimeType,
    extractionStatus: document.extractionStatus,
    extractedText: document.extractedText,
    createdAt: document.createdAt.toISOString(),
    updatedAt: document.updatedAt.toISOString(),
  };
}
