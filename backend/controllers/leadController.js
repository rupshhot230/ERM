import Lead from '../models/Lead.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json({ success: true, data: leads });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createLead = async (req, res) => {
  try {
    const leadId = req.body.leadId || await getNextSequentialId(Lead, 'leadId', 'LD', 3);
    const newLead = await Lead.create({
      ...req.body,
      leadId
    });
    res.status(201).json({ success: true, message: 'Lead created successfully', data: newLead });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { leadId: req.params.id }] },
      req.body,
      { new: true }
    );
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }
    res.json({ success: true, message: 'Lead updated successfully', data: lead });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findOneAndDelete({
      $or: [{ _id: req.params.id }, { leadId: req.params.id }]
    });
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }
    res.json({ success: true, message: 'Lead deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
