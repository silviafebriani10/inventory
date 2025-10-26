import { useAuth } from '../context/AuthContext';

export const useAuthUser = () => {
  const { user } = useAuth();
  return user;
};

export const useAuthActions = () => {
  const { login, register, logout } = useAuth();
  return { login, register, logout };
};