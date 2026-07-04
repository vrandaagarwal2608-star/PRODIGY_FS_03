import { Router } from 'express';
import { getProfile, updateProfile, getUsers, sendRequest, acceptRequest } from '../controllers/userController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/', getUsers);
router.post('/friend-request/:userId', sendRequest);
router.post('/accept-friend/:userId', acceptRequest);

export default router;
