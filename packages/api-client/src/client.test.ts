import { describe, expect, it } from 'vitest';
import { ApiClient } from './client';
import { ApiError } from './errors';

describe('ApiClient', () => {
  it('returns typed JSON for successful responses', async () => {
    const client = new ApiClient({
      baseUrl: 'https://example.com',
      fetch: async () =>
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
    });

    await expect(client.get<{ ok: boolean }>('/health')).resolves.toEqual({ ok: true });
  });

  it('throws ApiError with typed error details', async () => {
    const client = new ApiClient({
      baseUrl: 'https://example.com',
      fetch: async () =>
        new Response(
          JSON.stringify({
            error: {
              code: 'UNAUTHORIZED',
              message: 'Authentication required',
            },
          }),
          {
            status: 401,
            headers: { 'content-type': 'application/json' },
          },
        ),
    });

    await expect(client.get('/api/projects')).rejects.toMatchObject({
      name: 'ApiError',
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Authentication required',
    } satisfies Partial<ApiError>);
  });
});
