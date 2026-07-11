export type CreateUserInput = {
  email: string;
  passwordHash: string;
};

export type CreateTaskInput = {
  userId: string;
  title: string;
  completed?: boolean;
};

export function validateUserInput(input: CreateUserInput): string[] {
  const errors: string[] = [];

  if (!input.email?.trim()) {
    errors.push('email is required');
  } else if (!input.email.includes('@')) {
    errors.push('email must be valid');
  }

  if (!input.passwordHash?.trim()) {
    errors.push('passwordHash is required');
  }

  return errors;
}

export function validateTaskInput(input: CreateTaskInput): string[] {
  const errors: string[] = [];

  if (!input.userId?.trim()) {
    errors.push('userId is required');
  }

  if (!input.title?.trim()) {
    errors.push('title is required');
  }

  return errors;
}
