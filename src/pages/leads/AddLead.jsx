import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/api';

const AddLead = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await api.post('/leads', data);
      if (res.data.success) {
        navigate('/leads/list');
      }
    } catch (err) {
      console.error('Error adding lead:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/leads/list" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-border transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white">Add New Lead</h1>
          <p className="text-light-muted dark:text-dark-muted text-sm mt-1">Capture details for a new lead.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="card p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label">Lead/Contact Name *</label>
              <input 
                type="text" 
                className={`input-field ${errors.name ? 'border-danger focus:ring-danger' : ''}`}
                {...register('name', { required: 'Name is required' })} 
              />
              {errors.name && <span className="text-xs text-danger mt-1">{errors.name.message}</span>}
            </div>

            <div>
              <label className="label">Company Name</label>
              <input 
                type="text" 
                className="input-field"
                {...register('company')} 
              />
            </div>

            <div>
              <label className="label">Mobile Number *</label>
              <input 
                type="tel" 
                className={`input-field ${errors.mobile ? 'border-danger focus:ring-danger' : ''}`}
                {...register('mobile', { required: 'Mobile is required' })} 
              />
              {errors.mobile && <span className="text-xs text-danger mt-1">{errors.mobile.message}</span>}
            </div>

            <div>
              <label className="label">Email Address</label>
              <input 
                type="email" 
                className={`input-field ${errors.email ? 'border-danger focus:ring-danger' : ''}`}
                {...register('email', { 
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                })} 
              />
              {errors.email && <span className="text-xs text-danger mt-1">{errors.email.message}</span>}
            </div>

            <div>
              <label className="label">Lead Source</label>
              <select className="input-field" {...register('source')}>
                <option value="Website">Website</option>
                <option value="Referral">Referral</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Cold Call">Cold Call</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="label">Estimated Budget</label>
              <input 
                type="number" 
                className="input-field"
                {...register('budget')} 
                placeholder="$"
              />
            </div>

            <div className="md:col-span-2">
              <label className="label">Status</label>
              <select className="input-field" {...register('status')}>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Link to="/leads/list" className="btn-secondary flex items-center gap-2">
            <X size={18} /> Cancel
          </Link>
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Save size={18} /> Save Lead
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddLead;
