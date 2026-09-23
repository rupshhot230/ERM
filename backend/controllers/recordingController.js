import Recording from '../models/Recording.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getRecordings = async (req, res) => {
  try {
    const recordings = await Recording.find().sort({ createdAt: -1 });
    res.json({ success: true, data: recordings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createRecording = async (req, res) => {
  try {
    const recordingId = req.body.recordingId || await getNextSequentialId(Recording, 'recordingId', 'REC-', 3);
    const newRec = await Recording.create({
      ...req.body,
      recordingId
    });
    res.status(201).json({ success: true, message: 'Recording saved', data: newRec });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
