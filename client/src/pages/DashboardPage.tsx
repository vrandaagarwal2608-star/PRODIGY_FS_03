import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Plus } from 'lucide-react';
import { useChatStore } from '../store/useChatStore';
import { Link } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const { rooms } = useChatStore();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          New Room
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room, index) => (
          <motion.div
            key={room._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={`/chat/${room._id}`}
              className="block p-6 bg-card rounded-xl border hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium nucleus">
                  {room.roomName[0]}
                </div>
                <div>
                  <h3 className="font-semibold">{room.roomName}</h3>
                  <p className="text-sm text-muted-foreground">
                    {room.members.length} members
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {room.description || 'No description'}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>

      {rooms.length === 0 && (
        <div className="text-center py-20">
          <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No rooms yet</h2>
          <p className="text-muted-foreground">
            Create a new room or join an existing one to start chatting
          </p>
        </div>
      )}
    </div>
  );
};
