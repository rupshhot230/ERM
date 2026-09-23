import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  projectId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  client: {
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
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Testing', 'Completed'],
    default: 'Pending'
  },
  progress: {
    type: Number,
    default: 0
  },
  description: {
    type: String,
    default: ''
  },
  team: [{
    employeeId: { type: String },
    name: { type: String },
    designation: { type: String },
    department: { type: String },
    avatar: { type: String },
    email: { type: String }
  }]
}, { timestamps: true });

const Project = mongoose.model('Project', projectSchema);
export default Project;
