import { Server } from 'socket.io';
import { handleUserConnection } from './handlers/user.handler.js';
import { handleMessageEvents } from './handlers/message.handler.js';

export const initializeSocket = (io: Server) => {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    handleUserConnection(io, socket);
    handleMessageEvents(io, socket);

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
};
