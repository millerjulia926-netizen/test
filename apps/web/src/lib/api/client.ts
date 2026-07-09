import { ApiClient } from '@test/api-client';

export const apiClient = new ApiClient({ baseUrl: '' });

export type AuthUser = {
  id: string;
  email: string;
};

export type ProjectsResponse = {
  projects: Array<{
    id: string;
    name: string;
    updatedAt: string;
  }>;
};

export type DocumentResponse = {
  document: {
    id: string;
    projectId: string;
    fileName: string;
    mimeType: string;
    extractionStatus: 'PENDING' | 'SUCCESS' | 'FAILED' | 'OCR_REQUIRED';
    extractedText: string | null;
    createdAt: string;
    updatedAt: string;
  };
};

export type ProjectDetailResponse = {
  project: {
    id: string;
    name: string;
    problemStatement: string | null;
    primaryUsers: string | null;
    successGoals: string | null;
    updatedAt: string;
    documents: DocumentResponse['document'][];
  };
};
