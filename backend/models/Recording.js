import mongoose from 'mongoose';

const recordingSchema = new mongoose.Schema({
  recordingId: {
    type: String,
    required: true,
    unique: true
  },
  customer: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  employee: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Recording = mongoose.model('Recording', recordingSchema);
export default Recording;
