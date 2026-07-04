import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useSocketEvents } from '../hooks/useSocketEvents';
import { useRooms } from '../hooks/useRooms';

export const AppInitializer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useAuth();
  useSocketEvents();
  useRooms();
  return <>{children}</>;
};
