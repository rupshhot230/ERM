import User from '../models/User.js';
import Employee from '../models/Employee.js';
import Attendance from '../models/Attendance.js';
import Leave from '../models/Leave.js';
import Lead from '../models/Lead.js';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import Branch from '../models/Branch.js';
import Department from '../models/Department.js';
import Payroll from '../models/Payroll.js';
import Recording from '../models/Recording.js';
import Setting from '../models/Setting.js';

export const seedDatabase = async () => {
  try {
    // 1. Check if admin user exists
    const adminExists = await User.findOne({ email: 'admin@company.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@company.com',
        password: 'admin123',
        role: 'SuperAdmin'
      });
      console.log('[Seed] Admin user created (admin@company.com / admin123)');
    }

    // 2. Employees
    const empCount = await Employee.countDocuments();
    if (empCount === 0) {
      const seededEmployees = [
        { employeeId: 'EMP001', firstName: 'John', lastName: 'Doe', name: 'John Doe', email: 'john@company.com', mobile: '+1 555-0100', department: 'Engineering', branch: 'New York', designation: 'Senior Developer', salary: 95000, status: 'Active' },
        { employeeId: 'EMP002', firstName: 'Jane', lastName: 'Smith', name: 'Jane Smith', email: 'jane@company.com', mobile: '+1 555-0101', department: 'Sales', branch: 'London', designation: 'Account Executive', salary: 75000, status: 'Active' },
        { employeeId: 'EMP003', firstName: 'Michael', lastName: 'Johnson', name: 'Michael Johnson', email: 'michael@company.com', mobile: '+1 555-0102', department: 'HR', branch: 'New York', designation: 'HR Specialist', salary: 65000, status: 'On Leave' },
        { employeeId: 'EMP004', firstName: 'Emily', lastName: 'Davis', name: 'Emily Davis', email: 'emily@company.com', mobile: '+1 555-0103', department: 'Marketing', branch: 'Sydney', designation: 'Marketing Lead', salary: 70000, status: 'Inactive' },
        { employeeId: 'EMP005', firstName: 'David', lastName: 'Wilson', name: 'David Wilson', email: 'david@company.com', mobile: '+1 555-0104', department: 'Engineering', branch: 'London', designation: 'QA Lead', salary: 80000, status: 'Active' }
      ];
      await Employee.insertMany(seededEmployees);
      console.log('[Seed] Employees seeded');
    }

    // Ensure seeded employees also have User login accounts (password: emp123)
    const emps = await Employee.find();
    for (const emp of emps) {
      const existingUser = await User.findOne({ $or: [{ email: emp.email }, { employeeId: emp.employeeId }] });
      if (!existingUser) {
        await User.create({
          name: emp.name,
          email: emp.email,
          employeeId: emp.employeeId,
          password: 'emp123',
          role: 'Employee',
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name)}&background=2563EB&color=fff`
        });
      }
    }

    // 3. Attendance
    const attCount = await Attendance.countDocuments();
    if (attCount === 0) {
      const today = new Date().toISOString().split('T')[0];
      await Attendance.insertMany([
        { name: 'John Doe', department: 'Engineering', date: today, checkIn: '08:55 AM', checkOut: '06:10 PM', hours: '9h 15m', status: 'Present' },
        { name: 'Jane Smith', department: 'Sales', date: today, checkIn: '09:05 AM', checkOut: '05:45 PM', hours: '8h 40m', status: 'Present' },
        { name: 'Michael Johnson', department: 'HR', date: today, checkIn: '-', checkOut: '-', hours: '-', status: 'On Leave' },
        { name: 'Emily Davis', department: 'Marketing', date: today, checkIn: '09:30 AM', checkOut: '-', hours: '-', status: 'Late' },
        { name: 'David Wilson', department: 'Engineering', date: today, checkIn: '-', checkOut: '-', hours: '-', status: 'Absent' }
      ]);
      console.log('[Seed] Attendance logs seeded');
    }

    // 4. Leaves
    const leaveCount = await Leave.countDocuments();
    if (leaveCount === 0) {
      await Leave.insertMany([
        { leaveId: 'L001', employee: 'John Doe', leaveType: 'Sick Leave', startDate: '2026-06-15', endDate: '2026-06-16', days: 2, reason: 'Flu & fever', status: 'Pending' },
        { leaveId: 'L002', employee: 'Jane Smith', leaveType: 'Annual Leave', startDate: '2026-06-20', endDate: '2026-06-25', days: 5, reason: 'Family vacation', status: 'Approved' },
        { leaveId: 'L003', employee: 'Michael Johnson', leaveType: 'Casual Leave', startDate: '2026-06-12', endDate: '2026-06-12', days: 1, reason: 'Personal work', status: 'Rejected' },
        { leaveId: 'L004', employee: 'Emily Davis', leaveType: 'Sick Leave', startDate: '2026-06-18', endDate: '2026-06-18', days: 1, reason: 'Doctor checkup', status: 'Pending' }
      ]);
      console.log('[Seed] Leave requests seeded');
    }

    // 5. Leads
    const leadCount = await Lead.countDocuments();
    if (leadCount === 0) {
      await Lead.insertMany([
        { leadId: 'LD001', name: 'Acme Corp', contact: 'John Smith', mobile: '+1 555-0100', email: 'contact@acme.com', company: 'Acme Corp', source: 'Website', budget: 15000, assignedTo: 'Jane Doe', status: 'New' },
        { leadId: 'LD002', name: 'Globex Inc', contact: 'Mary Johnson', mobile: '+1 555-0101', email: 'mary@globex.com', company: 'Globex Inc', source: 'Referral', budget: 25000, assignedTo: 'Mike Ross', status: 'Contacted' },
        { leadId: 'LD003', name: 'Stark Ind', contact: 'Tony Stark', mobile: '+1 555-0102', email: 'tony@stark.com', company: 'Stark Ind', source: 'LinkedIn', budget: 50000, assignedTo: 'Jane Doe', status: 'Qualified' },
        { leadId: 'LD004', name: 'Wayne Ent', contact: 'Bruce Wayne', mobile: '+1 555-0103', email: 'bruce@wayne.com', company: 'Wayne Ent', source: 'Cold Call', budget: 80000, assignedTo: 'Sarah Connor', status: 'Won' },
        { leadId: 'LD005', name: 'Cyberdyne', contact: 'Miles Dyson', mobile: '+1 555-0104', email: 'miles@cyberdyne.com', company: 'Cyberdyne', source: 'Website', budget: 10000, assignedTo: 'John Connor', status: 'Lost' }
      ]);
      console.log('[Seed] Leads seeded');
    }

    // 6. Projects
    const prjCount = await Project.countDocuments();
    if (prjCount === 0) {
      await Project.insertMany([
        { 
          projectId: 'PRJ001', 
          name: 'Website Redesign', 
          client: 'Acme Corp', 
          startDate: '2026-06-01', 
          endDate: '2026-08-15', 
          status: 'In Progress', 
          progress: 45, 
          description: 'Redesign main portal using modern React standard with responsive mobile UI and fast CDN caching.',
          team: [
            { employeeId: 'EMP001', name: 'John Doe', designation: 'Senior Fullstack Dev', department: 'Engineering' },
            { employeeId: 'EMP002', name: 'Jane Smith', designation: 'UI/UX Specialist', department: 'Sales' }
          ]
        },
        { 
          projectId: 'PRJ002', 
          name: 'Mobile App MVP', 
          client: 'Globex Inc', 
          startDate: '2026-05-15', 
          endDate: '2026-07-30', 
          status: 'Testing', 
          progress: 80, 
          description: 'Native mobile application MVP build with biometric login and push notification sync.',
          team: [
            { employeeId: 'EMP003', name: 'Michael Johnson', designation: 'Mobile Engineer', department: 'HR' },
            { employeeId: 'EMP005', name: 'David Wilson', designation: 'QA Specialist', department: 'Engineering' }
          ]
        },
        { 
          projectId: 'PRJ003', 
          name: 'Cloud Migration', 
          client: 'Stark Ind', 
          startDate: '2026-07-01', 
          endDate: '2026-09-30', 
          status: 'Pending', 
          progress: 0, 
          description: 'AWS multi-region cloud infrastructure migration and containerization using Kubernetes.',
          team: [
            { employeeId: 'EMP005', name: 'David Wilson', designation: 'DevOps Architect', department: 'Engineering' }
          ]
        },
        { 
          projectId: 'PRJ004', 
          name: 'ERP Integration', 
          client: 'Wayne Ent', 
          startDate: '2026-01-10', 
          endDate: '2026-05-20', 
          status: 'Completed', 
          progress: 100, 
          description: 'SAP ERP connector setup with real-time bidirectional payroll and sales ledger synchronization.',
          team: [
            { employeeId: 'EMP001', name: 'John Doe', designation: 'Solutions Architect', department: 'Engineering' },
            { employeeId: 'EMP004', name: 'Emily Davis', designation: 'Product Manager', department: 'Marketing' }
          ]
        }
      ]);
      console.log('[Seed] Projects seeded');
    }

    // 7. Tasks
    const taskCount = await Task.countDocuments();
    if (taskCount === 0) {
      await Task.insertMany([
        { taskId: 'T1', title: 'Design Database Schema', desc: 'Create ERD for new ERM modules', status: 'pending', date: 'Jun 16', comments: 2, attach: 1 },
        { taskId: 'T2', title: 'API Endpoints Mock', desc: 'Mock APIs for frontend integration', status: 'pending', date: 'Jun 17', comments: 0, attach: 0 },
        { taskId: 'T3', title: 'Implement Dashboard Recharts', desc: 'Integrate charts on dashboard', status: 'in-progress', date: 'Jun 15', comments: 4, attach: 2 },
        { taskId: 'T4', title: 'Auth Module QA', desc: 'Test login and JWT flows', status: 'testing', date: 'Jun 14', comments: 1, attach: 0 },
        { taskId: 'T5', title: 'Project Setup', desc: 'Vite and Tailwind configuration', status: 'completed', date: 'Jun 12', comments: 0, attach: 0 }
      ]);
      console.log('[Seed] Tasks seeded');
    }

    // 8. Branches
    const branchCount = await Branch.countDocuments();
    if (branchCount === 0) {
      await Branch.insertMany([
        { branchId: 'BR-001', name: 'New York HQ', location: '123 Wall St, NY', manager: 'John Doe', employees: 85, status: 'Active' },
        { branchId: 'BR-002', name: 'London Office', location: '45 Oxford St, UK', manager: 'Jane Smith', employees: 42, status: 'Active' },
        { branchId: 'BR-003', name: 'Sydney Branch', location: '88 George St, AU', manager: 'Mike Ross', employees: 29, status: 'Active' }
      ]);
      console.log('[Seed] Branches seeded');
    }

    // 9. Departments
    const deptCount = await Department.countDocuments();
    if (deptCount === 0) {
      await Department.insertMany([
        { deptId: 'D01', name: 'Engineering', head: 'Alice Cooper', count: 45, budget: '$500K' },
        { deptId: 'D02', name: 'Sales', head: 'Bob Martin', count: 30, budget: '$250K' },
        { deptId: 'D03', name: 'Human Resources', head: 'Carol White', count: 12, budget: '$100K' },
        { deptId: 'D04', name: 'Marketing', head: 'Dave Clark', count: 25, budget: '$300K' }
      ]);
      console.log('[Seed] Departments seeded');
    }

    // 10. Payroll
    const payCount = await Payroll.countDocuments();
    if (payCount === 0) {
      await Payroll.insertMany([
        { payrollId: 'PAY-001', employee: 'John Doe', month: 'June 2026', salary: '$5,000', bonus: '$500', net: '$5,500', status: 'Paid' },
        { payrollId: 'PAY-002', employee: 'Jane Smith', month: 'June 2026', salary: '$6,000', bonus: '$1,000', net: '$7,000', status: 'Processing' },
        { payrollId: 'PAY-003', employee: 'Michael Johnson', month: 'June 2026', salary: '$4,500', bonus: '$0', net: '$4,500', status: 'Paid' },
        { payrollId: 'PAY-004', employee: 'Emily Davis', month: 'June 2026', salary: '$5,200', bonus: '$200', net: '$5,400', status: 'Failed' }
      ]);
      console.log('[Seed] Payroll records seeded');
    }

    // 11. Recordings
    const recCount = await Recording.countDocuments();
    if (recCount === 0) {
      await Recording.insertMany([
        { recordingId: 'REC-001', customer: 'Acme Corp', phone: '+1 555-0100', employee: 'Jane Doe', duration: '04:23', date: '2026-06-16 10:30 AM' },
        { recordingId: 'REC-002', customer: 'Globex Inc', phone: '+1 555-0101', employee: 'Mike Ross', duration: '12:45', date: '2026-06-15 02:15 PM' },
        { recordingId: 'REC-003', customer: 'Unknown', phone: '+1 555-0199', employee: 'Jane Doe', duration: '01:10', date: '2026-06-15 11:00 AM' },
        { recordingId: 'REC-004', customer: 'Wayne Ent', phone: '+1 555-0103', employee: 'Sarah Connor', duration: '08:50', date: '2026-06-14 09:45 AM' }
      ]);
      console.log('[Seed] Recordings seeded');
    }

    // 12. Settings
    const set = await Setting.findOne();
    if (!set) {
      await Setting.create({ companyName: 'ERM Solutions Inc.', supportEmail: 'support@erm.com', isDarkMode: false });
      console.log('[Seed] Settings seeded');
    }
  } catch (error) {
    console.error('[Seed Error]:', error.message);
  }
};
