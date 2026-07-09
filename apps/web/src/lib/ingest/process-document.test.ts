import { describe, expect, it } from 'vitest';
import { validateProjectScopeInput } from '@test/ingest';

describe('ingest persist validation', () => {
  it('blocks save when required scope fields are missing', () => {
    expect(validateProjectScopeInput({})).toEqual([
      'problemStatement is required',
      'primaryUsers is required',
      'successGoals is required',
    ]);
  });
});
