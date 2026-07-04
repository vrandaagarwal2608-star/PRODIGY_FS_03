import { Router } from 'express';
import { createNewRoom, getRooms, joinUserToRoom, leaveUserFromRoom } from '../controllers/roomController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.post('/', createNewRoom);
router.get('/', getRooms);
router.post('/:roomId/join', joinUserToRoom);
router.post('/:roomId/leave', leaveUserFromRoom);

export default router;
