export type ApiErrorBody = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function isApiErrorBody(value: unknown): value is ApiErrorBody {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const error = (value as ApiErrorBody).error;
  return Boolean(error && typeof error.code === 'string' && typeof error.message === 'string');
}

export async function parseApiError(response: Response): Promise<ApiError> {
  let body: unknown;

  try {
    body = await response.json();
  } catch {
    return new ApiError(response.status, 'UNKNOWN_ERROR', response.statusText || 'Request failed');
  }

  if (isApiErrorBody(body)) {
    return new ApiError(response.status, body.error.code, body.error.message, body.error.details);
  }

  return new ApiError(response.status, 'UNKNOWN_ERROR', response.statusText || 'Request failed');
}
