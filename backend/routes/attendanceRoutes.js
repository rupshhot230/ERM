import express from 'express';
import { getAttendance, createAttendance } from '../controllers/attendanceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getAttendance);
router.post('/', createAttendance);

export default router;
