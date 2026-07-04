import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { useChatStore } from '../store/useChatStore';
import { useAuthStore } from '../store/useAuthStore';

export const useRooms = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setRooms = useChatStore((state) => state.setRooms);

  const { data, isLoading, error } = useQuery({
    queryKey: ['rooms'],
    queryFn: async () => {
      const { data } = await api.get('/rooms');
      return data.data;
    },
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    if (data) {
      setRooms(data);
    }
  }, [data, setRooms]);

  return { data, isLoading, error };
};
