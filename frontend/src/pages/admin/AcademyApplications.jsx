import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  HiAcademicCap,
  HiArrowPath,
  HiCheckCircle,
  HiClock,
  HiEye,
  HiMagnifyingGlass,
  HiUsers,
  HiXCircle,
} from 'react-icons/hi2';
import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import MetricCard from '../../components/ui/MetricCard';
import RecordViewer from '../../components/ui/RecordViewer';
import api from '../../utils/api';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const blankStats = { total: 0, pending: 0, approved: 0, rejected: 0 };
const chartColors = ['#0879C9', '#16A34A', '#DC2626'];

export default function AcademyApplications() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(blankStats);
  const [applicationsOpen, setApplicationsOpen] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [savingAvailability, setSavingAvailability] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const loadApplications = useCallback(async () => {
    try {
      const { data } = await api.get('/academy/admin/applications', { params: { status: 'all' } });
      setApplications(data.applications);
      setStats(data.stats);
      setApplicationsOpen(data.applications_open);
      setMessage('');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load Academy applications.');
    } finally {
      setLoading(false);
    }
  }, []);

  // The initial loading state is already true; the effect only starts the API request.
  // eslint-disable-next-line react/set-state-in-effect
  useEffect(() => { void loadApplications(); }, [loadApplications]);

  const toggleApplications = async () => {
    setSavingAvailability(true);
    setMessage('');
    try {
      const { data } = await api.patch('/academy/admin/settings', { applications_open: !applicationsOpen });
      setApplicationsOpen(data.applications_open);
      setMessage(`Academy applications are now ${data.applications_open ? 'open' : 'closed'}.`);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to update Academy application settings.');
    } finally {
      setSavingAvailability(false);
    }
  };

  const updateApplication = async (application, status) => {
    setSavingId(application.id);
    setMessage('');
    try {
      await api.patch(`/academy/admin/applications/${application.id}`, {
        status,
        review_note: application.review_note || '',
      });
      setMessage('Application status updated.');
      setLoading(true);
      await loadApplications();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to update application status.');
    } finally {
      setSavingId(null);
    }
  };

  const filtered = useMemo(() => applications.filter((application) => {
    const text = `${application.first_name} ${application.last_name} ${application.email} ${application.phone} ${application.username} ${application.institution_name || ''}`.toLowerCase();
    return text.includes(search.trim().toLowerCase())
      && (statusFilter === 'all' || application.status === statusFilter);
  }), [applications, search, statusFilter]);

  const statusChart = useMemo(() => ({
    labels: ['Pending', 'Approved', 'Rejected'],
    datasets: [{
      data: [stats.pending, stats.approved, stats.rejected].map((value) => Number(value) || 0),
      backgroundColor: ['#F59E0B', '#16A34A', '#DC2626'],
      borderColor: '#FFFFFF',
      borderWidth: 3,
      hoverOffset: 5,
    }],
  }), [stats]);

  const typeChart = useMemo(() => {
    const counts = applications.reduce((result, application) => {
      const type = application.application_type || 'individual';
      result[type] = (result[type] || 0) + 1;
      return result;
    }, {});
    const labels = ['individual', 'company', 'school'];
    return {
      labels: labels.map((label) => label.charAt(0).toUpperCase() + label.slice(1)),
      datasets: [{
        label: 'Applications',
        data: labels.map((label) => counts[label] || 0),
        backgroundColor: chartColors,
        borderRadius: 6,
        maxBarThickness: 42,
      }],
    };
  }, [applications]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#526782', usePointStyle: true, padding: 16 } },
      tooltip: { enabled: true },
    },
  };

  const metrics = [
    { label: 'Total applications', value: stats.total, icon: HiUsers, tone: 'navy' },
    { label: 'Pending review', value: stats.pending, icon: HiClock, tone: 'amber' },
    { label: 'Approved', value: stats.approved, icon: HiCheckCircle, tone: 'green' },
    { label: 'Rejected', value: stats.rejected, icon: HiXCircle, tone: 'red' },
  ];

  return (
    <main className="min-w-0 p-4 sm:p-6 lg:p-8">
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0879C9]">Super Admin</p>
          <h1 className="mt-1 flex items-center gap-2 text-2xl font-bold text-[#172033]"><HiAcademicCap />Academy Applications</h1>
          <p className="mt-1 text-[#64748B]">Review internship applications and control when applicants can apply.</p>
        </div>
        <button type="button" onClick={() => { setLoading(true); void loadApplications(); }} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50">
          <HiArrowPath className={loading ? 'animate-spin' : ''} />Refresh
        </button>
      </header>

      <section aria-label="Application statistics" className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {metrics.map((item) => <MetricCard key={item.label} {...item} />)}
      </section>

      <section aria-label="Application analytics" className="mb-6 grid gap-4 xl:grid-cols-2">
        <article className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="font-bold text-[#172033]">Applications by status</h2>
            <p className="mt-1 text-xs text-[#64748B]">Current review progress across all applicants</p>
          </div>
          <div className="relative mx-auto h-56 max-w-xs">
            <Doughnut data={statusChart} options={{
              ...chartOptions,
              plugins: { ...chartOptions.plugins, legend: { position: 'bottom', labels: { color: '#526782', usePointStyle: true, boxWidth: 8, padding: 14 } } },
            }} aria-label="Academy applications by status chart" />
          </div>
        </article>
        <article className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="font-bold text-[#172033]">Applicants by type</h2>
            <p className="mt-1 text-xs text-[#64748B]">Individual, company and school applications</p>
          </div>
          <div className="h-56">
            <Bar data={typeChart} options={{
              ...chartOptions,
              plugins: { ...chartOptions.plugins, legend: { display: false } },
              scales: {
                x: { grid: { display: false }, ticks: { color: '#64748B' } },
                y: { beginAtZero: true, ticks: { precision: 0, color: '#64748B' }, grid: { color: '#E8EEF5' } },
              },
            }} aria-label="Academy applicants by application type chart" />
          </div>
        </article>
      </section>

      <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5">
        <div>
          <h2 className="font-bold text-[#172033]">Application availability</h2>
          <p className="mt-1 text-sm text-[#64748B]">{applicationsOpen ? 'New applications are open.' : 'New applications are closed. Existing applicants can still sign in.'}</p>
        </div>
        <button type="button" role="switch" aria-label="Toggle new Academy applications" aria-checked={applicationsOpen} disabled={savingAvailability} onClick={() => void toggleApplications()} className={`relative h-8 w-14 rounded-full transition-colors disabled:cursor-wait disabled:opacity-60 ${applicationsOpen ? 'bg-emerald-600' : 'bg-slate-300'}`}>
          <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${applicationsOpen ? 'translate-x-7' : 'translate-x-1'}`} />
        </button>
      </section>

      {message && <p role="status" className="mb-5 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-900">{message}</p>}

      <section className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#E2E8F0] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <h2 className="font-bold text-[#172033]">Applicant records</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative min-w-0 sm:min-w-64">
              <span className="sr-only">Search applicants</span>
              <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search applicants" className="input w-full pl-10" />
            </label>
            <label>
              <span className="sr-only">Filter applications by status</span>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="input w-full sm:w-auto">
                <option value="all">All applications</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </label>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-[#F5F7FB] text-xs uppercase text-[#172033]">
              <tr>{['Applicant', 'Type / Institution', 'Program', 'Dates / Campus', 'Contact', 'Status', 'Action'].map((heading) => <th key={heading} className="px-4 py-4">{heading}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filtered.map((application) => (
                <tr key={application.id} className="align-top hover:bg-slate-50">
                  <td className="px-4 py-4"><p className="font-semibold">{application.first_name} {application.last_name}</p><p className="text-xs text-slate-500">@{application.username}</p></td>
                  <td className="px-4 py-4"><p className="capitalize">{application.application_type}</p><p className="text-xs text-slate-500">{application.institution_name || '—'}</p></td>
                  <td className="px-4 py-4"><p>{application.specialization}</p><p className="text-xs text-slate-500">{application.academic_level}</p></td>
                  <td className="px-4 py-4 text-sm"><p>{application.start_date} – {application.end_date}</p><p className="text-xs text-slate-500">{application.campus}</p></td>
                  <td className="px-4 py-4 text-sm"><a className="text-blue-700 hover:underline" href={`mailto:${application.email}`}>{application.email}</a><p>{application.phone}</p><p className="text-xs text-slate-500">Guardian: {application.guardian_contact || '—'}</p></td>
                  <td className="px-4 py-4">
                    <select aria-label={`Application status for ${application.first_name} ${application.last_name}`} disabled={savingId === application.id} value={application.status} onChange={(event) => void updateApplication(application, event.target.value)} className="input w-auto py-2 text-sm disabled:opacity-60">
                      <option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="px-4 py-4">
                    <button type="button" onClick={() => setSelectedApplication(application)} title={`View ${application.first_name} ${application.last_name}`} aria-label={`View full application for ${application.first_name} ${application.last_name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF] focus:outline-none focus:ring-2 focus:ring-[#0879C9]">
                      <HiEye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && !filtered.length && <tr><td colSpan="7" className="px-4 py-12 text-center text-sm text-slate-500">No Academy applications found.</td></tr>}
              {loading && <tr><td colSpan="7" className="px-4 py-12 text-center text-sm text-slate-500">Loading applications…</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {selectedApplication && (
        <RecordViewer
          record={selectedApplication}
          title="Academy application"
          recordType="academy-application"
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </main>
  );
}
