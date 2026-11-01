import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { validationRules, canSubmit } from '../../utils/validation';
import api from '../../utils/api';

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState(location.state?.registrationSuccess || '');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    // Rate limiting check
    if (!canSubmit('login-form')) {
      return;
    }
    try {
      setServerError('');
      setSuccessMessage('');
      const response = await api.post('/auth/login', data);
      login(response.data.user, response.data.token);
      navigate(response.data.user.role === 'admin' ? '/admin' : '/portal');
    } catch (error) {
      setServerError(error.response?.data?.message || 'Unable to sign in. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex">
      {/* Brand Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#12004A] items-center justify-center p-12">
        <div className="max-w-md text-center">
          <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="h-20 w-20 rounded-2xl object-contain mx-auto mb-6" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
          <div className="w-16 h-16 rounded-2xl bg-[#0879C9] grid place-items-center mx-auto mb-6 hidden">
            <span className="text-white font-bold text-2xl">IL</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Welcome Back</h1>
          <p className="text-slate-300 leading-relaxed">
            Sign in to access the ILPHOTEX management dashboard and manage your services, quotations, and customers.
          </p>
        </div>
      </div>

      {/* Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="h-10 w-10 rounded-xl object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
            <div className="w-10 h-10 rounded-xl bg-[#12004A] grid place-items-center hidden">
              <span className="text-white font-bold">IL</span>
            </div>
            <span className="text-[#12004A] font-bold text-xl">ILPHOTEX LTD</span>
          </div>

          <h2 className="text-2xl font-bold text-[#172033] mb-2">Sign In</h2>
          <p className="text-[#64748B] mb-8">Enter your credentials to access your account.</p>
          {successMessage && (
            <div role="status" className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-800">
              {successMessage}
            </div>
          )}
          {serverError && <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-[#DC2626]">{serverError}</p>}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Email</label>
              <input {...register('email', validationRules.email)} type="email" autoComplete="email" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="admin@ilphotex.rw" />
              {errors.email && <p className="mt-1 text-sm text-[#DC2626]">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Password</label>
              <input {...register('password', validationRules.password)} type="password" autoComplete="current-password" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="Enter your password" />
              {errors.password && <p className="mt-1 text-sm text-[#DC2626]">{errors.password.message}</p>}
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-[#64748B]">
                <input type="checkbox" className="rounded border-[#E2E8F0] text-[#0879C9] focus:ring-[#0879C9]" />
                Remember me
              </label>
              <a href="#" className="text-sm text-[#0879C9] hover:underline">Forgot password?</a>
            </div>
            <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#173A9B] py-3.5 text-white font-semibold hover:bg-[#173A9B]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-[#64748B] text-sm">
            Don&apos;t have an account? <Link to="/register" className="text-[#0879C9] font-medium hover:underline">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
