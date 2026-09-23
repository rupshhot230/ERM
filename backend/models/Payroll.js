import mongoose from 'mongoose';

const payrollSchema = new mongoose.Schema({
  payrollId: {
    type: String,
    required: true,
    unique: true
  },
  employee: {
    type: String,
    required: true
  },
  employeeId: {
    type: String
  },
  department: {
    type: String
  },
  month: {
    type: String,
    required: true
  },
  salary: {
    type: String,
    required: true
  },
  bonus: {
    type: String,
    default: '$0'
  },
  net: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Paid', 'Processing', 'Failed'],
    default: 'Processing'
  }
}, { timestamps: true });

const Payroll = mongoose.model('Payroll', payrollSchema);
export default Payroll;
