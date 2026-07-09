import type { ProjectScopeInput } from './types';

export function validateProjectScopeInput(input: ProjectScopeInput): string[] {
  const errors: string[] = [];

  if (!input.problemStatement?.trim()) {
    errors.push('problemStatement is required');
  }

  if (!input.primaryUsers?.trim()) {
    errors.push('primaryUsers is required');
  }

  if (!input.successGoals?.trim()) {
    errors.push('successGoals is required');
  }

  return errors;
}
