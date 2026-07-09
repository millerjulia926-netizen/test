import { prisma } from '@test/database';
import { notFound } from 'next/navigation';
import { IngestClient } from './ingest-client';

type PageProps = {
  params: Promise<{ projectId: string }>;
};

export default async function ProjectIngestPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = await prisma.project.findUnique({ where: { id: projectId } });

  if (!project) {
    notFound();
  }

  return (
    <main style={{ padding: '2rem' }}>
      <h1>{project.name}</h1>
      <p>Upload a PRD PDF or enter scope manually.</p>
      <IngestClient projectId={project.id} />
    </main>
  );
}
