import { RequirementOrigin } from '@prisma/client';
import { describe, expect, it } from 'vitest';
import {
  validateMetricInput,
  validatePersonaInput,
  validateRequirementInput,
  validateScopeItemInput,
} from './models';

describe('validateRequirementInput', () => {
  const validInput = {
    title: 'Structured requirements',
    userStory: 'As a product owner, I want testable specs.',
    featureId: 'feature-1',
    acceptanceCriteria: ['System requires a title'],
  };

  it('accepts a valid manual requirement', () => {
    expect(validateRequirementInput(validInput)).toEqual([]);
  });

  it('requires title, user story, feature, and acceptance criteria', () => {
    const errors = validateRequirementInput({
      title: '',
      userStory: '   ',
      featureId: '',
      acceptanceCriteria: [],
    });

    expect(errors).toContain('title is required');
    expect(errors).toContain('userStory is required');
    expect(errors).toContain('featureId is required');
    expect(errors).toContain('at least one acceptance criterion is required');
  });

  it('requires source references for parsed requirements', () => {
    const errors = validateRequirementInput({
      ...validInput,
      origin: RequirementOrigin.PARSED,
    });

    expect(errors).toContain('sourceDocumentId is required when origin is PARSED');
    expect(errors).toContain('sourceLocation is required when origin is PARSED');
  });

  it('accepts parsed requirements with source metadata', () => {
    const errors = validateRequirementInput({
      ...validInput,
      origin: RequirementOrigin.PARSED,
      sourceDocumentId: 'doc-1',
      sourceLocation: 'section 2.1',
    });

    expect(errors).toEqual([]);
  });
});

describe('validatePersonaInput', () => {
  it('requires name and projectId', () => {
    expect(validatePersonaInput({ name: '', projectId: '' })).toEqual([
      'name is required',
      'projectId is required',
    ]);
  });
});

describe('validateMetricInput', () => {
  it('requires name and projectId', () => {
    expect(validateMetricInput({ name: '', projectId: '' })).toEqual([
      'name is required',
      'projectId is required',
    ]);
  });
});

describe('validateScopeItemInput', () => {
  it('requires title and projectId', () => {
    expect(validateScopeItemInput({ title: '', projectId: '' })).toEqual([
      'title is required',
      'projectId is required',
    ]);
  });
});
