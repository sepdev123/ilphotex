import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLeft, HiKey, HiLockClosed, HiUser } from 'react-icons/hi2';
import AuthHeader from '../../components/layout/AuthHeader';
import api from '../../utils/api';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [challengeId, setChallengeId] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const requestCode = async (event) => {
        event.preventDefault(); setError(''); setMessage(''); setSubmitting(true);
        try { const response = await api.post('/auth/password/forgot', { email }); setChallengeId(response.data.challengeId); setMessage(response.data.message || 'The reset code was sent to your email.'); } catch (requestError) { setError(requestError.response?.data?.message || 'Could not send the reset code.'); } finally { setSubmitting(false); }
    };

    const resetPassword = async (event) => {
        event.preventDefault(); setError(''); setMessage('');
        if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
        setSubmitting(true);
        try { await api.post('/auth/password/reset', { challengeId, code, password }); setMessage('Password changed successfully. You can now sign in.'); setChallengeId(null); setCode(''); setPassword(''); setConfirmPassword(''); } catch (requestError) { setError(requestError.response?.data?.message || 'Could not reset password.'); } finally { setSubmitting(false); }
    };

    return <div className="min-h-screen bg-[#F1F5FB] text-[#102341]"><AuthHeader active="reset" /><section className="relative overflow-hidden bg-[linear-gradient(120deg,#15252B,#0D2F65_58%,#0D47A1)] px-6 pb-32 pt-10 text-center text-white"><div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]" /><div className="relative z-10 mx-auto max-w-3xl"><img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="mx-auto mb-5 h-16 w-auto max-w-[210px] object-contain" /><h1 className="text-4xl font-extrabold">Reset Password</h1><p className="mx-auto mt-3 max-w-2xl text-blue-100">Recover access to your ILPHOTEX account.</p></div></section><main className="relative z-20 mx-auto -mt-20 max-w-4xl px-5 pb-12"><div className="overflow-hidden rounded-3xl border border-[#D8E3F0] bg-white shadow-[0_24px_70px_rgba(16,35,65,.18)]"><div className="border-t-4 border-[#20603D] p-5 md:px-10 md:pt-7"><h2 className="text-3xl font-extrabold">Forgot Your Password?</h2><p className="mt-3 text-[#8EA5C5]">Enter your email, verify the OTP, and create a new password.</p>{message && <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-[#155CBD]">{message}</div>}{error && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}{!challengeId ? <form onSubmit={requestCode} className="mt-8 space-y-6"><label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiUser className="text-[#155CBD]" size={18} /> Email Address</label><input value={email} onChange={(event) => setEmail(event.target.value)} required type="email" placeholder="admin@ilphotex.rw" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-3.5 outline-none focus:border-[#155CBD]" /><button type="submit" disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#155CBD] py-4 text-lg font-extrabold text-white disabled:opacity-50"><HiKey size={20} /> {submitting ? 'Sending...' : 'Send OTP'}</button></form> : <form onSubmit={resetPassword} className="mt-8 space-y-5"><input value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} required inputMode="numeric" placeholder="Enter 6-digit OTP" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-4 text-center text-2xl font-extrabold tracking-[.5em] outline-none focus:border-[#155CBD]" /><input value={password} onChange={(event) => setPassword(event.target.value)} required type="password" placeholder="New password" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-3.5 outline-none focus:border-[#155CBD]" /><input value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required type="password" placeholder="Confirm new password" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-3.5 outline-none focus:border-[#155CBD]" /><button type="submit" disabled={submitting || code.length !== 6} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#155CBD] py-4 text-lg font-extrabold text-white disabled:opacity-50"><HiLockClosed size={20} /> {submitting ? 'Saving...' : 'Change Password'}</button></form>}<Link to="/login" className="mt-7 flex items-center justify-center gap-2 text-sm font-bold text-[#155CBD] hover:underline"><HiArrowLeft size={17} /> Back to Sign In</Link></div></div></main></div>;
}
