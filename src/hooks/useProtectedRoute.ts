import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from './useAuth';
import { ROUTES } from '@/utils/constants';

export const useProtectedRoute = (requiredRole?: 'user' | 'admin') => {
  const router = useRouter();
  const { isAuthenticated, user, loading } = useAuth();

    useEffect(() => {
    // Only redirect AFTER hydration
    if (!loading && !isAuthenticated) {
      router.push(ROUTES.LOGIN);
    }
  }, [isAuthenticated, loading, router]);
  // useEffect(() => {
  //   if (!loading) {
  //     if (!isAuthenticated) {
  //       router.push(ROUTES.LOGIN);
  //     } else if (requiredRole && user?.role !== requiredRole) {
  //       router.push(ROUTES.HOME);
  //     }
  //   }
  // }, [isAuthenticated, user, loading, requiredRole, router]);

  return { isAuthenticated, user, loading };
};