import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import mongoose from 'mongoose';

export const getUserProfile = async (userId: string) => {
  const user = await User.findById(userId).select('-password -blockedUsers');
  if (!user) throw new ApiError(404, 'User not found');
  return user;
};

export const updateUserProfile = async (userId: string, data: { username?: string; bio?: string; avatar?: string }) => {
  const user = await User.findByIdAndUpdate(userId, { $set: data }, { new: true }).select('-password');
  if (!user) throw new ApiError(404, 'User not found');
  return user;
};

export const getAllUsers = async (currentUserId: string, search?: string) => {
  const query: any = { _id: { $ne: new mongoose.Types.ObjectId(currentUserId) } };
  if (search) {
    query.$or = [
      { username: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }
  return User.find(query).select('-password -blockedUsers').sort({ username: 1 });
};

export const sendFriendRequest = async (fromUserId: string, toUserId: string) => {
  if (fromUserId === toUserId) throw new ApiError(400, 'Cannot send friend request to yourself');

  const toUser = await User.findById(toUserId);
  if (!toUser) throw new ApiError(404, 'User not found');

  if (toUser.friendRequests.includes(new mongoose.Types.ObjectId(fromUserId))) {
    throw new ApiError(409, 'Friend request already sent');
  }

  await User.findByIdAndUpdate(toUserId, { $addToSet: { friendRequests: fromUserId } });
  return { message: 'Friend request sent' };
};

export const acceptFriendRequest = async (userId: string, requesterId: string) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, 'User not found');

  if (!user.friendRequests.some((id) => id.toString() === requesterId)) {
    throw new ApiError(400, 'No friend request from this user');
  }

  await User.findByIdAndUpdate(userId, {
    $pull: { friendRequests: requesterId },
    $addToSet: { friends: requesterId },
  });

  await User.findByIdAndUpdate(requesterId, { $addToSet: { friends: userId } });

  return { message: 'Friend request accepted' };
};
