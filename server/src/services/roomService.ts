import mongoose from 'mongoose';
import { Room } from '../models/Room.js';
import { ApiError } from '../utils/ApiError.js';

export const createRoom = async (
  userId: string,
  roomName: string,
  isGroup: boolean,
  members: string[] = [],
  description?: string
) => {
  const memberIds = [...new Set([userId, ...members])].map((id) => new mongoose.Types.ObjectId(id));

  const room = await Room.create({
    roomName,
    description: description || '',
    isGroup,
    members: memberIds,
    admins: [new mongoose.Types.ObjectId(userId)],
    createdBy: new mongoose.Types.ObjectId(userId),
  });

  return room.populate('members', 'username avatar isOnline lastSeen');
};

export const getUserRooms = async (userId: string) => {
  return Room.find({ members: new mongoose.Types.ObjectId(userId) })
    .populate('members', 'username avatar isOnline lastSeen')
    .populate('lastMessage')
    .sort({ updatedAt: -1 });
};

export const joinRoom = async (roomId: string, userId: string) => {
  const room = await Room.findById(roomId);
  if (!room) throw new ApiError(404, 'Room not found');

  if (room.members.some((m) => m.toString() === userId)) {
    throw new ApiError(400, 'Already a member of this room');
  }

  room.members.push(new mongoose.Types.ObjectId(userId));
  await room.save();
  return room.populate('members', 'username avatar isOnline lastSeen');
};

export const leaveRoom = async (roomId: string, userId: string) => {
  const room = await Room.findById(roomId);
  if (!room) throw new ApiError(404, 'Room not found');

  room.members = room.members.filter((m) => m.toString() !== userId);
  if (room.members.length === 0) {
    await Room.findByIdAndDelete(roomId);
    return { message: 'Room deleted as last member left' };
  }
  await room.save();
  return { message: 'Left room successfully' };
};
