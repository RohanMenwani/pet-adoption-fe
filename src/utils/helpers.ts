import { APPLICATION_STATUS, PET_STATUS } from './constants';

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case APPLICATION_STATUS.PENDING:
    case PET_STATUS.PENDING:
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    case APPLICATION_STATUS.APPROVED:
    case PET_STATUS.AVAILABLE:
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case APPLICATION_STATUS.REJECTED:
    case PET_STATUS.ADOPTED:
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
};

export const capitalizeFirst = (str: string): string => {
  return str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text?.substring(0, maxLength) + '...';
};