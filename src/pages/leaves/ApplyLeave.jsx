import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, X, AlertCircle, ShieldAlert, CheckCircle2, UserCheck, Calendar } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/api';

const ApplyLeave = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Check logged-in user
  const currentUser = JSON.parse(localStorage.getItem('erm-user') || '{}');
  const isEmployee = currentUser?.role === 'Employee';

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const payload = {
        ...data,
        employee: currentUser?.name || 'Employee',
        employeeId: currentUser?.employeeId || ''
      };

      const res = await api.post('/leaves', payload);
      if (res.data.success) {
        setSuccessMessage('Leave application submitted successfully! Redirecting...');
        setTimeout(() => {
          navigate('/leaves');
        }, 1200);
      } else {
        setErrorMessage(res.data.message || 'Failed to submit leave request');
      }
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Error submitting leave request');
    } finally {
      setLoading(false);
    }
  };

  // If the user is an Admin/SuperAdmin/HR (not an employee), restrict applying
  if (!isEmployee) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <div className="card p-8 text-center border-amber-200 dark:border-amber-800 bg-gradient-to-b from-amber-50/50 to-white dark:from-amber-950/20 dark:to-dark-surface shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
            <ShieldAlert size={28} />
          </div>

          <h1 className="text-xl font-bold font-poppins text-primary dark:text-white">
            Employee Feature Only
          </h1>
          <p className="text-sm text-light-muted dark:text-dark-muted mt-2 max-w-md mx-auto">
            Leave applications can only be submitted by employees. As an administrator ({currentUser?.role || 'Admin'}), you review, approve, or reject employee leave applications in <strong>Leave Management</strong>.
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <Link to="/leaves" className="btn-primary flex items-center gap-2">
              <ArrowLeft size={16} /> Back to Leave Management
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/leaves" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Apply Leave</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Submit your leave request for management approval.</p>
        </div>
      </div>

      {/* Employee Identity Card */}
      <div className="card p-4 mb-6 bg-blue-50/70 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-secondary text-white font-bold flex items-center justify-center text-sm shrink-0">
            {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'E'}
          </div>
          <div>
            <p className="font-semibold text-sm text-primary dark:text-white flex items-center gap-2">
              {currentUser.name}
              {currentUser.employeeId && (
                <span className="text-[11px] font-mono bg-white dark:bg-dark-surface px-1.5 py-0.5 rounded border border-light-border dark:border-dark-border text-secondary font-bold">
                  {currentUser.employeeId}
                </span>
              )}
            </p>
            <p className="text-xs text-light-muted dark:text-dark-muted mt-0.5">
              {currentUser.email} • Role: <span className="font-medium text-secondary">Employee</span>
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-success bg-green-100 dark:bg-green-900/30 px-2.5 py-1 rounded-full font-medium">
          <UserCheck size={14} /> Verified Employee
        </div>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2 text-danger text-xs">
          <AlertCircle size={16} className="shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-2 text-success text-xs">
          <CheckCircle2 size={16} className="shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="card p-6 mb-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="label">Leave Type *</label>
              <select 
                className={`input-field ${errors.leaveType ? 'border-danger focus:ring-danger' : ''}`}
                {...register('leaveType', { required: 'Leave Type is required' })}
              >
                <option value="">Select Leave Type</option>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Annual Leave">Annual Leave</option>
                <option value="Maternity Leave">Maternity Leave</option>
                <option value="Paternity Leave">Paternity Leave</option>
                <option value="Unpaid Leave">Unpaid Leave</option>
              </select>
              {errors.leaveType && <span className="text-xs text-danger mt-1">{errors.leaveType.message}</span>}
            </div>

            <div>
              <label className="label">Start Date *</label>
              <input 
                type="date" 
                className={`input-field ${errors.startDate ? 'border-danger focus:ring-danger' : ''}`}
                {...register('startDate', { required: 'Start Date is required' })} 
              />
              {errors.startDate && <span className="text-xs text-danger mt-1">{errors.startDate.message}</span>}
            </div>
            
            <div>
              <label className="label">End Date *</label>
              <input 
                type="date" 
                className={`input-field ${errors.endDate ? 'border-danger focus:ring-danger' : ''}`}
                {...register('endDate', { required: 'End Date is required' })} 
              />
              {errors.endDate && <span className="text-xs text-danger mt-1">{errors.endDate.message}</span>}
            </div>

            <div className="md:col-span-2">
              <label className="label">Reason for Leave *</label>
              <textarea 
                rows="4"
                className={`input-field ${errors.reason ? 'border-danger focus:ring-danger' : ''}`}
                placeholder="Please describe the reason for your leave request..."
                {...register('reason', { required: 'Reason is required' })} 
              ></textarea>
              {errors.reason && <span className="text-xs text-danger mt-1">{errors.reason.message}</span>}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Link to="/leaves" className="btn-secondary flex items-center gap-2">
            <X size={18} /> Cancel
          </Link>
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
          >
            <Save size={18} /> {loading ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplyLeave;
