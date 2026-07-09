export class AuthError extends Error {
  readonly code = 'UNAUTHORIZED' as const;
  readonly status = 401;

  constructor(message = 'Authentication required') {
    super(message);
    this.name = 'AuthError';
  }
}
