import { describe, expect, it, vi } from 'vitest';
import { drainQueueForTests, enqueueParseJob, getPendingJobCount } from './queue';

describe('parse queue', () => {
  it('processes jobs asynchronously in order', async () => {
    const order: string[] = [];
    const run = vi.fn(async (id: string) => {
      order.push(id);
    });

    enqueueParseJob({
      id: 'job-1',
      context: 'job-1',
      run: async (context) => run(context),
    });
    enqueueParseJob({
      id: 'job-2',
      context: 'job-2',
      run: async (context) => run(context),
    });

    await drainQueueForTests();

    expect(run).toHaveBeenCalledTimes(2);
    expect(order).toEqual(['job-1', 'job-2']);
    expect(getPendingJobCount()).toBe(0);
  });
});
