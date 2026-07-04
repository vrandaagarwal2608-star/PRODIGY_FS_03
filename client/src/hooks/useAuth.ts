import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { connectSocket } from '../services/socket';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { useAuthStore } from '../store/useAuthStore.js';
import { User } from '../types';

export const useAuth = () => {
  const { setAuth, logout, setUser } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const { data } = await api.post('/auth/login', credentials);
      return data.data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      connectSocket(data.token);
      queryClient.setQueryData(['user'], data.user);
      navigate('/chat');
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (credentials: { username: string; email: string; password: string }) => {
      const { data } = await api.post('/auth/register', credentials);
      return data.data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      connectSocket(data.token);
      queryClient.setQueryData(['user'], data.user);
      navigate('/chat');
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      logout();
      queryClient.clear();
      navigate('/login');
    },
  });

  const { data: user, isLoading } = useQuery<User>({
    queryKey: ['user'],
    queryFn: async () => {
      const { data } = await api.get('/users/profile');
      setUser(data.data);
      return data.data;
    },
    enabled: !!useAuthStore.getState().token,
  });

  return {
    user,
    isLoading,
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
  };
};
