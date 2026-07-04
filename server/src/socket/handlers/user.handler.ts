import { Server, Socket } from 'socket.io';
import { User } from '../../models/User.js';

export const handleUserConnection = (_io: Server, socket: Socket) => {
  socket.on('user-online', async (userId: string) => {
    try {
      await User.findByIdAndUpdate(userId, { isOnline: true, lastSeen: new Date() });
      socket.broadcast.emit('user-status-change', { userId, isOnline: true });
    } catch (error) {
      console.error('Error updating user status:', error);
    }
  });

  socket.on('user-offline', async (userId: string) => {
    try {
      await User.findByIdAndUpdate(userId, { isOnline: false, lastSeen: new Date() });
      socket.broadcast.emit('user-status-change', { userId, isOnline: false });
    } catch (error) {
      console.error('Error updating user status:', error);
    }
  });
};
