export type ParseJob<TContext> = {
  id: string;
  context: TContext;
  run: (context: TContext) => Promise<void>;
};

const pendingJobs: ParseJob<unknown>[] = [];
let processing = false;

export function enqueueParseJob<TContext>(job: ParseJob<TContext>): void {
  pendingJobs.push(job as ParseJob<unknown>);
  void processQueue();
}

export function getPendingJobCount(): number {
  return pendingJobs.length;
}

export function isQueueProcessing(): boolean {
  return processing;
}

async function processQueue(): Promise<void> {
  if (processing) {
    return;
  }

  processing = true;

  while (pendingJobs.length > 0) {
    const job = pendingJobs.shift();
    if (!job) {
      break;
    }

    try {
      await job.run(job.context);
    } catch {
      // Individual job failures are handled inside run(); keep the queue moving.
    }
  }

  processing = false;
}

export async function drainQueueForTests(): Promise<void> {
  while (processing || pendingJobs.length > 0) {
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
}
