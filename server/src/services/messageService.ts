import mongoose from 'mongoose';
import { Message } from '../models/Message.js';
import { Room } from '../models/Room.js';
import { ApiError } from '../utils/ApiError.js';

export const createMessage = async (
  senderId: string,
  roomId: string,
  message: string,
  messageType: string = 'text',
  fileUrl?: string,
  repliedTo?: string
) => {
  const room = await Room.findById(roomId);
  if (!room) throw new ApiError(404, 'Room not found');

  const newMessage = await Message.create({
    sender: new mongoose.Types.ObjectId(senderId),
    room: new mongoose.Types.ObjectId(roomId),
    message,
    messageType,
    fileUrl,
    repliedTo: repliedTo ? new mongoose.Types.ObjectId(repliedTo) : undefined,
  });

  return newMessage.populate('sender', 'username avatar');
};

export const getMessagesByRoom = async (roomId: string, page: number = 1, limit: number = 50) => {
  const skip = (page - 1) * limit;
  return Message.find({ room: new mongoose.Types.ObjectId(roomId), isDeleted: false })
    .populate('sender', 'username avatar')
    .populate('repliedTo', 'message sender')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
};

export const searchMessages = async (roomId: string, query: string) => {
  return Message.find({
    room: new mongoose.Types.ObjectId(roomId),
    message: { $regex: query, $options: 'i' },
    isDeleted: false,
  })
    .populate('sender', 'username avatar')
    .sort({ createdAt: -1 })
    .limit(50);
};

export const editMessage = async (messageId: string, userId: string, newMessage: string) => {
  const message = await Message.findOne({
    _id: new mongoose.Types.ObjectId(messageId),
    sender: new mongoose.Types.ObjectId(userId),
  });

  if (!message) throw new ApiError(404, 'Message not found or unauthorized');
  if (message.isDeleted) throw new ApiError(400, 'Cannot edit deleted message');

  message.message = newMessage;
  message.isEdited = true;
  message.editedAt = new Date();
  await message.save();

  return message.populate('sender', 'username avatar');
};

export const deleteMessage = async (messageId: string, userId: string) => {
  const message = await Message.findOne({
    _id: new mongoose.Types.ObjectId(messageId),
    sender: new mongoose.Types.ObjectId(userId),
  });

  if (!message) throw new ApiError(404, 'Message not found or unauthorized');

  message.isDeleted = true;
  message.message = 'This message has been deleted';
  await message.save();

  return message;
};

export const markMessagesAsRead = async (roomId: string, userId: string) => {
  await Message.updateMany(
    { room: new mongoose.Types.ObjectId(roomId), 'readBy.user': { $ne: new mongoose.Types.ObjectId(userId) } },
    { $addToSet: { readBy: { user: new mongoose.Types.ObjectId(userId), readAt: new Date() } } }
  );
};
