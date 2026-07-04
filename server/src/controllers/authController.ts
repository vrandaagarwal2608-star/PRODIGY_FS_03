import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { registerUser, loginUser } from '../services/authService.js';
import { ApiError } from '../utils/ApiError.js';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    throw new ApiError(400, 'Please provide all required fields');
  }

  const result = await registerUser(username, email, password);
  res.status(201).json({ success: true, data: result });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Please provide email and password');
  }

  const result = await loginUser(email, password);
  res.status(200).json({ success: true, data: result });
});
