import { RequirementOrigin } from '@prisma/client';

export type CreateRequirementInput = {
  title: string;
  userStory: string;
  featureId: string;
  acceptanceCriteria: string[];
  origin?: RequirementOrigin;
  sourceDocumentId?: string | null;
  sourceLocation?: string | null;
};

export type CreatePersonaInput = {
  name: string;
  projectId: string;
  description?: string | null;
  goals?: string | null;
  painPoints?: string | null;
};

export type CreateMetricInput = {
  name: string;
  projectId: string;
  description?: string | null;
  target?: string | null;
};

export type CreateScopeItemInput = {
  title: string;
  projectId: string;
  description?: string | null;
  inScope?: boolean;
};

export function validateRequirementInput(input: CreateRequirementInput): string[] {
  const errors: string[] = [];
  const origin = input.origin ?? RequirementOrigin.MANUAL;

  if (!input.title?.trim()) {
    errors.push('title is required');
  }

  if (!input.userStory?.trim()) {
    errors.push('userStory is required');
  }

  if (!input.featureId?.trim()) {
    errors.push('featureId is required');
  }

  const criteria = input.acceptanceCriteria ?? [];
  if (!criteria.length || criteria.every((criterion) => !criterion.trim())) {
    errors.push('at least one acceptance criterion is required');
  }

  if (origin === RequirementOrigin.PARSED) {
    if (!input.sourceDocumentId?.trim()) {
      errors.push('sourceDocumentId is required when origin is PARSED');
    }
    if (!input.sourceLocation?.trim()) {
      errors.push('sourceLocation is required when origin is PARSED');
    }
  }

  return errors;
}

export function validatePersonaInput(input: CreatePersonaInput): string[] {
  const errors: string[] = [];

  if (!input.name?.trim()) {
    errors.push('name is required');
  }

  if (!input.projectId?.trim()) {
    errors.push('projectId is required');
  }

  return errors;
}

export function validateMetricInput(input: CreateMetricInput): string[] {
  const errors: string[] = [];

  if (!input.name?.trim()) {
    errors.push('name is required');
  }

  if (!input.projectId?.trim()) {
    errors.push('projectId is required');
  }

  return errors;
}

export function validateScopeItemInput(input: CreateScopeItemInput): string[] {
  const errors: string[] = [];

  if (!input.title?.trim()) {
    errors.push('title is required');
  }

  if (!input.projectId?.trim()) {
    errors.push('projectId is required');
  }

  return errors;
}
