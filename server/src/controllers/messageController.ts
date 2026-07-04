import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createMessage, getMessagesByRoom, searchMessages, editMessage, deleteMessage } from '../services/messageService.js';
import { ApiError } from '../utils/ApiError.js';

export const sendMessage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { roomId, message, messageType, fileUrl, repliedTo } = req.body;

  if (!roomId || !message) throw new ApiError(400, 'Room ID and message are required');

  const newMessage = await createMessage(req.user._id.toString(), roomId, message, messageType, fileUrl, repliedTo);
  res.status(201).json({ success: true, data: newMessage });
});

export const getMessages = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { roomId } = req.params;
  const { page, limit } = req.query;

  const messages = await getMessagesByRoom(roomId, Number(page) || 1, Number(limit) || 50);
  res.status(200).json({ success: true, data: messages });
});

export const searchRoomMessages = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { roomId } = req.params;
  const { query } = req.query;

  if (!query) throw new ApiError(400, 'Search query is required');

  const messages = await searchMessages(roomId, query as string);
  res.status(200).json({ success: true, data: messages });
});

export const editExistingMessage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { messageId } = req.params;
  const { message } = req.body;

  if (!message) throw new ApiError(400, 'Message content is required');

  const updatedMessage = await editMessage(messageId, req.user._id.toString(), message);
  res.status(200).json({ success: true, data: updatedMessage });
});

export const deleteExistingMessage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { messageId } = req.params;

  await deleteMessage(messageId, req.user._id.toString());
  res.status(200).json({ success: true, message: 'Message deleted' });
});
