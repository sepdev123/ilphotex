import { useEffect, useRef, useState } from 'react';
import { HiCamera, HiCheckCircle, HiEye, HiEyeSlash, HiLockClosed, HiShieldCheck, HiUserCircle } from 'react-icons/hi2';
import api from '../../utils/api';

const apiRoot = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5001/api').replace(/\/api\/?$/, '');
const mediaUrl = (value) => value ? (value.startsWith('http') ? value : `${apiRoot}${value}`) : '';
const emptyPassword = { currentPassword: '', newPassword: '', confirmPassword: '' };

export default function ProfileSettings({ profile, setProfile, endpoint = '/customers/profile', accountLabel = 'Customer account' }) {
    const fileInputRef = useRef(null);
    const [form, setForm] = useState(profile);
    const [password, setPassword] = useState(emptyPassword);
    const [showPasswords, setShowPasswords] = useState(false);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

    useEffect(() => setForm(profile), [profile]);

    const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
    const updatePassword = (field, value) => setPassword((current) => ({ ...current, [field]: value }));

    const saveProfile = async (event) => {
        event.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });
        try {
            const response = await api.patch(endpoint, { name: form.name, email: form.email, phone: form.phone });
            setProfile(response.data.customer || response.data.user);
            setMessage({ type: 'success', text: 'Profile details saved successfully.' });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Unable to save profile details.' });
        } finally {
            setSaving(false);
        }
    };

    const uploadAvatar = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (!file) return;
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
            setMessage({ type: 'error', text: 'Choose a JPG, PNG or WebP image under 5MB.' });
            return;
        }
        setUploading(true);
        setMessage({ type: '', text: '' });
        try {
            const payload = new FormData();
            payload.append('avatar', file);
            const response = await api.post(`${endpoint}/avatar`, payload, { headers: { 'Content-Type': 'multipart/form-data' } });
            setProfile((current) => ({ ...current, avatar_path: response.data.avatar_path }));
            setMessage({ type: 'success', text: 'Profile photo updated successfully.' });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Unable to update profile photo.' });
        } finally {
            setUploading(false);
        }
    };

    const changePassword = async (event) => {
        event.preventDefault();
        setPasswordMessage({ type: '', text: '' });
        if (password.newPassword !== password.confirmPassword) {
            setPasswordMessage({ type: 'error', text: 'New passwords do not match.' });
            return;
        }
        try {
            await api.patch(`${endpoint}/password`, { currentPassword: password.currentPassword, newPassword: password.newPassword });
            setPassword(emptyPassword);
            setPasswordMessage({ type: 'success', text: 'Password changed successfully.' });
        } catch (error) {
            setPasswordMessage({ type: 'error', text: error.response?.data?.message || 'Unable to change password.' });
        }
    };

    const avatarUrl = mediaUrl(profile.avatar_path);
    const passwordType = showPasswords ? 'text' : 'password';
    const fieldClass = 'mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-[#172033] outline-none transition focus:border-[#0879C9] focus:bg-white focus:ring-4 focus:ring-[#0879C9]/10';

    return <div className="space-y-6 pb-8">
        <div className="overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#102341,#173A9B,#0879C9)] p-6 text-white shadow-xl sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div><p className="text-[10px] font-black uppercase tracking-[.22em] text-blue-100">Personal workspace</p><h2 className="mt-2 text-3xl font-black">Your Profile</h2><p className="mt-2 max-w-lg text-sm leading-6 text-blue-100">Keep your contact details and account access up to date.</p></div>
                <div className="flex items-center gap-4"><div className="relative"><div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full border-4 border-white/40 bg-white/15 text-3xl font-black">{avatarUrl ? <img src={avatarUrl} alt={`${profile.name} profile`} className="h-full w-full object-cover" /> : <span>{profile.name?.charAt(0)?.toUpperCase() || <HiUserCircle />}</span>}</div><button type="button" onClick={() => fileInputRef.current?.click()} disabled={uploading} aria-label="Edit profile photo" className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-[#FACC15] text-[#172033] shadow-lg transition hover:scale-105 disabled:opacity-60"><HiCamera size={18} /></button><input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadAvatar} className="hidden" /></div><div><p className="font-black">{profile.name || 'Account user'}</p><p className="mt-1 text-xs text-blue-100">{profile.email}</p><span className="mt-2 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">{accountLabel}</span></div></div>
            </div>
        </div>

        {message.text && <div role="status" className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{message.type === 'success' ? <HiCheckCircle size={19} /> : <HiShieldCheck size={19} />}{message.text}</div>}

        <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
            <form onSubmit={saveProfile} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#0879C9]">Contact details</p><h3 className="mt-1 text-xl font-black text-[#172033]">Personal information</h3></div><HiUserCircle className="text-[#0879C9]" size={27} /></div>
                <div className="mt-6 space-y-4"><label className="block text-sm font-bold text-[#172033]">Full name<input value={form.name || ''} onChange={(event) => updateField('name', event.target.value)} required className={fieldClass} /></label><label className="block text-sm font-bold text-[#172033]">Email address<input type="email" value={form.email || ''} onChange={(event) => updateField('email', event.target.value)} required className={fieldClass} /></label><label className="block text-sm font-bold text-[#172033]">Phone number<input type="tel" value={form.phone || ''} onChange={(event) => updateField('phone', event.target.value)} required className={fieldClass} /></label></div>
                <button type="submit" disabled={saving} className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#173A9B] px-6 text-sm font-black text-white transition hover:bg-[#12004A] disabled:cursor-wait disabled:opacity-60">{saving ? 'Saving...' : 'Save profile details'}</button>
            </form>

            <form onSubmit={changePassword} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#0879C9]">Account security</p><h3 className="mt-1 text-xl font-black text-[#172033]">Change password</h3></div><HiLockClosed className="text-[#0879C9]" size={25} /></div><div className="mt-6 space-y-4">{[['currentPassword', 'Current password'], ['newPassword', 'New password'], ['confirmPassword', 'Confirm new password']].map(([field, label]) => <label key={field} className="block text-sm font-bold text-[#172033]">{label}<span className="relative mt-2 block"><input type={passwordType} value={password[field]} onChange={(event) => updatePassword(field, event.target.value)} required minLength={field === 'currentPassword' ? undefined : 8} className={`${fieldClass} pr-12`} />{field !== 'currentPassword' && <button type="button" onClick={() => setShowPasswords((current) => !current)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]" aria-label={showPasswords ? 'Hide password' : 'Show password'}>{showPasswords ? <HiEyeSlash size={19} /> : <HiEye size={19} />}</button>}</span></label>)}</div>{passwordMessage.text && <p role="status" className={`mt-4 text-sm font-semibold ${passwordMessage.type === 'success' ? 'text-emerald-700' : 'text-red-700'}`}>{passwordMessage.text}</p>}<button type="submit" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl border border-[#173A9B] px-6 text-sm font-black text-[#173A9B] transition hover:bg-[#173A9B] hover:text-white">Update password</button></form>
        </div>
    </div>;
}
