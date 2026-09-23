import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, LogIn } from 'lucide-react';
import api from '../../api/api';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const [authError, setAuthError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const onSubmit = async (data) => {
    setAuthError('');
    setLoading(true);
    try {
      const response = await api.post('/auth/login', {
        identifier: data.identifier,
        password: data.password
      });
      if (response.data.success && response.data.data.token) {
        localStorage.setItem('erm-token', response.data.data.token);
        localStorage.setItem('erm-user', JSON.stringify(response.data.data));
        navigate('/dashboard');
      } else {
        setAuthError(response.data.message || 'Login failed');
      }
    } catch (err) {
      setAuthError(err.response?.data?.message || 'Invalid Email/Employee ID or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold font-poppins text-primary dark:text-white mb-2">Welcome Back</h1>
        <p className="text-light-muted dark:text-dark-muted">Sign in with your Email or Employee ID</p>
      </div>

      {authError && (
        <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 text-danger rounded-md text-sm text-center">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="label">Email Address or Employee ID</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className={`input-field pl-10 ${errors.identifier ? 'border-danger focus:ring-danger' : ''}`}
              placeholder="e.g. admin@company.com or EMP001"
              {...register('identifier', { 
                required: 'Email or Employee ID is required'
              })}
            />
          </div>
          {errors.identifier && <span className="text-xs text-danger mt-1">{errors.identifier.message}</span>}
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
