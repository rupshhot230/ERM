import Payroll from '../models/Payroll.js';
import Employee from '../models/Employee.js';
import { getNextSequentialId } from '../utils/idGenerator.js';

export const getPayrolls = async (req, res) => {
  try {
    const { month } = req.query;
    const filter = {};
    if (month && month !== 'All') {
      filter.month = month;
    }
    const payrolls = await Payroll.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: payrolls });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createPayroll = async (req, res) => {
  try {
    const { generateAll, month, status = 'Paid' } = req.body;

    // 1. Bulk Generate Payroll for ALL Employees in Employee Directory
    if (generateAll) {
      if (!month) {
        return res.status(400).json({ success: false, message: 'Please select a month to generate payroll.' });
      }

      // Fetch EVERY employee from Employee Management
      const employees = await Employee.find().sort({ employeeId: 1 });
      if (employees.length === 0) {
        return res.status(400).json({ success: false, message: 'No employees found in Employee Management.' });
      }

      const processedRecords = [];
      for (const emp of employees) {
        const empName = emp.name || `${emp.firstName || ''} ${emp.lastName || ''}`.trim() || 'Employee';
        const empId = emp.employeeId || '';
        const empDept = emp.department || 'General';

        const baseNum = typeof emp.salary === 'number' && emp.salary > 0 ? emp.salary : 5000;
        const bonusNum = req.body.bonus ? parseFloat(String(req.body.bonus).replace(/[^0-9.]/g, '')) || 0 : 0;
        const netNum = baseNum + bonusNum;

        // Check if payroll already exists for this employee for this month
        const existing = await Payroll.findOne({
          month,
          $or: [
            ...(empId ? [{ employeeId: empId }] : []),
            { employee: empName }
          ]
        });

        if (existing) {
          // Update existing entry with synced employee salary & status
          const updated = await Payroll.findByIdAndUpdate(
            existing._id,
            {
              employee: empName,
              employeeId: empId,
              department: empDept,
              salary: `$${baseNum.toLocaleString()}`,
              bonus: `$${bonusNum.toLocaleString()}`,
              net: `$${netNum.toLocaleString()}`,
              status: status || existing.status || 'Paid'
            },
            { new: true }
          );
          processedRecords.push(updated);
        } else {
          // Create new sequential payroll record
          const payrollId = await getNextSequentialId(Payroll, 'payrollId', 'PAY-', 3);
          const created = await Payroll.create({
            payrollId,
            employee: empName,
            employeeId: empId,
            department: empDept,
            month,
            salary: `$${baseNum.toLocaleString()}`,
            bonus: `$${bonusNum.toLocaleString()}`,
            net: `$${netNum.toLocaleString()}`,
            status: status || 'Paid'
          });
          processedRecords.push(created);
        }
      }

      return res.status(201).json({
        success: true,
        message: `Successfully generated and synced payroll for all ${employees.length} employee(s) in Employee Management for ${month}.`,
        totalEmployees: employees.length,
        count: processedRecords.length,
        data: processedRecords
      });
    }

    // 2. Individual Employee Payroll Generation
    const { employee, salary, bonus = '$0' } = req.body;
    if (!employee || !month || !salary) {
      return res.status(400).json({ success: false, message: 'Employee name, month, and base salary are required.' });
    }

    const cleanSalaryNum = parseFloat(String(salary).replace(/[^0-9.]/g, '')) || 0;
    const cleanBonusNum = parseFloat(String(bonus).replace(/[^0-9.]/g, '')) || 0;
    const netFormatted = req.body.net || `$${(cleanSalaryNum + cleanBonusNum).toLocaleString()}`;

    const payrollId = req.body.payrollId || await getNextSequentialId(Payroll, 'payrollId', 'PAY-', 3);
    const newPayroll = await Payroll.create({
      payrollId,
      employee: employee.trim(),
      month: month.trim(),
      salary: String(salary).startsWith('$') ? salary : `$${cleanSalaryNum.toLocaleString()}`,
      bonus: String(bonus).startsWith('$') ? bonus : `$${cleanBonusNum.toLocaleString()}`,
      net: netFormatted,
      status: req.body.status || 'Paid'
    });

    res.status(201).json({ success: true, message: 'Payroll record created successfully', data: newPayroll });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updatePayroll = async (req, res) => {
  try {
    const payroll = await Payroll.findOneAndUpdate(
      { $or: [{ _id: req.params.id }, { payrollId: req.params.id }] },
      req.body,
      { new: true }
    );
    if (!payroll) {
      return res.status(404).json({ success: false, message: 'Payroll record not found' });
    }
    res.json({ success: true, message: 'Payroll record updated successfully', data: payroll });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deletePayroll = async (req, res) => {
  try {
    const payroll = await Payroll.findOneAndDelete({
      $or: [{ _id: req.params.id }, { payrollId: req.params.id }]
    });
    if (!payroll) {
      return res.status(404).json({ success: false, message: 'Payroll record not found' });
    }
    res.json({ success: true, message: 'Payroll record deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
