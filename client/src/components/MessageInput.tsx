import React, { useState, useRef } from 'react';
import { Send, Paperclip, Smile } from 'lucide-react';
import { useMessages } from '../hooks/useMessages';
import { socket } from '../services/socket';
import { useAuthStore } from '../store/useAuthStore';

interface MessageInputProps {
  roomId: string;
}

export const MessageInput: React.FC<MessageInputProps> = ({ roomId }) => {
  const [message, setMessage] = useState('');
  useMessages(roomId);
  const user = useAuthStore((state) => state.user);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !user?._id) return;

    socket.emit('send-message', {
      roomId,
      message: message.trim(),
      senderId: user._id,
    });

    setMessage('');
    socket.emit('typing-stop', { roomId, userId: user._id });
  };

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setMessage(val);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    if (user?._id) {
      socket.emit('typing-start', { roomId, userId: user._id, username: user.username });

      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing-stop', { roomId, userId: user._id });
      }, 3000);
    }
  };

  const isSubmitDisabled = !message.trim() || !user?._id;

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <button
        type="button"
        className="p-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <Paperclip className="w-5 h-5" />
      </button>
      <div className="flex-1 relative">
        <input
          type="text"
          value={message}
          onChange={handleTyping}
          placeholder={user?._id ? 'Type a message...' : 'Loading user...'}
          disabled={!user?._id}
          className="w-full px-4 py-3 pr-10 rounded-xl border bg-background focus:ring-2 focus:ring-primary focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
        >
          <Smile className="w-5 h-5" />
        </button>
      </div>
      <button
        type="submit"
        disabled={isSubmitDisabled}
        className="p-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50"
      >
        <Send className="w-5 h-5" />
      </button>
    </form>
  );
};
