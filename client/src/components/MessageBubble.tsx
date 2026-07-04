import React from 'react';
import { format } from 'date-fns';
import { Check, CheckCheck } from 'lucide-react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn }) => {
  if (message.isDeleted) {
    return (
      <div className="flex justify-center py-2">
        <span className="text-xs text-muted-foreground italic">{message.message}</span>
      </div>
    );
  }

  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[70%] px-4 py-2 rounded-2xl ${
          isOwn
            ? 'bg-primary text-primary-foreground rounded-br-sm'
            : 'bg-secondary text-secondary-foreground rounded-bl-sm'
        }`}
      >
        {!isOwn && (
          <p className="text-xs font-medium mb-1 opacity-75">{message.sender.username}</p>
        )}
        <p className="text-sm leading-relaxed">{message.message}</p>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-[10px] opacity-60">
            {format(new Date(message.createdAt), 'h:mm a')}
          </span>
          {isOwn && (
            <span className="opacity-60">
              {message.readBy.length > 0 ? (
                <CheckCheck className="w-3 h-3" />
              ) : (
                <Check className="w-3 h-3" />
              )}
            </span>
          )}
        </div>
        {message.isEdited && (
          <span className="text-[10px] opacity-60 ml-1">(edited)</span>
        )}
      </div>
    </div>
  );
};
