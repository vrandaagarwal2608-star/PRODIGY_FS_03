import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '../store/useChatStore';
import { MessageBubble } from './MessageBubble';
import { useAuthStore } from '../store/useAuthStore';

interface MessageListProps {
  roomId?: string;
  isLoading?: boolean;
}

export const MessageList: React.FC<MessageListProps> = ({ roomId, isLoading }) => {
  const messages = useChatStore((state) => (roomId ? state.messages[roomId] || [] : []));
  const user = useAuthStore((state) => state.user);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-muted-foreground">
          <p className="text-sm font-medium">No messages yet</p>
          <p className="text-xs">Start typing to begin!</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto p-4 space-y-4">
      <AnimatePresence initial={false}>
        {messages.map((message, index) => (
          <motion.div
            key={message._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <MessageBubble
              message={message}
              isOwn={message.sender._id === user?._id}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
