import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle } from 'lucide-react';

const ResetPassword = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();
  
  const password = watch('password');

  const onSubmit = (data) => {
    console.log(data);
    setIsSuccess(true);
    setTimeout(() => {
      navigate('/login');
    }, 3000);
  };

  return (
    <div className="card p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white mb-2">Set New Password</h1>
        <p className="text-light-muted dark:text-dark-muted">Please enter your new password below.</p>
      </div>

      {!isSuccess ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="label">New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                className={`input-field pl-10 ${errors.password ? 'border-danger focus:ring-danger' : ''}`}
                placeholder="••••••••"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' }
                })}
              />
            </div>
            {errors.password && <span className="text-xs text-danger mt-1">{errors.password.message}</span>}
          </div>

          <div>
            <label className="label">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                className={`input-field pl-10 ${errors.confirmPassword ? 'border-danger focus:ring-danger' : ''}`}
                placeholder="••••••••"
                {...register('confirmPassword', { 
                  required: 'Please confirm your password',
                  validate: value => value === password || 'Passwords do not match'
                })}
              />
            </div>
            {errors.confirmPassword && <span className="text-xs text-danger mt-1">{errors.confirmPassword.message}</span>}
          </div>

          <button type="submit" className="btn-primary w-full">
            Reset Password
          </button>
        </form>
      ) : (
        <div className="text-center py-4">
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-success" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Password Reset Successfully</h3>
          <p className="text-light-muted dark:text-dark-muted text-sm">
            Redirecting to login page...
          </p>
        </div>
      )}
    </div>
  );
};

export default ResetPassword;
