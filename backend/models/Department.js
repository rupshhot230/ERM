import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  deptId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  head: {
    type: String,
    default: 'Unassigned'
  },
  count: {
    type: Number,
    default: 0
  },
  budget: {
    type: String,
    default: '$0'
  }
}, { timestamps: true });

const Department = mongoose.model('Department', departmentSchema);
export default Department;
