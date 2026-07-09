export type ExtractionOutcome = 'SUCCESS' | 'OCR_REQUIRED' | 'FAILED';

export type PdfExtractionResult = {
  text: string;
  pageCount: number;
};

export type ParsedSection = {
  heading: string;
  content: string;
  location: string;
};

export type ProjectScopeInput = {
  problemStatement?: string;
  primaryUsers?: string;
  successGoals?: string;
};
