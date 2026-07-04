import React from 'react';
import { motion } from 'framer-motion';

interface TypingIndicatorProps {
  users: { userId: string; username: string }[];
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ users }) => {
  const text = users.length === 1 
    ? `${users[0].username} is typing...`
    : `${users.length} people are typing...`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 text-sm text-muted-foreground"
    >
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 bg-muted-foreground rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
      <span className="text-xs">{text}</span>
    </motion.div>
  );
};
