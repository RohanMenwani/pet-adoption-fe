export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  PETS: '/pets',
  PET_DETAILS: (id: string) => `/pets/${id}`,
  APPLICATIONS: '/applications',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_PETS: '/admin/pets',
  ADMIN_APPLICATIONS: '/admin/applications',
};

export const ROLES = {
  VISITOR: 'visitor' as const,
  USER: 'user' as const,
  ADMIN: 'admin' as const,
};

export const PET_STATUS = {
  AVAILABLE: 'available',
  ADOPTED: 'adopted',
  PENDING: 'pending',
};

export const APPLICATION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export const SPECIES_OPTIONS = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'];

export const SIZE_OPTIONS = ['small', 'medium', 'large'];

export const GENDER_OPTIONS = ['male', 'female'];

export const ITEMS_PER_PAGE = 12;