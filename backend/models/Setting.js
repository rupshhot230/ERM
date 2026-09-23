import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  companyName: {
    type: String,
    default: 'ERM Solutions Inc.'
  },
  supportEmail: {
    type: String,
    default: 'support@erm.com'
  },
  isDarkMode: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const Setting = mongoose.model('Setting', settingSchema);
export default Setting;
