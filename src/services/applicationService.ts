import api from './api';
import { Application, ApplicationFormData, ApplicationStatusUpdate } from '@/types';

export const applicationService = {
  applyForPet: async (data: ApplicationFormData): Promise<Application> => {
    const response = await api.post<Application>('/applications', data);
    return response.data;
  },

  getUserApplications: async (): Promise<Application[]> => {
    const response = await api.get<Application[]>('/applications/me');
    return response.data;
  },

  getAllApplications: async (): Promise<Application[]> => {
    const response = await api.get<Application[]>('/applications');
    return response.data;
  },

  updateApplicationStatus: async (
    data: ApplicationStatusUpdate
  ): Promise<Application> => {
    const { applicationId, status } = data;
    const response = await api.patch<Application>(
      `/applications/${applicationId}`,
      { status }
    );
    return response.data;
  },
};
