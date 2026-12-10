import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLeft,
  HiArrowRight,
  HiBuildingOffice2,
  HiCheckCircle,
  HiComputerDesktop,
  HiMapPin,
  HiUser,
  HiUserGroup,
} from 'react-icons/hi2';
import academyApi from '../../../utils/academyApi';

const applicationTypes = [
  { value: 'individual', label: 'Individual', description: 'Apply as an internship student.', Icon: HiUser },
  { value: 'company', label: 'Company', description: 'Apply on behalf of a company.', Icon: HiBuildingOffice2 },
  { value: 'school', label: 'School', description: 'Apply on behalf of a school or institution.', Icon: HiAcademicCap },
];

const campuses = ['Kigali Campus', 'Musanze Campus', 'Nyagatare Campus'];
const levels = ['TVET Level 3', 'TVET Level 4', 'TVET Level 5', 'TVET Level 6', 'Undergraduate', 'Graduate', 'Other'];
const specializations = [
  'Software Development',
  'Networking & Internet Technology',
  'Computer Systems & Architecture',
  'Multimedia Production',
  'Electronics & Telecommunications',
  'Accounting',
  'Electrical Technology',
  'Other',
];
const initialForm = {
  first_name: '',
  last_name: '',
  username: '',
  phone: '',
  email: '',
  institution_name: '',
  academic_level: '',
  specialization: '',
  start_date: '',
  end_date: '',
  campus: '',
  has_school: true,
  has_computer: '',
  guardian_contact: '',
  password: '',
  confirm_password: '',
};

const inputClass = 'mt-2 w-full rounded-lg border border-white/15 bg-slate-700 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-violet-400';
const labelClass = 'block text-sm font-semibold text-slate-100';

export default function AcademyApply() {
  const [applicationType, setApplicationType] = useState('');
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [applicationsOpen, setApplicationsOpen] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    academyApi.get('/academy/settings')
      .then(({ data }) => setApplicationsOpen(data.applications_open))
      .catch((requestError) => setError(requestError.response?.data?.message || 'Unable to check application availability.'));
  }, []);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const continueStep = () => {
    if (!formRef.current?.reportValidity()) return;
    if (step === 1 && form.start_date && form.end_date && form.end_date < form.start_date) {
      setError('The end date must be on or after the start date.');
      return;
    }
    setError('');
    setStep((current) => current + 1);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (form.password !== form.confirm_password) {
      setError('The passwords do not match.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const application = { ...form, has_computer: form.has_computer === 'yes' };
      delete application.confirm_password;
      const { data } = await academyApi.post('/academy/apply', { ...application, application_type: applicationType });
      localStorage.setItem('academy_token', data.token);
      localStorage.setItem('academy_user', JSON.stringify(data.application));
      navigate('/academy/portal', { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to submit your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-[75vh] bg-[#0879C9] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-slate-800 text-white shadow-2xl">
        <header className="bg-gradient-to-r from-blue-900 to-violet-700 px-6 py-7 text-center sm:px-10">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Student Registration</h1>
          <p className="mt-2 text-blue-100">Join our professional internship program and launch your career.</p>
          {applicationType && (
            <div className="mt-6 flex items-center justify-center gap-3 text-xs font-semibold sm:gap-8 sm:text-sm">
              {['Personal', 'Academic', 'Account'].map((name, index) => (
                <div key={name} className="flex items-center gap-2">
                  <span className={`grid h-8 w-8 place-items-center rounded-full ${step === index ? 'bg-orange-500' : step > index ? 'bg-emerald-500' : 'bg-white/20'}`}>
                    {step > index ? <HiCheckCircle size={20} /> : index + 1}
                  </span>
                  {name}
                </div>
              ))}
            </div>
          )}
        </header>

        <div className="p-6 sm:p-9">
          {applicationsOpen === false ? (
            <div className="rounded-2xl border border-orange-300/30 bg-orange-950/30 p-6 text-center">
              <h2 className="text-xl font-bold">Applications are closed</h2>
              <p className="mt-2 text-sm text-slate-300">Please check back later or sign in to follow an existing application.</p>
              <Link to="/academy/login" className="mt-5 inline-flex rounded-xl bg-orange-500 px-5 py-3 font-bold">Academy Login</Link>
            </div>
          ) : !applicationType ? (
            <section>
              <p className="text-sm font-bold uppercase tracking-wider text-orange-300">Choose application type</p>
              <h2 className="mt-2 text-2xl font-bold">How are you applying?</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {applicationTypes.map(({ value, label, description, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => { setApplicationType(value); setError(''); }}
                    className="rounded-2xl border border-white/15 bg-slate-700/70 p-5 text-left transition hover:-translate-y-1 hover:border-orange-400 hover:bg-slate-700"
                  >
                    <Icon size={30} className="text-orange-400" />
                    <h3 className="mt-4 text-lg font-bold">{label}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-300">Continue <HiArrowRight /></span>
                  </button>
                ))}
              </div>
            </section>
          ) : (
            <form ref={formRef} onSubmit={submit} className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-300">{applicationTypes.find((type) => type.value === applicationType)?.label} application</p>
                  <h2 className="mt-1 text-xl font-bold">{['Personal Information', 'Academic Details', 'Create Account'][step]}</h2>
                </div>
                <button type="button" onClick={() => { setApplicationType(''); setStep(0); }} className="text-sm font-semibold text-slate-300 underline">Change type</button>
              </div>

              {error && <p role="alert" className="rounded-lg bg-red-950/60 p-3 text-sm text-red-200">{error}</p>}

              <fieldset className="rounded-xl border border-white/10 bg-slate-700/40 p-4">
                <legend className="px-1 text-sm font-semibold text-slate-100">Do you currently have a school or institution?</legend>
                <div className="mt-2 flex gap-5">
                  {[true, false].map((value) => (
                    <label key={String(value)} className="inline-flex items-center gap-2 text-sm">
                      <input type="radio" checked={form.has_school === value} onChange={() => update('has_school', value)} />
                      {value ? 'Yes' : 'No'}
                    </label>
                  ))}
                </div>
              </fieldset>
              {(applicationType !== 'individual' || !form.has_school) && (
                <label className={labelClass}>
                  {applicationType === 'company' ? 'Company Name' : applicationType === 'school' ? 'School/Institution Name' : 'School or institution you plan to attend'}
                  <input required maxLength={150} value={form.institution_name} onChange={(event) => update('institution_name', event.target.value)} className={inputClass} placeholder="Enter your institution name" />
                </label>
              )}

              {step === 0 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>First Name<input required maxLength={60} value={form.first_name} onChange={(event) => update('first_name', event.target.value)} className={inputClass} placeholder="First name" /></label>
                  <label className={labelClass}>Last Name<input required maxLength={60} value={form.last_name} onChange={(event) => update('last_name', event.target.value)} className={inputClass} placeholder="Last name" /></label>
                  <label className={labelClass}>Username<input required minLength={3} maxLength={30} pattern="[A-Za-z0-9_]+" value={form.username} onChange={(event) => update('username', event.target.value)} className={inputClass} placeholder="Choose a username" /></label>
                  <label className={labelClass}>Phone Number<input required type="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} className={inputClass} placeholder="+250 7XX XXX XXX" /></label>
                  <label className={`${labelClass} sm:col-span-2`}>Email Address<input required type="email" value={form.email} onChange={(event) => update('email', event.target.value)} className={inputClass} placeholder="your.email@example.com" /></label>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5">
                  {applicationType === 'individual' && form.has_school && (
                    <label className={labelClass}>School/University Name<input required maxLength={150} value={form.institution_name} onChange={(event) => update('institution_name', event.target.value)} className={inputClass} placeholder="Enter your institution name" /></label>
                  )}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className={labelClass}>Academic Level<select required value={form.academic_level} onChange={(event) => update('academic_level', event.target.value)} className={inputClass}><option value="">Select Level</option>{levels.map((level) => <option key={level}>{level}</option>)}</select></label>
                    <label className={labelClass}>Specialization<select required value={form.specialization} onChange={(event) => update('specialization', event.target.value)} className={inputClass}><option value="">Select Specialization</option>{specializations.map((specialization) => <option key={specialization}>{specialization}</option>)}</select></label>
                    <label className={labelClass}>Start Date<input required type="date" value={form.start_date} onChange={(event) => update('start_date', event.target.value)} className={inputClass} /></label>
                    <label className={labelClass}>End Date<input required type="date" min={form.start_date || undefined} value={form.end_date} onChange={(event) => update('end_date', event.target.value)} className={inputClass} /></label>
                  </div>
                  <fieldset>
                    <legend className={labelClass}><HiMapPin className="mr-1 inline text-orange-400" />Preferred Location</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {campuses.map((campus) => <label key={campus} className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm ${form.campus === campus ? 'border-orange-400 bg-orange-500/10' : 'border-white/10'}`}><input required type="radio" name="campus" value={campus} checked={form.campus === campus} onChange={() => update('campus', campus)} />{campus}</label>)}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className={labelClass}><HiComputerDesktop className="mr-1 inline text-orange-400" />Do you have a personal computer?</legend>
                    <div className="mt-3 flex gap-5">
                      {[['yes', 'Yes'], ['no', 'No']].map(([value, label]) => <label key={value} className="inline-flex items-center gap-2 text-sm"><input required type="radio" name="has_computer" checked={form.has_computer === value} onChange={() => update('has_computer', value)} />{label}</label>)}
                    </div>
                  </fieldset>
                  <label className={labelClass}><HiUserGroup className="mr-1 inline text-orange-400" />Parent/Guardian Contact<input type="tel" value={form.guardian_contact} onChange={(event) => update('guardian_contact', event.target.value)} className={inputClass} placeholder="Emergency contact number (optional)" /></label>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <p className="text-sm text-slate-300">Use these details to sign in to your separate Academy portal. You can log in with your email or phone number.</p>
                  <label className={labelClass}>Password<input required minLength={8} type="password" autoComplete="new-password" value={form.password} onChange={(event) => update('password', event.target.value)} className={inputClass} placeholder="At least 8 characters" /></label>
                  <label className={labelClass}>Confirm Password<input required minLength={8} type="password" autoComplete="new-password" value={form.confirm_password} onChange={(event) => update('confirm_password', event.target.value)} className={inputClass} placeholder="Enter your password again" /></label>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                {step > 0 ? <button type="button" onClick={() => { setError(''); setStep((current) => current - 1); }} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 font-semibold"><HiArrowLeft />Back</button> : <span />}
                {step < 2 ? (
                  <button type="button" onClick={continueStep} className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 font-bold text-white hover:bg-orange-400">Next Step <HiArrowRight /></button>
                ) : (
                  <button disabled={submitting} className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 font-bold text-white hover:bg-orange-400 disabled:opacity-60">{submitting ? 'Submitting…' : 'Submit Application'} <HiCheckCircle /></button>
                )}
              </div>
            </form>
          )}
          {applicationType === '' && error && <p role="alert" className="mt-5 rounded-lg bg-red-950/60 p-3 text-sm text-red-200">{error}</p>}
          <p className="mt-6 text-center text-sm text-slate-300">Already applied? <Link to="/academy/login" className="font-bold text-orange-300 hover:underline">Academy Login</Link></p>
        </div>
      </div>
    </main>
  );
}
