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
