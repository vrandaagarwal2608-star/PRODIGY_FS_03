import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createRoom, getUserRooms, joinRoom, leaveRoom } from '../services/roomService.js';
import { ApiError } from '../utils/ApiError.js';

export const createNewRoom = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { roomName, isGroup, members, description } = req.body;

  if (!roomName) throw new ApiError(400, 'Room name is required');

  const room = await createRoom(req.user._id.toString(), roomName, isGroup || false, members, description);
  res.status(201).json({ success: true, data: room });
});

export const getRooms = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const rooms = await getUserRooms(req.user._id.toString());
  res.status(200).json({ success: true, data: rooms });
});

export const joinUserToRoom = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { roomId } = req.params;
  const room = await joinRoom(roomId, req.user._id.toString());
  res.status(200).json({ success: true, data: room });
});

export const leaveUserFromRoom = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { roomId } = req.params;
  const result = await leaveRoom(roomId, req.user._id.toString());
  res.status(200).json({ success: true, data: result });
});
