import { describe, expect, it } from 'vitest';
import { extractSections } from './sections';

describe('extractSections', () => {
  it('extracts sections from PRD-like text', () => {
    const text = `INTRODUCTION
This product helps teams capture requirements.

PROBLEM STATEMENT
Teams struggle to turn PRDs into structured scope.

SUCCESS GOALS
Reduce manual rework and improve traceability.`;

    const sections = extractSections(text);

    expect(sections.length).toBeGreaterThanOrEqual(2);
    expect(sections[0]?.heading).toBe('INTRODUCTION');
    expect(sections[0]?.content).toContain('capture requirements');
    expect(sections.some((section) => section.heading.includes('PROBLEM'))).toBe(true);
  });

  it('returns a single section for unstructured text', () => {
    const sections = extractSections('A single paragraph without headings.');

    expect(sections).toHaveLength(1);
    expect(sections[0]?.content).toContain('single paragraph');
  });
});
