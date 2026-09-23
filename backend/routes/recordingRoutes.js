import express from 'express';
import { getRecordings, createRecording } from '../controllers/recordingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getRecordings);
router.post('/', createRecording);

export default router;
