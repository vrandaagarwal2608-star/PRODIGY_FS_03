import { create } from 'zustand';

interface SocketState {
  isConnected: boolean;
  onlineUsers: string[];
  typingUsers: Record<string, { userId: string; username: string }[]>;
  setConnected: (connected: boolean) => void;
  setOnlineUsers: (users: string[]) => void;
  addTypingUser: (roomId: string, user: { userId: string; username: string }) => void;
  removeTypingUser: (roomId: string, userId: string) => void;
}

export const useSocketStore = create<SocketState>((set) => ({
  isConnected: false,
  onlineUsers: [],
  typingUsers: {},
  setConnected: (connected) => set({ isConnected: connected }),
  setOnlineUsers: (users) => set({ onlineUsers: users }),
  addTypingUser: (roomId, user) =>
    set((state) => ({
      typingUsers: {
        ...state.typingUsers,
        [roomId]: [...(state.typingUsers[roomId] || []), user],
      },
    })),
  removeTypingUser: (roomId, userId) =>
    set((state) => ({
      typingUsers: {
        ...state.typingUsers,
        [roomId]: state.typingUsers[roomId]?.filter((u) => u.userId !== userId) || [],
      },
    })),
}));
