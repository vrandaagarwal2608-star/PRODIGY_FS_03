import { Server, Socket } from 'socket.io';
import { createMessage, editMessage, deleteMessage, markMessagesAsRead } from '../../services/messageService.js';

export const handleMessageEvents = (io: Server, socket: Socket) => {
  socket.on('join-room', (roomId: string) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);
  });

  socket.on('leave-room', (roomId: string) => {
    socket.leave(roomId);
    console.log(`User ${socket.id} left room ${roomId}`);
  });

  socket.on('send-message', async (data: { roomId: string; message: string; senderId: string; messageType?: string; fileUrl?: string }) => {
    try {
      const { roomId, message, senderId, messageType, fileUrl } = data;
      const newMessage = await createMessage(senderId, roomId, message, messageType, fileUrl);
      io.to(roomId).emit('receive-message', newMessage);
    } catch (error) {
      console.error('Error sending message:', error);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  socket.on('typing-start', (data: { roomId: string; userId: string; username: string }) => {
    socket.to(data.roomId).emit('typing-start', { userId: data.userId, username: data.username });
  });

  socket.on('typing-stop', (data: { roomId: string; userId: string }) => {
    socket.to(data.roomId).emit('typing-stop', { userId: data.userId });
  });

  socket.on('message-read', async (data: { roomId: string; userId: string }) => {
    try {
      await markMessagesAsRead(data.roomId, data.userId);
      socket.to(data.roomId).emit('messages-read', { userId: data.userId, roomId: data.roomId });
    } catch (error) {
      console.error('Error marking messages as read:', error);
    }
  });

  socket.on('edit-message', async (data: { messageId: string; userId: string; newMessage: string }) => {
    try {
      const updatedMessage = await editMessage(data.messageId, data.userId, data.newMessage);
      io.to(updatedMessage.room.toString()).emit('message-edited', updatedMessage);
    } catch (error) {
      console.error('Error editing message:', error);
      socket.emit('error', { message: 'Failed to edit message' });
    }
  });

  socket.on('delete-message', async (data: { messageId: string; userId: string }) => {
    try {
      const deletedMessage = await deleteMessage(data.messageId, data.userId);
      io.to(deletedMessage.room.toString()).emit('message-deleted', { messageId: data.messageId, roomId: deletedMessage.room.toString() });
    } catch (error) {
      console.error('Error deleting message:', error);
      socket.emit('error', { message: 'Failed to delete message' });
    }
  });
};
