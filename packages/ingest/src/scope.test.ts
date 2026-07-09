import { describe, expect, it } from 'vitest';
import { validateProjectScopeInput } from './scope';

describe('validateProjectScopeInput', () => {
  it('accepts valid scope input', () => {
    expect(
      validateProjectScopeInput({
        problemStatement: 'Teams need faster PRD ingestion.',
        primaryUsers: 'Product owners',
        successGoals: 'Reduce manual rework by 50%.',
      }),
    ).toEqual([]);
  });

  it('lists missing required fields', () => {
    expect(validateProjectScopeInput({})).toEqual([
      'problemStatement is required',
      'primaryUsers is required',
      'successGoals is required',
    ]);
  });

  it('rejects blank values', () => {
    expect(
      validateProjectScopeInput({
        problemStatement: '   ',
        primaryUsers: '',
        successGoals: '\n',
      }),
    ).toEqual([
      'problemStatement is required',
      'primaryUsers is required',
      'successGoals is required',
    ]);
  });
});
