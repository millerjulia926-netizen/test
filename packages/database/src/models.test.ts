import { describe, expect, it } from 'vitest';
import { validateTaskInput, validateUserInput } from './models';

describe('validateUserInput', () => {
  it('accepts a valid user payload', () => {
    expect(
      validateUserInput({
        email: 'user@example.com',
        passwordHash: 'hashed-password',
      }),
    ).toEqual([]);
  });

  it('requires email and password hash', () => {
    expect(validateUserInput({ email: '', passwordHash: '' })).toEqual([
      'email is required',
      'passwordHash is required',
    ]);
  });

  it('rejects malformed email addresses', () => {
    expect(
      validateUserInput({
        email: 'not-an-email',
        passwordHash: 'hashed-password',
      }),
    ).toEqual(['email must be valid']);
  });
});

describe('validateTaskInput', () => {
  it('requires userId and title', () => {
    expect(validateTaskInput({ userId: '', title: '' })).toEqual([
      'userId is required',
      'title is required',
    ]);
  });
});
