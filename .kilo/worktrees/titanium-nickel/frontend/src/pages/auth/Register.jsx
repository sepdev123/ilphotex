import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { validationRules, canSubmit } from '../../utils/validation';
import PasswordStrength from '../../components/ui/PasswordStrength';
import api from '../../utils/api';

export default function Register() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    // Rate limiting check
    if (!canSubmit('register-form')) {
      return;
    }
    try {
      setServerError('');
      await api.post('/auth/register', {
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password,
      });
      navigate('/login', {
        state: {
          registrationSuccess: 'Mukiriya mwiza, urakoze kwiyandikisha kuri ILPHOTEX LTD. Wishimire serivisi zacu zose. Wemerewe guhabwa serivisi zose. Komeza winjire kuri konti yawe.',
        },
      });
    } catch (error) {
      setServerError(error.response?.data?.message || 'Unable to create your account. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex">
      <div className="hidden lg:flex lg:w-1/2 bg-[#12004A] items-center justify-center p-12">
        <div className="max-w-md text-center">
          <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="h-20 w-20 rounded-2xl object-contain mx-auto mb-6" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
          <div className="w-16 h-16 rounded-2xl bg-[#0879C9] grid place-items-center mx-auto mb-6 hidden">
            <span className="text-white font-bold text-2xl">IL</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Create Account</h1>
          <p className="text-slate-300 leading-relaxed">
            Join ILPHOTEX to manage your service requests and track your quotations.
          </p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="h-10 w-10 rounded-xl object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
            <div className="w-10 h-10 rounded-xl bg-[#12004A] grid place-items-center hidden">
              <span className="text-white font-bold">IL</span>
            </div>
            <span className="text-[#12004A] font-bold text-xl">ILPHOTEX LTD</span>
          </div>
          <h2 className="text-2xl font-bold text-[#172033] mb-2">Create your account</h2>
          <p className="text-[#64748B] mb-8">Fill in your details to access all ILPHOTEX services.</p>
          {serverError && <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-[#DC2626]">{serverError}</p>}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Full Name</label>
              <input {...register('name', validationRules.name)} type="text" autoComplete="name" aria-invalid={errors.name ? 'true' : 'false'} className="w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-[#172033] shadow-sm focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="Your full name" />
              {errors.name && <p className="mt-1 text-sm text-[#DC2626]">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Email</label>
              <input {...register('email', validationRules.email)} type="email" autoComplete="email" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="your@email.com" />
              {errors.email && <p className="mt-1 text-sm text-[#DC2626]">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Phone</label>
              <input {...register('phone', validationRules.phone)} type="tel" autoComplete="tel" aria-invalid={errors.phone ? 'true' : 'false'} className="w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-[#172033] shadow-sm focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="0788123456" />
              {errors.phone && <p className="mt-1 text-sm text-[#DC2626]">{errors.phone.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Password</label>
              <input {...register('password', validationRules.password)} type="password" autoComplete="new-password" aria-invalid={errors.password ? 'true' : 'false'} className="w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-[#172033] shadow-sm focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="Min 8 chars, upper + lower + number" />
              {errors.password && <p className="mt-1 text-sm text-[#DC2626]">{errors.password.message}</p>}
              <PasswordStrength password={password} />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Confirm Password</label>
              <input {...register('confirmPassword', validationRules.confirmPassword(() => password))} type="password" autoComplete="new-password" aria-invalid={errors.confirmPassword ? 'true' : 'false'} className="w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-[#172033] shadow-sm focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="Repeat your password" />
              {errors.confirmPassword && <p className="mt-1 text-sm text-[#DC2626]">{errors.confirmPassword.message}</p>}
            </div>
            <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#173A9B] py-3.5 text-white font-semibold hover:bg-[#173A9B]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          <p className="mt-6 text-center text-[#64748B] text-sm">
            Already have an account? <Link to="/login" className="text-[#0879C9] font-medium hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
