import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, X, AlertCircle, CheckCircle2, Key, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/api';

const AddEmployee = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const onSubmit = async (data) => {
    setSubmitting(true);
    setFormError('');
    setSuccessMsg('');
    try {
      const res = await api.post('/employees', data);
      if (res.data.success) {
        setSuccessMsg(res.data.message || 'Employee created successfully!');
        setTimeout(() => {
          navigate('/employees');
        }, 1200);
      } else {
        setFormError(res.data.message || 'Failed to add employee');
      }
    } catch (err) {
      setFormError(err.response?.data?.message || 'Error creating employee');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-10">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/employees" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Add New Employee</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Fill in the details to create a new employee profile and login account.</p>
        </div>
      </div>

      {formError && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3 text-danger text-sm">
          <AlertCircle size={20} className="shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      {successMsg && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3 text-success text-sm">
          <CheckCircle2 size={20} className="shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Personal Details */}
        <div className="card p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4 text-primary dark:text-white border-b border-light-border dark:border-dark-border pb-2">Personal Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">First Name *</label>
              <input 
                type="text" 
                placeholder="e.g. John"
                className={`input-field ${errors.firstName ? 'border-danger focus:ring-danger' : ''}`}
                {...register('firstName', { required: 'First Name is required' })} 
              />
              {errors.firstName && <span className="text-xs text-danger mt-1">{errors.firstName.message}</span>}
            </div>
            
            <div>
              <label className="label">Last Name *</label>
              <input 
                type="text" 
                placeholder="e.g. Doe"
                className={`input-field ${errors.lastName ? 'border-danger focus:ring-danger' : ''}`}
                {...register('lastName', { required: 'Last Name is required' })} 
              />
              {errors.lastName && <span className="text-xs text-danger mt-1">{errors.lastName.message}</span>}
            </div>

            <div>
              <label className="label">Email Address *</label>
              <input 
                type="email" 
                placeholder="john.doe@company.com"
                className={`input-field ${errors.email ? 'border-danger focus:ring-danger' : ''}`}
                {...register('email', { 
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                })} 
              />
              {errors.email && <span className="text-xs text-danger mt-1">{errors.email.message}</span>}
            </div>

            <div>
              <label className="label">Mobile Number *</label>
              <input 
                type="tel" 
                placeholder="+1 555-0199"
                className={`input-field ${errors.mobile ? 'border-danger focus:ring-danger' : ''}`}
                {...register('mobile', { required: 'Mobile number is required' })} 
              />
              {errors.mobile && <span className="text-xs text-danger mt-1">{errors.mobile.message}</span>}
            </div>
          </div>
        </div>

        {/* Employment Details */}
        <div className="card p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4 text-primary dark:text-white border-b border-light-border dark:border-dark-border pb-2">Employment Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">Department *</label>
              <select 
                className={`input-field ${errors.department ? 'border-danger focus:ring-danger' : ''}`}
                {...register('department', { required: 'Department is required' })}
              >
                <option value="">Select Department</option>
                <option value="Engineering">Engineering</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="Marketing">Marketing</option>
              </select>
              {errors.department && <span className="text-xs text-danger mt-1">{errors.department.message}</span>}
            </div>
            
            <div>
              <label className="label">Branch *</label>
              <select 
                className={`input-field ${errors.branch ? 'border-danger focus:ring-danger' : ''}`}
                {...register('branch', { required: 'Branch is required' })}
              >
                <option value="">Select Branch</option>
                <option value="New York">New York</option>
                <option value="London">London</option>
                <option value="Sydney">Sydney</option>
              </select>
              {errors.branch && <span className="text-xs text-danger mt-1">{errors.branch.message}</span>}
            </div>

            <div>
              <label className="label">Designation *</label>
              <input 
                type="text" 
                placeholder="e.g. Senior Developer"
                className={`input-field ${errors.designation ? 'border-danger focus:ring-danger' : ''}`}
                {...register('designation', { required: 'Designation is required' })} 
              />
              {errors.designation && <span className="text-xs text-danger mt-1">{errors.designation.message}</span>}
            </div>

            <div>
              <label className="label">Salary (Monthly) *</label>
              <input 
                type="number" 
                placeholder="e.g. 75000"
                className={`input-field ${errors.salary ? 'border-danger focus:ring-danger' : ''}`}
                {...register('salary', { required: 'Salary is required' })} 
              />
              {errors.salary && <span className="text-xs text-danger mt-1">{errors.salary.message}</span>}
            </div>
          </div>
        </div>

        {/* Login & Portal Credentials */}
        <div className="card p-6 mb-6">
          <div className="flex items-center gap-2 border-b border-light-border dark:border-dark-border pb-2 mb-4">
            <Key size={18} className="text-secondary" />
            <h2 className="text-lg font-semibold text-primary dark:text-white">Portal Login Credentials</h2>
          </div>
          <p className="text-xs text-light-muted dark:text-dark-muted mb-4">
            The employee can use either their assigned <strong>Employee ID</strong> or <strong>Email</strong> along with this password to sign into the system.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">Employee ID (Optional)</label>
              <input 
                type="text" 
                placeholder="Leave blank to auto-generate (e.g. EMP006)"
                className="input-field uppercase"
                {...register('employeeId')} 
              />
              <span className="text-xs text-light-muted dark:text-dark-muted mt-1 block">
                Custom identifier or auto-generated sequentially.
              </span>
            </div>

            <div>
              <label className="label">Login Password (Optional)</label>
              <input 
                type="password" 
                placeholder="Initial password (default: emp123)"
                className="input-field"
                {...register('password')} 
              />
              <span className="text-xs text-light-muted dark:text-dark-muted mt-1 block">
                Default password is <code className="bg-gray-100 dark:bg-dark-bg px-1 py-0.5 rounded text-secondary font-mono">emp123</code> if left empty.
              </span>
            </div>

            <div>
              <label className="label">System Role</label>
              <select 
                className="input-field"
                defaultValue="Employee"
                {...register('role')}
              >
                <option value="Employee">Employee (Dashboard Access)</option>
                <option value="Admin">Admin (Management Access)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Link to="/employees" className="btn-secondary flex items-center gap-2">
            <X size={18} /> Cancel
          </Link>
          <button 
            type="submit" 
            disabled={submitting}
            className="btn-primary flex items-center gap-2"
          >
            <Save size={18} /> {submitting ? 'Saving...' : 'Save Employee'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEmployee;
