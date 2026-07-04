import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Users, Settings, LogOut, Menu, X, Plus } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useChatStore } from '../store/useChatStore';
import api from '../services/api';

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);
  const { rooms, selectedRoom, addRoom } = useChatStore();
  const [isOpen, setIsOpen] = useState(false);

  const handleCreateRoom = async () => {
    const roomName = window.prompt('Enter room name:');
    if (!roomName) return;
    try {
      const { data } = await api.post('/rooms', { roomName, isGroup: true });
      if (data.success) {
        addRoom(data.data);
      }
    } catch (e) {
      console.error('Failed to create room', e);
      alert('Failed to create room');
    }
  };

  const navItems = [
    { path: '/chat', icon: MessageSquare, label: 'Chat' },
    { path: '/users', icon: Users, label: 'Users' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-primary text-primary-foreground rounded-lg lg:hidden"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 lg:hidden z-40"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`fixed lg:static inset-y-0 left-0 w-80 bg-card border-r flex flex-col z-50 transition-transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">Chat App</h1>
            <button
              onClick={handleCreateRoom}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Rooms</div>
          {rooms.map((room) => (
            <Link
              key={room._id}
              to={`/chat/${room._id}`}
              className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                selectedRoom?._id === room._id ? 'bg-primary/10 text-primary' : 'hover:bg-secondary'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-lg font-medium">
                {room.roomName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{room.roomName}</p>
                <p className="text-xs text-muted-foreground truncate">{room.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="p-4 border-t space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                location.pathname === item.path ? 'bg-primary/10 text-primary' : 'hover:bg-secondary'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
          <button
            onClick={() => logout()}
            className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
};
