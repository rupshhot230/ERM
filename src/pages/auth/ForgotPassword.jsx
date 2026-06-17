import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isSent, setIsSent] = useState(false);

  const onSubmit = (data) => {
    console.log(data);
    setIsSent(true);
  };

  return (
    <div className="card p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white mb-2">Reset Password</h1>
        <p className="text-light-muted dark:text-dark-muted">
          {isSent ? "Check your email for a reset link." : "Enter your email to receive a reset link."}
        </p>
      </div>

      {!isSent ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="label">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                className={`input-field pl-10 ${errors.email ? 'border-danger focus:ring-danger' : ''}`}
                placeholder="you@company.com"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                })}
              />
            </div>
            {errors.email && <span className="text-xs text-danger mt-1">{errors.email.message}</span>}
          </div>

          <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2">
            <Send size={18} />
            Send Reset Link
          </button>
        </form>
      ) : (
        <div className="bg-green-50 dark:bg-green-900/20 text-success p-4 rounded-md text-center mb-6 border border-green-200 dark:border-green-800">
          Reset link has been sent to your email address.
        </div>
      )}

      <div className="mt-6 text-center">
        <Link to="/login" className="text-sm text-secondary hover:text-secondary-dark flex items-center justify-center gap-1">
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
