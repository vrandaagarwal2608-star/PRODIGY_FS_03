import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ChatWindow } from '../components/ChatWindow';
import { useChatStore } from '../store/useChatStore';

export const ChatPage: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const { rooms, setSelectedRoom } = useChatStore();

  useEffect(() => {
    if (roomId) {
      const room = rooms.find((r) => r._id === roomId);
      if (room) {
        setSelectedRoom(room);
      }
    }
  }, [roomId, rooms, setSelectedRoom]);

  return (
    <Layout>
      <ChatWindow />
    </Layout>
  );
};
