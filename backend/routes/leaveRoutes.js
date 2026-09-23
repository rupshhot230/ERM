import express from 'express';
import { getLeaves, createLeave, updateLeaveStatus } from '../controllers/leaveController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getLeaves);
router.post('/', createLeave);
router.put('/:id/status', updateLeaveStatus);

export default router;
