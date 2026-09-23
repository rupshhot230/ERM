import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  leadId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  contact: {
    type: String,
    default: ''
  },
  mobile: {
    type: String,
    required: true
  },
  email: {
    type: String,
    default: ''
  },
  company: {
    type: String,
    default: ''
  },
  source: {
    type: String,
    default: 'Website'
  },
  budget: {
    type: Number,
    default: 0
  },
  assignedTo: {
    type: String,
    default: 'Unassigned'
  },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Qualified', 'Won', 'Lost'],
    default: 'New'
  }
}, { timestamps: true });

const Lead = mongoose.model('Lead', leadSchema);
export default Lead;
