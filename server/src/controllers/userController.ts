import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getUserProfile, updateUserProfile, getAllUsers, sendFriendRequest, acceptFriendRequest } from '../services/userService.js';
import { ApiError } from '../utils/ApiError.js';

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const user = await getUserProfile(req.user._id.toString());
  res.status(200).json({ success: true, data: user });
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { username, bio, avatar } = req.body;
  const user = await updateUserProfile(req.user._id.toString(), { username, bio, avatar });
  res.status(200).json({ success: true, data: user });
});

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { search } = req.query;
  const users = await getAllUsers(req.user._id.toString(), search as string);
  res.status(200).json({ success: true, data: users });
});

export const sendRequest = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { userId } = req.params;
  const result = await sendFriendRequest(req.user._id.toString(), userId);
  res.status(200).json({ success: true, data: result });
});

export const acceptRequest = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, 'Not authenticated');
  const { userId } = req.params;
  const result = await acceptFriendRequest(req.user._id.toString(), userId);
  res.status(200).json({ success: true, data: result });
});
