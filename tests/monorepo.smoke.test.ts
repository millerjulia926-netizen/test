import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { APP_NAME, greet } from '@test/shared';

const root = resolve(import.meta.dirname, '..');

describe('monorepo scaffold', () => {
  it('resolves workspace packages', () => {
    expect(APP_NAME).toBeTruthy();
    expect(greet('scaffold')).toBe('Hello, scaffold');
  });

  it('includes the expected workspace directories', () => {
    expect(existsSync(resolve(root, 'apps/web'))).toBe(true);
    expect(existsSync(resolve(root, 'packages/shared'))).toBe(true);
  });

  it('defines the CI workflow', () => {
    const ci = readFileSync(resolve(root, '.github/workflows/ci.yml'), 'utf8');
    expect(ci).toContain('npm run typecheck');
    expect(ci).toContain('npm run lint');
    expect(ci).toContain('npm test');
    expect(ci).toContain('npm run build');
  });
});
