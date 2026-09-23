import mongoose from 'mongoose';

const leaveSchema = new mongoose.Schema({
  leaveId: {
    type: String,
    required: true,
    unique: true
  },
  employee: {
    type: String,
    required: true
  },
  employeeId: {
    type: String,
    trim: true
  },
  leaveType: {
    type: String,
    required: true
  },
  startDate: {
    type: String,
    required: true
  },
  endDate: {
    type: String,
    required: true
  },
  days: {
    type: Number,
    required: true
  },
  reason: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  }
}, { timestamps: true });

const Leave = mongoose.model('Leave', leaveSchema);
export default Leave;
