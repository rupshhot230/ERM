import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  checkIn: {
    type: String,
    default: '-'
  },
  checkOut: {
    type: String,
    default: '-'
  },
  hours: {
    type: String,
    default: '-'
  },
  status: {
    type: String,
    enum: ['Present', 'Late', 'On Leave', 'Absent'],
    default: 'Present'
  }
}, { timestamps: true });

const Attendance = mongoose.model('Attendance', attendanceSchema);
export default Attendance;
