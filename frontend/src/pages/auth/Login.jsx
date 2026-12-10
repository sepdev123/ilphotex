import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HiCheck, HiEnvelope, HiEye, HiEyeSlash, HiKey, HiLockClosed, HiPhone, HiQuestionMarkCircle, HiUser, HiXMark } from 'react-icons/hi2';
import { useAuth } from '../../context/AuthContext';
import { validationRules, canSubmit } from '../../utils/validation';
import api from '../../utils/api';
import AuthHeader from '../../components/layout/AuthHeader';
import { getStaffRoleHome, isStaffRole } from '../../config/staffRoles';

export default function Login() {
    const { login } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [serverError, setServerError] = useState('');
    const [successMessage, setSuccessMessage] = useState(location.state?.registrationSuccess || '');
    const [showPassword, setShowPassword] = useState(false);
    const [otpStep, setOtpStep] = useState(false);
    const [challengeId, setChallengeId] = useState(null);
    const [otp, setOtp] = useState('');
    const [helpOpen, setHelpOpen] = useState(false);
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

    const onSubmit = async (data) => {
        if (!canSubmit('login-form')) return;
        try {
            setServerError('');
            setSuccessMessage('');
            const response = await api.post('/auth/login', data);
            setChallengeId(response.data.challengeId);
            setSuccessMessage(response.data.message || 'A verification code was sent to your email.');
            setOtpStep(true);
        } catch (error) {
            setServerError(error.response?.data?.message || 'Unable to sign in. Please try again.');
            setOtpStep(false);
            setChallengeId(null);
        }
    };

    const verifyLoginOtp = async (event) => {
        event.preventDefault();
        try {
            setServerError('');
            const response = await api.post('/auth/login/verify-otp', { challengeId, code: otp });
            login(response.data.user, response.data.token);
            const redirectPath = isStaffRole(response.data.user.role)
                ? getStaffRoleHome(response.data.user.role)
                : '/portal';
            navigate(location.state?.returnTo || redirectPath);
        } catch (error) {
            setServerError(error.response?.data?.message || 'Invalid or expired verification code.');
        }
    };

    return (
        <div className="min-h-screen bg-[#F1F5FB] text-[#102341]">
            <AuthHeader active="login" />
            <section className="relative overflow-hidden bg-[linear-gradient(120deg,#15252B,#0D2F65_58%,#0D47A1)] px-6 pb-36 pt-12 text-center text-white">
                <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]" />
                <div className="relative z-10 mx-auto max-w-3xl">
                    <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="mx-auto mb-6 h-20 w-auto max-w-[230px] object-contain" />
                    <h1 className="text-4xl font-extrabold md:text-5xl">Welcome Back</h1>
                    <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100 md:text-lg">Access your ILPHOTEX services, quotations, and account information in one place.</p>
                </div>
            </section>
            <main className="relative z-20 mx-auto -mt-24 max-w-4xl px-5 pb-12">
                <div className="overflow-hidden rounded-3xl border border-[#D8E3F0] bg-white shadow-[0_24px_70px_rgba(16,35,65,.18)]">
                    <div className="flex flex-wrap gap-3 border-t-4 border-[#00A1DE] p-5 md:px-10 md:pt-7">
                        <Link to="/login" className="inline-flex items-center gap-2 rounded-xl bg-[#155CBD] px-5 py-3 font-bold text-white shadow-lg shadow-blue-200"><HiLockClosed size={19} /> Sign In</Link>
                        <Link to="/register" state={{ returnTo: location.state?.returnTo }} className="inline-flex items-center gap-2 rounded-xl border-2 border-[#D4E0EE] px-5 py-3 font-bold text-[#8EA5C5] transition hover:border-[#155CBD] hover:text-[#155CBD]"><HiUser size={19} /> Register</Link>
                        <Link to="/forgot-password" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#D4E0EE] px-5 py-3 font-bold text-[#8EA5C5] transition hover:border-[#155CBD] hover:text-[#155CBD]"><HiKey size={19} /> Reset Password</Link>
                    </div>
                    <div className="px-5 pb-8 md:px-10 md:pb-12">
                        <h2 className="text-3xl font-extrabold">{otpStep ? 'Verify Your Login' : 'Customer Sign In'}</h2>
                        <p className="mt-3 max-w-2xl text-base leading-7 text-[#8EA5C5]">{otpStep ? 'A 6-digit verification code was sent to your email. Enter it below to continue.' : 'Enter your registered email and password to continue with your ILPHOTEX account.'}</p>
                        {successMessage && <div role="status" className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">{successMessage}</div>}
                        {serverError && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{serverError}</div>}
                        {otpStep ? <form onSubmit={verifyLoginOtp} className="mt-8 space-y-6"><div><label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiKey className="text-[#155CBD]" size={18} /> Email OTP</label><input value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" placeholder="Enter 6-digit code" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-4 text-center text-2xl font-extrabold tracking-[.5em] outline-none focus:border-[#155CBD]" /></div><button type="submit" disabled={otp.length !== 6} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#155CBD] py-4 text-lg font-extrabold text-white shadow-lg shadow-blue-200 disabled:cursor-not-allowed disabled:opacity-50"><HiLockClosed size={20} /> Verify and Sign In</button><button type="button" onClick={() => { setOtpStep(false); setOtp(''); setServerError(''); }} className="w-full text-sm font-bold text-[#155CBD] hover:underline">Back to login</button></form> : <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiUser className="text-[#155CBD]" size={18} /> Email Address</label>
                                <div className="relative"><HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6E91C3]" size={20} /><input {...register('email', validationRules.email)} type="email" autoComplete="email" placeholder="admin@ilphotex.rw" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] py-3.5 pl-12 pr-4 text-[#102341] outline-none transition focus:border-[#155CBD] focus:ring-2 focus:ring-blue-100" /></div>
                                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                            </div>
                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiLockClosed className="text-[#155CBD]" size={18} /> Enter Your Password</label>
                                <div className="relative"><HiKey className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6E91C3]" size={20} /><input {...register('password', validationRules.password)} type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] py-3.5 pl-12 pr-12 text-[#102341] outline-none transition focus:border-[#155CBD] focus:ring-2 focus:ring-blue-100" /><button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6E91C3]" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <HiEyeSlash size={20} /> : <HiEye size={20} />}</button></div>
                                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
                            </div>
                            <div className="flex items-center justify-between gap-4 text-sm"><label className="flex items-center gap-2 text-[#8EA5C5]"><input type="checkbox" className="h-4 w-4 accent-[#155CBD]" /> Remember me</label><Link to="/forgot-password" className="font-bold text-[#155CBD] hover:underline">Forgot Password?</Link></div>
                            <button type="submit" disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#155CBD] py-4 text-lg font-extrabold text-white shadow-lg shadow-blue-200 transition hover:bg-[#0D47A1] disabled:cursor-not-allowed disabled:opacity-50"><HiLockClosed size={20} /> {isSubmitting ? 'Signing In...' : 'Sign In'}</button>
                        </form>}
                        <div className="mt-7 flex items-center justify-between gap-4 text-sm">
                            <Link to="/forgot-password" className="inline-flex items-center gap-2 font-bold text-[#155CBD] hover:underline"><HiKey size={17} /> Forgot Password?</Link>
                            <button type="button" onClick={() => setHelpOpen(true)} className="inline-flex items-center gap-2 font-bold text-[#155CBD] hover:underline"><HiQuestionMarkCircle size={18} /> Need Help?</button>
                        </div>
                    </div>
                </div>
            </main>
            {helpOpen && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-[#102341]/65 px-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="help-title">
                    <div className="relative w-full max-w-lg rounded-3xl border-t-4 border-[#00A1DE] bg-white p-8 shadow-2xl md:p-10">
                        <button type="button" onClick={() => setHelpOpen(false)} className="absolute right-5 top-5 rounded-full p-2 text-[#8EA5C5] hover:bg-[#F1F5FB] hover:text-[#155CBD]" aria-label="Close help"><HiXMark size={22} /></button>
                        <div className="mb-7 grid h-16 w-16 place-items-center rounded-2xl bg-[#FFF5D8] text-[#E6A400]"><HiQuestionMarkCircle size={34} /></div>
                        <h2 id="help-title" className="text-3xl font-extrabold text-[#102341]">Help &amp; Support</h2>
                        <p className="mt-3 text-lg leading-8 text-[#8EA5C5]">Need help accessing your ILPHOTEX account? Reach out through any of the channels below.</p>
                        <a href="tel:3420" className="mt-7 flex items-center gap-3 rounded-xl border-2 border-[#FAD978] bg-[#FFF9E9] px-5 py-4 text-lg font-extrabold text-[#D99500]"><HiPhone size={22} /> 3420</a>
                        <a href="mailto:info@ilphotex.rw" className="mt-3 flex items-center gap-3 rounded-xl border-2 border-[#9BDCF4] bg-[#EEF9FD] px-5 py-4 text-lg font-extrabold text-[#0879C9]"><HiEnvelope size={22} /> info@ilphotex.rw</a>
                        <button type="button" onClick={() => setHelpOpen(false)} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#155CBD] py-4 text-lg font-extrabold text-white shadow-lg shadow-blue-200 hover:bg-[#0D47A1]"><HiCheck size={21} /> Got It</button>
                    </div>
                </div>
            )}
        </div>
    );
}
