import { afterAll, describe, expect, it } from 'vitest';
import { prisma } from './client';

const hasDatabase = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasDatabase)('database smoke', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('connects to Postgres', async () => {
    const result = await prisma.$queryRaw<Array<{ ok: number }>>`SELECT 1 as ok`;
    expect(result[0]?.ok).toBe(1);
  });

  it('can create and read a project', async () => {
    const project = await prisma.project.create({
      data: { name: 'smoke-test-project' },
    });

    const found = await prisma.project.findUnique({ where: { id: project.id } });
    expect(found?.name).toBe('smoke-test-project');

    await prisma.project.delete({ where: { id: project.id } });
  });
});
