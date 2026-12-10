import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiAcademicCap, HiArrowRight, HiLockClosed } from 'react-icons/hi2';
import academyApi from '../../../utils/academyApi';

export default function AcademyLogin() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const { data } = await academyApi.post('/academy/login', { identifier, password });
      localStorage.setItem('academy_token', data.token);
      localStorage.setItem('academy_user', JSON.stringify(data.application));
      navigate('/academy/portal', { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-[70vh] bg-[#0879C9] px-4 py-12 sm:px-6">
      <section className="mx-auto max-w-md overflow-hidden rounded-3xl border border-white/10 bg-slate-900 text-white shadow-2xl">
        <div className="bg-gradient-to-r from-blue-900 to-violet-700 px-7 py-8 text-center">
          <HiAcademicCap className="mx-auto mb-3" size={38} />
          <h1 className="text-3xl font-extrabold">Academy Login</h1>
          <p className="mt-2 text-sm text-blue-100">Sign in to follow your internship application.</p>
        </div>
        <form onSubmit={submit} className="space-y-5 p-7">
          {error && <p role="alert" className="rounded-lg bg-red-950/60 p-3 text-sm text-red-200">{error}</p>}
          <label className="block text-sm font-semibold">
            Email address or phone number
            <input
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              autoComplete="username"
              required
              className="mt-2 w-full rounded-xl border border-white/15 bg-slate-800 px-4 py-3 text-white outline-none focus:border-violet-400"
              placeholder="Email or +250 7XX XXX XXX"
            />
          </label>
          <label className="block text-sm font-semibold">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
              className="mt-2 w-full rounded-xl border border-white/15 bg-slate-800 px-4 py-3 text-white outline-none focus:border-violet-400"
              placeholder="Enter your password"
            />
          </label>
          <button disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-400 disabled:opacity-60">
            <HiLockClosed size={18} />
            {submitting ? 'Signing in…' : 'Sign in'}
            {!submitting && <HiArrowRight size={18} />}
          </button>
          <p className="text-center text-sm text-slate-300">
            New to the program? <Link to="/academy/apply" className="font-bold text-orange-300 hover:underline">Apply now</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
