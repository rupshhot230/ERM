import Leave from '../models/Leave.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });
    res.json({ success: true, data: leaves });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    // Only employees can apply for leaves
    if (req.user && ['SuperAdmin', 'Admin', 'HR'].includes(req.user.role) && !req.body.overrideRole) {
      return res.status(403).json({ 
        success: false, 
        message: 'Only employees can apply for leaves. Administrators manage and approve leave requests.' 
      });
    }

    if (!leaveType || !startDate || !endDate) {
      return res.status(400).json({ success: false, message: 'Leave type, start date, and end date are required.' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1);
    
    const leaveId = await getNextSequentialId(Leave, 'leaveId', 'L', 3);

    const employeeName = req.user?.name || req.body.employee || 'Employee';
    const employeeId = req.user?.employeeId || req.body.employeeId || '';

    const newLeave = await Leave.create({
      leaveId,
      employee: employeeName,
      employeeId,
      leaveType,
      startDate,
      endDate,
      days,
      reason: reason || '',
      status: 'Pending'
    });

    res.status(201).json({ success: true, message: 'Leave request submitted successfully', data: newLeave });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const leave = await Leave.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { leaveId: req.params.id }] },
      { status },
      { new: true }
    );
    if (!leave) {
      return res.status(404).json({ success: false, message: 'Leave request not found' });
    }
    res.json({ success: true, message: `Leave ${status.toLowerCase()} successfully`, data: leave });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
