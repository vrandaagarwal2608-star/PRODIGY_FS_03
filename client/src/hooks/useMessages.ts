import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import { useChatStore } from '../store/useChatStore';
import { Message } from '../types';

export const useMessages = (roomId: string) => {
  const queryClient = useQueryClient();
  const { setMessages } = useChatStore();

  const { isLoading } = useQuery<Message[]>({
    queryKey: ['messages', roomId],
    queryFn: async () => {
      const { data } = await api.get(`/messages/${roomId}`);
      setMessages(roomId, data.data);
      return data.data;
    },
    enabled: !!roomId,
  });

  const sendMessage = useMutation({
    mutationFn: async (messageData: { message: string; messageType?: string; fileUrl?: string }) => {
      const { data } = await api.post('/messages', { ...messageData, roomId });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', roomId] });
    },
  });

  const editMessageMutation = useMutation({
    mutationFn: async ({ messageId, message }: { messageId: string; message: string }) => {
      const { data } = await api.put(`/messages/${messageId}`, { message });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', roomId] });
    },
  });

  const deleteMessageMutation = useMutation({
    mutationFn: async (messageId: string) => {
      await api.delete(`/messages/${messageId}`);
      return messageId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', roomId] });
    },
  });

  return {
    isLoading,
    sendMessage: sendMessage.mutateAsync,
    editMessage: editMessageMutation.mutateAsync,
    deleteMessage: deleteMessageMutation.mutateAsync,
  };
};
