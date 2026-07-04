export interface User {
  _id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  isOnline?: boolean;
  lastSeen?: string;
  createdAt?: string;
}

export interface Room {
  _id: string;
  roomName: string;
  description?: string;
  isGroup: boolean;
  members: User[];
  admins: string[];
  createdBy: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export type MessageType = 'text' | 'image' | 'file' | 'voice' | 'system';

export interface Message {
  _id: string;
  sender: User;
  room: string;
  message: string;
  messageType: MessageType;
  fileUrl?: string;
  fileName?: string;
  readBy: { user: string; readAt: string }[];
  isEdited: boolean;
  editedAt?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
