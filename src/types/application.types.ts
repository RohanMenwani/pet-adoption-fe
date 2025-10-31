export interface Application {
  _id: string;
  petId: string | {
    _id: string;
    name: string;
    species: string;
    breed: string;
    imageUrl?: string;
  };
  userId: string | {
    _id: string;
    name: string;
    email: string;
  };
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationFormData {
  petId: string;
  message: string;
}

export interface ApplicationState {
  userApplications: Application[];
  adminApplications: Application[];
  loading: boolean;
  error: string | null;
}

export interface ApplicationStatusUpdate {
  applicationId: string;
  status: 'approved' | 'rejected';
}