import Department from '../models/Department.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find().sort({ createdAt: -1 });
    res.json({ success: true, data: departments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createDepartment = async (req, res) => {
  try {
    if (!req.body.name || !req.body.name.trim()) {
      return res.status(400).json({ success: false, message: 'Department name is required' });
    }
    const deptId = req.body.deptId || await getNextSequentialId(Department, 'deptId', 'D', 2);
    const newDept = await Department.create({
      ...req.body,
      name: req.body.name.trim(),
      deptId
    });
    res.status(201).json({ success: true, message: 'Department created successfully', data: newDept });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateDepartment = async (req, res) => {
  try {
    const department = await Department.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { deptId: req.params.id }] },
      req.body,
      { new: true }
    );
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }
    res.json({ success: true, message: 'Department updated successfully', data: department });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findOneAndDelete({
      $or: [{ _id: req.params.id }, { deptId: req.params.id }]
    });
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }
    res.json({ success: true, message: 'Department deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
