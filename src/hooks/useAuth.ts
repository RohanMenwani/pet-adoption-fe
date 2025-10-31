import { useAppSelector } from '@/store/hooks';

export const useAuth = () => {
  const { user, token, isAuthenticated, loading } = useAppSelector((state) => state.auth);

  const isAdmin = user?.role === 'admin';
  const isUser = user?.role === 'user';

  return {
    user,
    token,
    isAuthenticated,
    loading,
    isAdmin,
    isUser,
  };
};