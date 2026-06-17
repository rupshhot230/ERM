import React from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const AddEmployee = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log(data);
    // Dummy navigation on success
    navigate('/employees');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/employees" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Add New Employee</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Fill in the details to create a new employee profile.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="card p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4 text-primary dark:text-white border-b border-light-border dark:border-dark-border pb-2">Personal Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">First Name *</label>
              <input 
                type="text" 
                className={`input-field ${errors.firstName ? 'border-danger focus:ring-danger' : ''}`}
                {...register('firstName', { required: 'First Name is required' })} 
              />
              {errors.firstName && <span className="text-xs text-danger mt-1">{errors.firstName.message}</span>}
            </div>
            
            <div>
              <label className="label">Last Name *</label>
              <input 
                type="text" 
                className={`input-field ${errors.lastName ? 'border-danger focus:ring-danger' : ''}`}
                {...register('lastName', { required: 'Last Name is required' })} 
              />
              {errors.lastName && <span className="text-xs text-danger mt-1">{errors.lastName.message}</span>}
            </div>

            <div>
              <label className="label">Email Address *</label>
              <input 
                type="email" 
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
                className={`input-field ${errors.mobile ? 'border-danger focus:ring-danger' : ''}`}
                {...register('mobile', { required: 'Mobile number is required' })} 
              />
              {errors.mobile && <span className="text-xs text-danger mt-1">{errors.mobile.message}</span>}
            </div>
          </div>
        </div>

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
                className={`input-field ${errors.designation ? 'border-danger focus:ring-danger' : ''}`}
                {...register('designation', { required: 'Designation is required' })} 
              />
              {errors.designation && <span className="text-xs text-danger mt-1">{errors.designation.message}</span>}
            </div>

            <div>
              <label className="label">Salary (Monthly) *</label>
              <input 
                type="number" 
                className={`input-field ${errors.salary ? 'border-danger focus:ring-danger' : ''}`}
                {...register('salary', { required: 'Salary is required' })} 
              />
              {errors.salary && <span className="text-xs text-danger mt-1">{errors.salary.message}</span>}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Link to="/employees" className="btn-secondary flex items-center gap-2">
            <X size={18} /> Cancel
          </Link>
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Save size={18} /> Save Employee
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEmployee;
