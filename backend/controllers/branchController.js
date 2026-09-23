import Branch from '../models/Branch.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getBranches = async (req, res) => {
  try {
    const branches = await Branch.find().sort({ createdAt: -1 });
    res.json({ success: true, data: branches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createBranch = async (req, res) => {
  try {
    if (!req.body.name || !req.body.name.trim()) {
      return res.status(400).json({ success: false, message: 'Branch name is required' });
    }
    const branchId = req.body.branchId || await getNextSequentialId(Branch, 'branchId', 'BR-', 3);
    const newBranch = await Branch.create({
      ...req.body,
      name: req.body.name.trim(),
      branchId
    });
    res.status(201).json({ success: true, message: 'Branch created successfully', data: newBranch });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateBranch = async (req, res) => {
  try {
    const branch = await Branch.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { branchId: req.params.id }] },
      req.body,
      { new: true }
    );
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }
    res.json({ success: true, message: 'Branch updated successfully', data: branch });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteBranch = async (req, res) => {
  try {
    const branch = await Branch.findOneAndDelete({
      $or: [{ _id: req.params.id }, { branchId: req.params.id }]
    });
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }
    res.json({ success: true, message: 'Branch deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
