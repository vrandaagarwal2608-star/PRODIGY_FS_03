import { useEffect } from 'react';
import { useChatStore } from '../store/useChatStore';
import { useSocketStore } from '../store/useSocketStore';
import { useAuthStore } from '../store/useAuthStore';
import { socket, connectSocket, disconnectSocket } from '../services/socket';
import { useQueryClient } from '@tanstack/react-query';

export const useSocketEvents = () => {
  const token = useAuthStore((state) => state.token);
  const addMessage = useChatStore((state) => state.addMessage);
  const updateMessage = useChatStore((state) => state.updateMessage);
  const deleteMessage = useChatStore((state) => state.deleteMessage);

  const setConnected = useSocketStore((state) => state.setConnected);
  const addTypingUser = useSocketStore((state) => state.addTypingUser);
  const removeTypingUser = useSocketStore((state) => state.removeTypingUser);
  const queryClient = useQueryClient();

  // Manage socket connect/disconnect based on auth token
  useEffect(() => {
    if (token && !socket.connected) {
      connectSocket(token);
    } else if (!token && socket.connected) {
      disconnectSocket();
    }
  }, [token]);

  // Register all socket event listeners
  useEffect(() => {
    const onConnect = () => {
      setConnected(true);
    };

    const onDisconnect = () => {
      setConnected(false);
    };

    const onReceiveMessage = (message: any) => {
      const roomIdStr = message.room?._id ? message.room._id : message.room;
      addMessage(roomIdStr, message);
    };

    const onMessageEdited = (message: any) => {
      const roomIdStr = message.room?._id ? message.room._id : message.room;
      updateMessage(roomIdStr, message._id, {
        message: message.message,
        isEdited: true,
        editedAt: message.editedAt,
      });
    };

    const onMessageDeleted = (payload: any) => {
      const { roomId, messageId } = payload;
      if (roomId && messageId) {
        deleteMessage(roomId, messageId);
      }
    };

    const onTypingStart = (payload: any) => {
      const { roomId, userId, username } = payload;
      addTypingUser(roomId, { userId, username });
    };

    const onTypingStop = (payload: any) => {
      const { roomId, userId } = payload;
      removeTypingUser(roomId, userId);
    };

    const onMessagesRead = ({ roomId }: any) => {
      queryClient.invalidateQueries({ queryKey: ['messages', roomId] });
    };

    const onUserStatusChange = ({ _userId, _isOnline }: any) => {
      // Could update a specific user list store here if needed
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('receive-message', onReceiveMessage);
    socket.on('message-edited', onMessageEdited);
    socket.on('message-deleted', onMessageDeleted);
    socket.on('typing-start', onTypingStart);
    socket.on('typing-stop', onTypingStop);
    socket.on('messages-read', onMessagesRead);
    socket.on('user-status-change', onUserStatusChange);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('receive-message', onReceiveMessage);
      socket.off('message-edited', onMessageEdited);
      socket.off('message-deleted', onMessageDeleted);
      socket.off('typing-start', onTypingStart);
      socket.off('typing-stop', onTypingStop);
      socket.off('messages-read', onMessagesRead);
      socket.off('user-status-change', onUserStatusChange);
    };
  }, [
    addMessage,
    updateMessage,
    deleteMessage,
    setConnected,
    addTypingUser,
    removeTypingUser,
    queryClient,
  ]);
};
