import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HiAcademicCap, HiBuildingOffice2, HiEye, HiEyeSlash, HiKey, HiLockClosed, HiMapPin, HiUser, HiUserPlus } from 'react-icons/hi2';
import { validationRules, canSubmit } from '../../utils/validation';
import PasswordStrength from '../../components/ui/PasswordStrength';
import api from '../../utils/api';
import AuthHeader from '../../components/layout/AuthHeader';
export default function Register() {
    const location = useLocation();
    const navigate = useNavigate();
    const [serverError, setServerError] = useState('');
    const [successMessage, setSuccessMessage] = useState(location.state?.registrationSuccess || '');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [accountType, setAccountType] = useState('individual');
    const [locationStatus, setLocationStatus] = useState('');
    const [otpStep, setOtpStep] = useState(false);
    const [challengeId, setChallengeId] = useState('');
    const [otp, setOtp] = useState('');
    const [pendingEmail, setPendingEmail] = useState('');
    const { register, handleSubmit, formState: { errors, isSubmitting }, watch, setValue } = useForm({ defaultValues: { account_type: 'individual', role: 'customer' } });
    const password = watch('password');

    const normalizeRegistrationState = () => {
        const customerTypes = ['individual', 'business', 'school'];
        const safeAccountType = customerTypes.includes(accountType) ? accountType : 'individual';
        setAccountType(safeAccountType);
        setValue('role', 'customer', { shouldDirty: true });
        setValue('account_type', safeAccountType, { shouldDirty: true });
        return { role: 'customer', account_type: safeAccountType };
    };

    const onSubmit = async (data) => {
        if (!canSubmit('register-form')) return;
        try {
            setServerError('');
            setSuccessMessage('');

            const normalized = normalizeRegistrationState();
            const payload = {
                ...data,
                ...normalized,
                business_name: normalized.account_type === 'business' ? (data.business_name || '').trim() || null : null,
                school_name: normalized.account_type === 'school' ? (data.school_name || '').trim() || null : null,
            };

            const response = await api.post('/auth/register', payload);
            setChallengeId(response.data.challengeId);
            setPendingEmail(response.data.email || data.email);
            setSuccessMessage(response.data.message || 'A verification code was sent to your email.');
            setOtpStep(true);
        } catch (error) {
            const backendMessage = error.response?.data?.message || error.response?.data?.errors?.[0];
            const networkMessage = error.code === 'ERR_NETWORK' ? 'The registration service is unavailable right now. Please try again in a few moments.' : 'Unable to create your account. Please try again.';
            setServerError(backendMessage || networkMessage);
        }
    };

    const verifyRegistrationOtp = async (event) => {
        event.preventDefault();
        try {
            setServerError('');
            await api.post('/auth/register/verify-otp', { challengeId, code: otp });
            navigate('/login', { state: { registrationSuccess: 'Your account has been verified successfully. Please sign in to continue.', returnTo: location.state?.returnTo } });
        } catch (error) {
            setServerError(error.response?.data?.message || 'Invalid or expired verification code.');
        }
    };

    const setCurrentLocation = () => {
        if (!navigator.geolocation) {
            setLocationStatus('Location is not supported by this browser.');
            return;
        }
        setLocationStatus('Finding your current location...');
        navigator.geolocation.getCurrentPosition(async ({ coords }) => {
            setValue('latitude', coords.latitude);
            setValue('longitude', coords.longitude);
            try {
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&zoom=18&addressdetails=1`, { headers: { Accept: 'application/json' } });
                const result = await response.json();
                const address = result.address || {};
                setValue('province', address.state || address.province || address.region || '');
                setValue('district', address.county || address.city_district || address.district || '');
                setValue('sector', address.city || address.town || address.municipality || '');
                setValue('cell', address.village || address.suburb || address.neighbourhood || '');
                setLocationStatus('Location found. Please review the details below.');
            } catch {
                setLocationStatus('Coordinates found. Please enter Province, District, Sector, and Cell.');
            }
        }, () => setLocationStatus('Location permission was not granted. You can enter the details manually.'));
    };

    return (
        <div className="min-h-screen bg-[#F1F5FB] text-[#102341]">
            <AuthHeader active="register" />
            <section className="relative overflow-hidden bg-[linear-gradient(120deg,#15252B,#0D2F65_58%,#0D47A1)] px-6 pb-32 pt-10 text-center text-white">
                <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]" />
                <div className="relative z-10 mx-auto max-w-3xl"><img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="mx-auto mb-5 h-16 w-auto max-w-[210px] object-contain" /><h1 className="text-4xl font-extrabold">Join ILPHOTEX</h1><p className="mx-auto mt-3 max-w-2xl text-blue-100">Create your account to manage service requests and quotations.</p></div>
            </section>
            <main className="relative z-20 mx-auto -mt-20 max-w-4xl px-5 pb-12">
                <div className="overflow-hidden rounded-3xl border border-[#D8E3F0] bg-white shadow-[0_24px_70px_rgba(16,35,65,.18)]">
                    <div className="flex flex-wrap gap-3 border-t-4 border-[#FAD201] p-5 md:px-10 md:pt-7"><Link to="/login" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#D4E0EE] px-5 py-3 font-bold text-[#8EA5C5] hover:border-[#155CBD] hover:text-[#155CBD]"><HiLockClosed size={19} /> Sign In</Link><Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-[#155CBD] px-5 py-3 font-bold text-white shadow-lg shadow-blue-200"><HiUserPlus size={19} /> Register</Link><Link to="/forgot-password" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#D4E0EE] px-5 py-3 font-bold text-[#8EA5C5] hover:border-[#155CBD] hover:text-[#155CBD]"><HiKey size={19} /> Reset Password</Link></div>
                    <div className="px-5 pb-8 md:px-10 md:pb-12"><h2 className="text-3xl font-extrabold">Create Your Account</h2><p className="mt-3 text-[#8EA5C5]">Choose your account type, complete your details, and verify your email before logging in.</p>{serverError && <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{serverError}</div>}{successMessage && <div role="status" className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">{successMessage}</div>}
                        {otpStep ? (
                            <form onSubmit={verifyRegistrationOtp} className="mt-8 space-y-6">
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiKey className="text-[#155CBD]" size={18} /> Email Verification</label>
                                    <p className="mb-3 text-sm text-[#64748B]">Enter the 6-digit code sent to <span className="font-semibold text-[#155CBD]">{pendingEmail}</span></p>
                                    <input value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" placeholder="Enter 6-digit code" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-4 text-center text-2xl font-extrabold tracking-[.5em] outline-none focus:border-[#155CBD]" />
                                </div>
                                <button type="submit" disabled={otp.length !== 6} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#155CBD] py-4 text-lg font-extrabold text-white shadow-lg shadow-blue-200 disabled:cursor-not-allowed disabled:opacity-50"><HiUserPlus size={20} /> Verify and Continue</button>
                                <button type="button" onClick={() => { setOtpStep(false); setOtp(''); setServerError(''); }} className="w-full text-sm font-bold text-[#155CBD] hover:underline">Back to registration</button>
                            </form>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5 md:grid-cols-2">
                                    <div className="md:col-span-2">
                                        <label className="mb-3 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiUserPlus className="text-[#155CBD]" size={18} /> Register As</label>
                                        <div className="grid grid-cols-1 gap-3 rounded-2xl border-2 border-[#D8E3F0] bg-[#F8FAFD] p-2 sm:grid-cols-3">
                                            {[
                                                ['individual', 'Individual', 'Personal Account', HiUser],
                                                ['business', 'Business', 'Company or Organisation', HiBuildingOffice2],
                                                ['school', 'School', 'School or Institution', HiAcademicCap],
                                            ].map(([value, label, description, Icon]) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    aria-pressed={accountType === value}
                                                    onClick={() => {
                                                        setAccountType(value);
                                                        setValue('role', 'customer', { shouldDirty: true });
                                                        setValue('account_type', value, { shouldDirty: true });
                                                    }}
                                                    className={`rounded-xl px-3 py-4 text-center transition ${accountType === value ? 'border-2 border-[#BBD3F0] bg-white text-[#155CBD] shadow-md' : 'text-[#6E819D] hover:bg-white'}`}
                                                >
                                                    <Icon className="mx-auto" size={25} />
                                                    <span className="mt-2 block font-extrabold">{label}</span>
                                                    <span className="mt-1 block text-xs font-semibold">{description}</span>
                                                </button>
                                            ))}
                                        </div>
                                        <input type="hidden" {...register('role', { value: 'customer' })} />
                                        <input type="hidden" {...register('account_type', { value: accountType })} />
                                    </div>

                                <div className="md:col-span-2"><label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiUser className="text-[#155CBD]" size={18} /> Full Name</label><div className="relative"><HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6E91C3]" size={20} /><input {...register('name', validationRules.name)} autoComplete="name" placeholder="Your full name" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] py-3.5 pl-12 pr-4 outline-none focus:border-[#155CBD] focus:ring-2 focus:ring-blue-100" /></div>{errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}</div>
                                {accountType !== 'individual' && (
                                    <div className="md:col-span-2">
                                        <label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiBuildingOffice2 className="text-[#155CBD]" size={18} /> {accountType === 'business' ? 'Business Name' : 'School Name'}</label>
                                        <input {...register(accountType === 'business' ? 'business_name' : 'school_name', { required: `${accountType === 'business' ? 'Business' : 'School'} name is required` })} placeholder={accountType === 'business' ? 'Company or organisation name' : 'School or institution name'} className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-3.5 outline-none focus:border-[#155CBD] focus:ring-2 focus:ring-blue-100" />
                                        {errors[accountType === 'business' ? 'business_name' : 'school_name'] && <p className="mt-1 text-sm text-red-600">{errors[accountType === 'business' ? 'business_name' : 'school_name'].message}</p>}
                                    </div>
                                )}
                                <div><label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiUser className="text-[#155CBD]" size={18} /> Email</label><input {...register('email', validationRules.email)} type="email" autoComplete="email" placeholder="your@email.com" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-3.5 outline-none focus:border-[#155CBD] focus:ring-2 focus:ring-blue-100" />{errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}</div>
                                <div><label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiUser className="text-[#155CBD]" size={18} /> Phone</label><input {...register('phone', validationRules.phone)} type="tel" autoComplete="tel" placeholder="0788123456" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-3.5 outline-none focus:border-[#155CBD] focus:ring-2 focus:ring-blue-100" />{errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}</div>
                                <div><label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiLockClosed className="text-[#155CBD]" size={18} /> Password</label><div className="relative"><input {...register('password', validationRules.password)} type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Create a password" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-3.5 pr-12 outline-none focus:border-[#155CBD] focus:ring-2 focus:ring-blue-100" /><button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6E91C3]">{showPassword ? <HiEyeSlash size={20} /> : <HiEye size={20} />}</button></div>{errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}<PasswordStrength password={password} /></div>
                                <div><label className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiKey className="text-[#155CBD]" size={18} /> Confirm Password</label><div className="relative"><input {...register('confirmPassword', validationRules.confirmPassword(() => password))} type={showConfirmPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Repeat your password" className="w-full rounded-xl border-2 border-[#D8E3F0] bg-[#F8FAFD] px-4 py-3.5 pr-12 outline-none focus:border-[#155CBD] focus:ring-2 focus:ring-blue-100" /><button type="button" onClick={() => setShowConfirmPassword((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6E91C3]">{showConfirmPassword ? <HiEyeSlash size={20} /> : <HiEye size={20} />}</button></div>{errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>}</div>
                                <div className="md:col-span-2 rounded-2xl border-2 border-[#D8E3F0] bg-[#F8FAFD] p-4"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><label className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide"><HiMapPin className="text-[#155CBD]" size={18} /> Current Location</label><p className="mt-1 text-xs text-[#8EA5C5]">Use your device location, then review the administrative details.</p></div><button type="button" onClick={setCurrentLocation} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155CBD] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0D47A1]"><HiMapPin size={18} /> Set Current Location</button></div>{locationStatus && <p className="mt-3 text-sm font-semibold text-[#155CBD]">{locationStatus}</p>}<div className="mt-4 grid gap-4 sm:grid-cols-2"><input {...register('province')} placeholder="Province" className="rounded-xl border-2 border-[#D8E3F0] bg-white px-4 py-3 outline-none focus:border-[#155CBD]" /><input {...register('district')} placeholder="District" className="rounded-xl border-2 border-[#D8E3F0] bg-white px-4 py-3 outline-none focus:border-[#155CBD]" /><input {...register('sector')} placeholder="Sector" className="rounded-xl border-2 border-[#D8E3F0] bg-white px-4 py-3 outline-none focus:border-[#155CBD]" /><input {...register('cell')} placeholder="Cell" className="rounded-xl border-2 border-[#D8E3F0] bg-white px-4 py-3 outline-none focus:border-[#155CBD]" /></div><input type="hidden" {...register('latitude')} /><input type="hidden" {...register('longitude')} /></div>
                                <button type="submit" disabled={isSubmitting} className="md:col-span-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#155CBD] py-4 text-lg font-extrabold text-white shadow-lg shadow-blue-200 hover:bg-[#0D47A1] disabled:opacity-50"><HiUserPlus size={20} /> {isSubmitting ? 'Creating Account...' : 'Create Account'}</button>
                            </form>
                        )}
                        <p className="mt-7 text-center text-sm text-[#8EA5C5]">Already have an account? <Link to="/login" className="font-bold text-[#155CBD] hover:underline">Sign In</Link></p>
                    </div>
                </div>
            </main>
        </div>
    );
}
