import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  taskId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  desc: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'testing', 'completed'],
    default: 'pending'
  },
  date: {
    type: String,
    default: ''
  },
  comments: {
    type: Number,
    default: 0
  },
  attach: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);
export default Task;
