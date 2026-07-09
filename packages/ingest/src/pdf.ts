import pdfParse from 'pdf-parse';
import type { ExtractionOutcome, PdfExtractionResult } from './types';

const MIN_SELECTABLE_TEXT_LENGTH = 50;

export async function extractPdfText(buffer: Buffer): Promise<PdfExtractionResult> {
  const result = await pdfParse(buffer);
  return {
    text: result.text ?? '',
    pageCount: result.numpages ?? 0,
  };
}

export function classifyExtraction(text: string): ExtractionOutcome {
  const normalized = text.replace(/\s+/g, ' ').trim();

  if (!normalized) {
    return 'OCR_REQUIRED';
  }

  if (normalized.length < MIN_SELECTABLE_TEXT_LENGTH) {
    return 'OCR_REQUIRED';
  }

  return 'SUCCESS';
}
