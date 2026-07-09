import { describe, expect, it } from 'vitest';
import { classifyExtraction } from './pdf';

describe('classifyExtraction', () => {
  it('marks empty text as OCR_REQUIRED', () => {
    expect(classifyExtraction('')).toBe('OCR_REQUIRED');
    expect(classifyExtraction('   \n  ')).toBe('OCR_REQUIRED');
  });

  it('marks very short text as OCR_REQUIRED', () => {
    expect(classifyExtraction('short')).toBe('OCR_REQUIRED');
  });

  it('marks sufficiently long selectable text as SUCCESS', () => {
    const text =
      'This PRD describes the onboarding workflow for new product owners entering scope manually.';
    expect(classifyExtraction(text)).toBe('SUCCESS');
  });
});
