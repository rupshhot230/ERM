import React from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ApplyLeave = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log(data);
    navigate('/leaves');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/leaves" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Apply Leave</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Submit a new leave request.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="card p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="label">Leave Type *</label>
              <select 
                className={`input-field ${errors.leaveType ? 'border-danger focus:ring-danger' : ''}`}
                {...register('leaveType', { required: 'Leave Type is required' })}
              >
                <option value="">Select Leave Type</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Annual Leave">Annual Leave</option>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Maternity Leave">Maternity Leave</option>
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
              <label className="label">Reason *</label>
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
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Save size={18} /> Submit Request
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplyLeave;
