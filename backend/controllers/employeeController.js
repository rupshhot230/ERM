import Employee from '../models/Employee.js';
import User from '../models/User.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json({ success: true, data: employees });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findOne({
      $or: [{ _id: req.params.id }, { employeeId: req.params.id }]
    });
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    res.json({ success: true, data: employee });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, mobile, department, branch, designation, salary, password, role } = req.body;
    
    if (!firstName || !lastName || !email || !mobile || !department || !branch) {
      return res.status(400).json({ 
        success: false, 
        message: 'First name, last name, email, mobile, department, and branch are required.' 
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check if email already exists
    const existingEmp = await Employee.findOne({ email: normalizedEmail });
    if (existingEmp) {
      return res.status(400).json({ 
        success: false, 
        message: `An employee with email "${normalizedEmail}" already exists.` 
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: `A user account with email "${normalizedEmail}" already exists.` 
      });
    }

    // Determine employeeId
    let finalEmployeeId = req.body.employeeId ? req.body.employeeId.trim().toUpperCase() : '';
    if (finalEmployeeId) {
      const empWithId = await Employee.findOne({ employeeId: finalEmployeeId });
      if (empWithId) {
        return res.status(400).json({ 
          success: false, 
          message: `Employee ID "${finalEmployeeId}" is already taken. Please choose another.` 
        });
      }
      const userWithId = await User.findOne({ employeeId: finalEmployeeId });
      if (userWithId) {
        return res.status(400).json({ 
          success: false, 
          message: `Employee ID "${finalEmployeeId}" is already linked to a user account.` 
        });
      }
    } else {
      finalEmployeeId = await getNextSequentialId(Employee, 'employeeId', 'EMP', 3);
    }

    // 1. Create Employee Profile
    const newEmployee = await Employee.create({
      employeeId: finalEmployeeId,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      name: `${firstName.trim()} ${lastName.trim()}`,
      email: normalizedEmail,
      mobile: mobile.trim(),
      department,
      branch,
      designation: designation || 'Staff',
      salary: salary || 0,
      status: 'Active'
    });

    // 2. Create User Login Account for the employee
    const initialPassword = (password && password.trim()) ? password.trim() : 'emp123';
    const userRole = role || 'Employee';
    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(firstName.trim() + '+' + lastName.trim())}&background=2563EB&color=fff`;

    await User.create({
      name: `${firstName.trim()} ${lastName.trim()}`,
      email: normalizedEmail,
      employeeId: finalEmployeeId,
      password: initialPassword,
      role: userRole,
      avatar: avatarUrl
    });

    res.status(201).json({ 
      success: true, 
      message: `Employee ${newEmployee.name} created successfully with ID ${finalEmployeeId}.`,
      data: newEmployee,
      credentials: {
        employeeId: finalEmployeeId,
        email: normalizedEmail,
        temporaryPassword: initialPassword
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { employeeId: req.params.id }] },
      req.body,
      { new: true, runValidators: true }
    );
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    res.json({ success: true, message: 'Employee updated successfully', data: employee });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findOneAndDelete({
      $or: [{ _id: req.params.id }, { employeeId: req.params.id }]
    });
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    // Also remove associated user credentials if any
    await User.findOneAndDelete({
      $or: [{ employeeId: employee.employeeId }, { email: employee.email }]
    });
    res.json({ success: true, message: 'Employee and user credentials deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
