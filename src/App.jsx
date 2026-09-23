import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

// Auth Pages
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// Main Pages
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/employees/EmployeeList';
import AddEmployee from './pages/employees/AddEmployee';
import EmployeeProfile from './pages/employees/EmployeeProfile';
import AttendanceDashboard from './pages/attendance/AttendanceDashboard';
import LeaveList from './pages/leaves/LeaveList';
import ApplyLeave from './pages/leaves/ApplyLeave';
import LeadDashboard from './pages/leads/LeadDashboard';
import LeadList from './pages/leads/LeadList';
import AddLead from './pages/leads/AddLead';
import ProjectList from './pages/projects/ProjectList';
import KanbanBoard from './pages/tasks/KanbanBoard';
import WhatsApp from './pages/whatsapp/WhatsApp';
import CallDashboard from './pages/calls/CallDashboard';
import Recordings from './pages/calls/Recordings';
import PayrollList from './pages/payroll/PayrollList';
import Reports from './pages/reports/Reports';
import Branches from './pages/company/Branches';
import Departments from './pages/company/Departments';
import Settings from './pages/Settings';

// Protected Route Wrapper (Dummy implementation)
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('erm-token');
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Public Route Wrapper (Redirect to dashboard if already logged in)
const PublicRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('erm-token');
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

function App() {
  return (
    <Routes>
      {/* Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        <Route path="/forgot-password" element={
          <PublicRoute>
            <ForgotPassword />
          </PublicRoute>
        } />
        <Route path="/reset-password" element={
          <PublicRoute>
            <ResetPassword />
          </PublicRoute>
        } />
      </Route>

      {/* Main App Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        
        {/* Employee Routes */}
        <Route path="employees" element={<EmployeeList />} />
        <Route path="employees/add" element={<AddEmployee />} />
        <Route path="employees/:id" element={<EmployeeProfile />} />

        {/* Attendance & Leaves */}
        <Route path="attendance" element={<AttendanceDashboard />} />
        <Route path="leaves" element={<LeaveList />} />
        <Route path="leaves/apply" element={<ApplyLeave />} />

        {/* Leads, Projects & Tasks */}
        <Route path="leads" element={<LeadDashboard />} />
        <Route path="leads/list" element={<LeadList />} />
        <Route path="leads/add" element={<AddLead />} />
        <Route path="projects" element={<ProjectList />} />
        <Route path="tasks" element={<KanbanBoard />} />

        {/* Phase 6 Modules */}
        <Route path="whatsapp" element={<WhatsApp />} />
        <Route path="calls" element={<CallDashboard />} />
        <Route path="recordings" element={<Recordings />} />
        <Route path="calls/recordings" element={<Recordings />} />
        <Route path="payroll" element={<PayrollList />} />
        <Route path="reports" element={<Reports />} />

        {/* Company & Settings */}
        <Route path="branches" element={<Branches />} />
        <Route path="departments" element={<Departments />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
