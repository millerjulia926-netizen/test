'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ApiError } from '@test/api-client';

type DocumentRecord = {
  id: string;
  fileName: string;
  extractionStatus: 'PENDING' | 'SUCCESS' | 'FAILED' | 'OCR_REQUIRED';
  extractedText: string | null;
};

type ProjectRecord = {
  id: string;
  name: string;
  problemStatement: string | null;
  primaryUsers: string | null;
  successGoals: string | null;
  documents: DocumentRecord[];
};

type IngestClientProps = {
  projectId: string;
};

const TERMINAL_STATUSES = new Set(['SUCCESS', 'FAILED', 'OCR_REQUIRED']);

export function IngestClient({ projectId }: IngestClientProps) {
  const [project, setProject] = useState<ProjectRecord | null>(null);
  const [activeDocumentId, setActiveDocumentId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [scopeErrors, setScopeErrors] = useState<string[]>([]);
  const [scopeMessage, setScopeMessage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSavingScope, setIsSavingScope] = useState(false);
  const [scopeForm, setScopeForm] = useState({
    problemStatement: '',
    primaryUsers: '',
    successGoals: '',
  });

  const loadProject = useCallback(async () => {
    const response = await fetch(`/api/projects/${projectId}`, { credentials: 'include' });
    if (!response.ok) {
      throw new Error('Failed to load project');
    }

    const data = (await response.json()) as { project: ProjectRecord };
    setProject(data.project);
    setScopeForm({
      problemStatement: data.project.problemStatement ?? '',
      primaryUsers: data.project.primaryUsers ?? '',
      successGoals: data.project.successGoals ?? '',
    });
    return data.project;
  }, [projectId]);

  useEffect(() => {
    void loadProject().catch(() => setUploadError('Unable to load project details.'));
  }, [loadProject]);

  const activeDocument = useMemo(() => {
    if (!project) {
      return null;
    }

    if (activeDocumentId) {
      return project.documents.find((document) => document.id === activeDocumentId) ?? null;
    }

    return project.documents[0] ?? null;
  }, [activeDocumentId, project]);

  useEffect(() => {
    if (!activeDocument || TERMINAL_STATUSES.has(activeDocument.extractionStatus)) {
      return;
    }

    const interval = window.setInterval(() => {
      void (async () => {
        const response = await fetch(
          `/api/projects/${projectId}/documents/${activeDocument.id}`,
          { credentials: 'include' },
        );
        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as { document: DocumentRecord };
        setProject((current) => {
          if (!current) {
            return current;
          }

          const documents = current.documents.map((document) =>
            document.id === data.document.id ? data.document : document,
          );

          return { ...current, documents };
        });
      })();
    }, 1500);

    return () => window.clearInterval(interval);
  }, [activeDocument, projectId]);

  const showManualForm =
    !activeDocument ||
    activeDocument.extractionStatus === 'FAILED' ||
    activeDocument.extractionStatus === 'OCR_REQUIRED';

  async function handleUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUploadError(null);
    setScopeMessage(null);

    const form = event.currentTarget;
    const fileInput = form.elements.namedItem('file') as HTMLInputElement;
    const file = fileInput.files?.[0];

    if (!file) {
      setUploadError('Choose a PDF to upload.');
      return;
    }

    const body = new FormData();
    body.append('file', file);
    setIsUploading(true);

    try {
      const response = await fetch(`/api/projects/${projectId}/documents`, {
        method: 'POST',
        credentials: 'include',
        body,
      });

      if (!response.ok) {
        const payload = (await response.json()) as {
          error?: { message?: string };
        };
        throw new Error(payload.error?.message ?? 'Upload failed');
      }

      const data = (await response.json()) as { document: DocumentRecord };
      setActiveDocumentId(data.document.id);
      await loadProject();
      fileInput.value = '';
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  }

  async function handleScopeSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setScopeErrors([]);
    setScopeMessage(null);
    setIsSavingScope(true);

    try {
      const response = await fetch(`/api/projects/${projectId}/scope`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(scopeForm),
      });

      const payload = (await response.json()) as {
        project?: ProjectRecord;
        error?: { details?: { missingFields?: string[] }; message?: string };
      };

      if (!response.ok) {
        const missingFields = payload.error?.details?.missingFields ?? [];
        if (missingFields.length > 0) {
          setScopeErrors(missingFields);
        } else {
          setScopeErrors([payload.error?.message ?? 'Unable to save scope']);
        }
        return;
      }

      if (payload.project) {
        setProject((current) =>
          current
            ? {
                ...current,
                problemStatement: payload.project!.problemStatement,
                primaryUsers: payload.project!.primaryUsers,
                successGoals: payload.project!.successGoals,
              }
            : current,
        );
      }

      setScopeMessage('Scope saved successfully.');
    } catch (error) {
      const message =
        error instanceof ApiError ? error.message : 'Unable to save scope. Please try again.';
      setScopeErrors([message]);
    } finally {
      setIsSavingScope(false);
    }
  }

  if (!project) {
    return <p>Loading project…</p>;
  }

  return (
    <div style={{ display: 'grid', gap: '1.5rem', maxWidth: 960 }}>
      <section>
        <h2>Upload PRD PDF</h2>
        <p>Upload a PDF to extract selectable text for this project.</p>
        <form onSubmit={handleUpload}>
          <input name="file" type="file" accept="application/pdf" />
          <button type="submit" disabled={isUploading}>
            {isUploading ? 'Uploading…' : 'Upload PDF'}
          </button>
        </form>
        {uploadError ? <p role="alert">{uploadError}</p> : null}
      </section>

      {activeDocument ? (
        <section>
          <h2>Extraction status</h2>
          <p>
            <strong>{activeDocument.fileName}</strong> — {activeDocument.extractionStatus}
          </p>
          {activeDocument.extractionStatus === 'PENDING' ? <p>Parsing in progress…</p> : null}
          {activeDocument.extractionStatus === 'OCR_REQUIRED' ? (
            <p role="alert">
              Extraction failed: this PDF appears to be scanned or image-only. It has been flagged
              for OCR or manual entry.
            </p>
          ) : null}
          {activeDocument.extractionStatus === 'FAILED' ? (
            <p role="alert">Extraction failed. Use manual scope entry below.</p>
          ) : null}
          {activeDocument.extractionStatus === 'SUCCESS' && activeDocument.extractedText ? (
            <div>
              <h3>Parsed text for review</h3>
              <pre
                style={{
                  whiteSpace: 'pre-wrap',
                  background: '#f6f8fa',
                  padding: '1rem',
                  borderRadius: 8,
                }}
              >
                {activeDocument.extractedText}
              </pre>
            </div>
          ) : null}
        </section>
      ) : null}

      {showManualForm ? (
        <section>
          <h2>Manual scope entry</h2>
          <p>
            Enter the problem statement, primary users, and success goals when no parsable document
            is available.
          </p>
          <form onSubmit={handleScopeSave} style={{ display: 'grid', gap: '0.75rem' }}>
            <label>
              Problem statement
              <textarea
                name="problemStatement"
                rows={4}
                value={scopeForm.problemStatement}
                onChange={(event) =>
                  setScopeForm((current) => ({
                    ...current,
                    problemStatement: event.target.value,
                  }))
                }
              />
            </label>
            <label>
              Primary users
              <textarea
                name="primaryUsers"
                rows={3}
                value={scopeForm.primaryUsers}
                onChange={(event) =>
                  setScopeForm((current) => ({ ...current, primaryUsers: event.target.value }))
                }
              />
            </label>
            <label>
              Success goals
              <textarea
                name="successGoals"
                rows={3}
                value={scopeForm.successGoals}
                onChange={(event) =>
                  setScopeForm((current) => ({ ...current, successGoals: event.target.value }))
                }
              />
            </label>
            <button type="submit" disabled={isSavingScope}>
              {isSavingScope ? 'Saving…' : 'Save scope'}
            </button>
          </form>
          {scopeErrors.length > 0 ? (
            <div role="alert">
              <p>Please fix the following:</p>
              <ul>
                {scopeErrors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {scopeMessage ? <p>{scopeMessage}</p> : null}
        </section>
      ) : null}
    </div>
  );
}
