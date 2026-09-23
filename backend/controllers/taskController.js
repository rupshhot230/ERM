import Task from '../models/Task.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const taskId = req.body.taskId || await getNextSequentialId(Task, 'taskId', 'T', 1);
    const newTask = await Task.create({
      ...req.body,
      taskId
    });
    res.status(201).json({ success: true, message: 'Task created successfully', data: newTask });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { taskId: req.params.id }] },
      req.body,
      { new: true }
    );
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      $or: [{ _id: req.params.id }, { taskId: req.params.id }]
    });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
