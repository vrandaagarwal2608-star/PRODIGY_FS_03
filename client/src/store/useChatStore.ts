import { create } from 'zustand';
import { Room, Message } from '../types';

interface ChatState {
  selectedRoom: Room | null;
  messages: Record<string, Message[]>;
  rooms: Room[];
  setSelectedRoom: (room: Room | null) => void;
  setMessages: (roomId: string, messages: Message[]) => void;
  addMessage: (roomId: string, message: Message) => void;
  updateMessage: (roomId: string, messageId: string, updates: Partial<Message>) => void;
  deleteMessage: (roomId: string, messageId: string) => void;
  setRooms: (rooms: Room[]) => void;
  addRoom: (room: Room) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  selectedRoom: null,
  messages: {},
  rooms: [],
  setSelectedRoom: (room) => set({ selectedRoom: room }),
  setMessages: (roomId, messages) =>
    set((state) => ({
      messages: { ...state.messages, [roomId]: messages },
    })),
  addMessage: (roomId, message) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [roomId]: [...(state.messages[roomId] || []), message],
      },
    })),
  updateMessage: (roomId, messageId, updates) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [roomId]: (state.messages[roomId] || []).map((m) =>
          m._id === messageId ? { ...m, ...updates } : m
        ),
      },
    })),
  deleteMessage: (roomId, messageId) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [roomId]: (state.messages[roomId] || []).map((m) =>
          m._id === messageId ? { ...m, isDeleted: true, message: 'This message has been deleted' } : m
        ),
      },
    })),
  setRooms: (rooms) => set({ rooms }),
  addRoom: (room) => set((state) => ({ rooms: [room, ...state.rooms] })),
}));
