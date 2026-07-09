import { describe, expect, it } from 'vitest';
import { APP_NAME, greet } from '@test/shared';

describe('@test/shared', () => {
  it('exports the application name', () => {
    expect(APP_NAME).toBe('PRD Ingestion');
  });

  it('greets by name', () => {
    expect(greet('world')).toBe('Hello, world');
  });
});
