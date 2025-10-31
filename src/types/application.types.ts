import { Pet } from "./pet.types";

export interface Application {
  _id: string;
  pet: Pet;
  applicant: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedAt: string;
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