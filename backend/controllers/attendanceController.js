import Attendance from '../models/Attendance.js';
import Employee from '../models/Employee.js';

export const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find().sort({ createdAt: -1 });
    const totalEmployees = await Employee.countDocuments();
    const presentToday = attendance.filter(a => a.status === 'Present').length;
    const absentToday = attendance.filter(a => a.status === 'Absent').length;
    const onLeave = attendance.filter(a => a.status === 'On Leave').length;

    res.json({
      success: true,
      stats: {
        totalEmployees,
        presentToday,
        absentToday,
        onLeave
      },
      data: attendance
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createAttendance = async (req, res) => {
  try {
    const record = await Attendance.create(req.body);
    res.status(201).json({ success: true, data: record });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
