import api from './api';
import { Pet, PetFormData, PetsResponse, PetFilters } from '@/types';

export const petService = {
  getPets: async (
    page: number = 1,
    limit: number = 12,
    filters?: PetFilters
  ): Promise<PetsResponse> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }

    const response = await api.get<PetsResponse>(`/pets?${params.toString()}`);

    console.log('__pets res',response);
    
    return response.data;
  },

  getPetById: async (id: string): Promise<Pet> => {
    const response = await api.get<Pet>(`/pets/${id}`);
    return response.data;
  },

  addPet: async (petData: PetFormData): Promise<Pet> => {
    const response = await api.post<Pet>('/pets', petData);
    return response.data;
  },

  updatePet: async (id: string, petData: Partial<PetFormData>): Promise<Pet> => {
    const response = await api.put<Pet>(`/pets/${id}`, petData);
    return response.data;
  },

  deletePet: async (id: string): Promise<void> => {
    await api.delete(`/pets/${id}`);
  },
};
