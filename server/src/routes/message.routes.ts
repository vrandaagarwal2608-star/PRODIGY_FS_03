import { Router } from 'express';
import { sendMessage, getMessages, searchRoomMessages, editExistingMessage, deleteExistingMessage } from '../controllers/messageController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.post('/', sendMessage);
router.get('/:roomId', getMessages);
router.get('/:roomId/search', searchRoomMessages);
router.put('/:messageId', editExistingMessage);
router.delete('/:messageId', deleteExistingMessage);

export default router;
