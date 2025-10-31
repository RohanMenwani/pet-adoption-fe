export interface Pet {
  _id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: 'male' | 'female';
  size: 'small' | 'medium' | 'large';
  photos?:string[];
  color: string;
  description: string;
  imageUrl?: string;
  status: 'available' | 'adopted' | 'pending';
  medicalHistory?: string;
  vaccinated: boolean;
  neutered: boolean;
  
  createdAt: string;
  updatedAt: string;
}

export interface PetFilters {
  species?: string;
  breed?: string;
  age?: string;
  gender?: string;
  size?: string;
  search?: string;
}

export interface PetFormData {
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: 'male' | 'female';
  size: 'small' | 'medium' | 'large';
  color: string;
  description: string;
  imageUrl?: string;
  medicalHistory?: string;
  vaccinated: boolean;
  neutered: boolean;
}

export interface PetState {
  list: Pet[];
  selectedPet: Pet | null;
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
}

export interface PetsResponse {
  items: Pet[];
  total: number;
  page: number;
  totalPages: number;
}