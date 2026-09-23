import mongoose from 'mongoose';

const branchSchema = new mongoose.Schema({
  branchId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  manager: {
    type: String,
    default: 'Unassigned'
  },
  employees: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    default: 'Active'
  }
}, { timestamps: true });

const Branch = mongoose.model('Branch', branchSchema);
export default Branch;
