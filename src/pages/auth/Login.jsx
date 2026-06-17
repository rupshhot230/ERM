import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log(data);
    // Dummy login action:
    localStorage.setItem('erm-token', 'dummy-token');
    navigate('/dashboard');
  };

  return (
    <div className="card p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white mb-2">Welcome Back</h1>
        <p className="text-light-muted dark:text-dark-muted">Sign in to your ERM account</p>
      </div>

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

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="label mb-0">Password</label>
            <Link to="/forgot-password" className="text-sm text-secondary hover:text-secondary-dark dark:text-secondary-light">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="password"
              className={`input-field pl-10 ${errors.password ? 'border-danger focus:ring-danger' : ''}`}
              placeholder="••••••••"
              {...register('password', { required: 'Password is required' })}
            />
          </div>
          {errors.password && <span className="text-xs text-danger mt-1">{errors.password.message}</span>}
        </div>

        <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2">
          <LogIn size={18} />
          Sign In
        </button>
      </form>
    </div>
  );
};

export default Login;
