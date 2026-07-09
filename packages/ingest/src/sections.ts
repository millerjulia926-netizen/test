import type { ParsedSection } from './types';

const SECTION_HEADING_PATTERN = /^(?:\d+(?:\.\d+)*[\).:]?\s+)?([A-Z][A-Za-z0-9 &/-]{2,})$/;

export function extractSections(text: string): ParsedSection[] {
  const lines = text.split(/\r?\n/);
  const sections: ParsedSection[] = [];
  let currentHeading = 'Introduction';
  let currentLines: string[] = [];
  let sectionIndex = 0;

  const flush = () => {
    const content = currentLines.join('\n').trim();
    if (content) {
      sections.push({
        heading: currentHeading,
        content,
        location: `section ${sectionIndex}`,
      });
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      currentLines.push('');
      continue;
    }

    const isHeading =
      trimmed.length <= 80 &&
      (trimmed === trimmed.toUpperCase() || SECTION_HEADING_PATTERN.test(trimmed));

    if (isHeading) {
      if (currentLines.some((value) => value.trim())) {
        flush();
        sectionIndex += 1;
      }

      currentHeading = trimmed.replace(/^\d+(?:\.\d+)*[\).:]?\s+/, '');
      currentLines = [];
      continue;
    }

    currentLines.push(trimmed);
  }

  flush();
  return sections;
}
