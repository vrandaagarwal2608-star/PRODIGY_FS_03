import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '../store/useChatStore';
import { useMessages } from '../hooks/useMessages';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { TypingIndicator } from './TypingIndicator';
import { useSocketStore } from '../store/useSocketStore';
import { socket } from '../services/socket';

export const ChatWindow: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const { selectedRoom } = useChatStore();
  const { isLoading } = useMessages(roomId || '');
  const { typingUsers } = useSocketStore();

  useEffect(() => {
    if (roomId) {
      socket.emit('join-room', roomId);
      return () => {
        socket.emit('leave-room', roomId);
      };
    }
  }, [roomId]);

  if (!selectedRoom && !roomId) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Select a room</h2>
          <p className="text-muted-foreground">Choose a room to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="h-16 border-b flex items-center px-4 bg-card/50 backdrop-blur-sm">
        {selectedRoom && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-medium text-primary">
              {selectedRoom.roomName[0]}
            </div>
            <div>
              <h2 className="font-semibold">{selectedRoom.roomName}</h2>
              <p className="text-xs text-muted-foreground">
                {selectedRoom.members.length} members
              </p>
            </div>
          </div>
        )}
      </header>

      <div className="flex-1 overflow-hidden">
        <MessageList roomId={roomId} isLoading={isLoading} />
      </div>

      <AnimatePresence>
        {typingUsers[roomId || '']?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="px-4 py-2"
          >
            <TypingIndicator users={typingUsers[roomId || '']} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="border-t bg-card/50 backdrop-blur-sm p-4">
        <MessageInput roomId={roomId || ''} />
      </div>
    </div>
  );
};
