import Project from '../models/Project.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ success: true, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const projectId = req.body.projectId || await getNextSequentialId(Project, 'projectId', 'PRJ', 3);
    const newProject = await Project.create({
      ...req.body,
      projectId
    });
    res.status(201).json({ success: true, message: 'Project created successfully', data: newProject });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { projectId: req.params.id }] },
      req.body,
      { new: true }
    );
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, message: 'Project updated successfully', data: project });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      $or: [{ _id: req.params.id }, { projectId: req.params.id }]
    });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
