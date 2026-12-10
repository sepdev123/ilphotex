import { useEffect, useState } from 'react';
import { HiDocumentText, HiUsers, HiCheckCircle, HiClock, HiEye } from 'react-icons/hi2';
import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import StatusBadge from '../../components/ui/StatusBadge';
import RecordViewer from '../../components/ui/RecordViewer';
import MetricCard from '../../components/ui/MetricCard';
import api from '../../utils/api';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Dashboard() {
  const [dashboard, setDashboard] = useState({ stats: { quotations: {}, customers: 0 }, recentQuotations: [], departmentStats: [], monthlyStats: [] });
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard').then((response) => setDashboard(response.data));
  }, []);

  const quotationStats = dashboard.stats.quotations;
  const statusChart = {
    labels: ['New', 'In review', 'Approved', 'Rejected', 'Completed'],
    datasets: [{
      data: [quotationStats.new_count, quotationStats.pending_count, quotationStats.approved_count, quotationStats.rejected_count, quotationStats.completed_count].map(Number),
      backgroundColor: ['#0879C9', '#F59E0B', '#16A34A', '#DC2626', '#173A9B'],
      borderColor: '#FFFFFF',
      borderWidth: 3,
      hoverOffset: 5,
    }],
  };
  const monthlyChart = {
    labels: dashboard.monthlyStats.map((item) => item.month),
    datasets: [{
      label: 'Requests',
      data: dashboard.monthlyStats.map((item) => Number(item.count)),
      backgroundColor: '#0879C9',
      borderRadius: 5,
      maxBarThickness: 36,
    }],
  };
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#526782', usePointStyle: true, padding: 16 } },
      tooltip: { enabled: true },
    },
  };
  const viewQuotation = async (quotation) => {
    try {
      const { data } = await api.get(`/quotations/${quotation.id}`);
      setSelectedRecord({ record: data.quotation, title: 'Quotation record', type: 'quotation' });
    } catch {
      setSelectedRecord({ record: quotation, title: 'Quotation summary', type: 'quotation' });
    }
  };
  const stats = [
    { label: 'Total Customers', value: dashboard.stats.customers || 0, icon: HiUsers, tone: 'navy' },
    { label: 'New Requests', value: quotationStats.new_count || 0, icon: HiDocumentText, tone: 'blue' },
    { label: 'Active Projects', value: dashboard.stats.activeRequests || 0, icon: HiClock, tone: 'amber' },
    { label: 'Completed Services', value: quotationStats.completed_count || 0, icon: HiCheckCircle, tone: 'green' },
    { label: 'Pending Quotations', value: quotationStats.pending_count || 0, icon: HiDocumentText, tone: 'amber' },
    { label: 'Unpaid Balances', value: '—', detail: 'Not tracked', icon: HiClock, tone: 'red' },
  ];
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#172033]">Dashboard</h1>
        <p className="text-[#64748B] mt-1">Welcome back! Here is an overview of your system.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 mb-8 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => <MetricCard key={stat.label} {...stat} />)}
      </div>

      <section aria-label="Request analytics" className="mb-8 grid gap-5 xl:grid-cols-[minmax(260px,.8fr)_minmax(0,1.4fr)]">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="font-bold text-[#172033]">Requests by status</h2>
            <p className="mt-1 text-xs text-[#64748B]">Current quotation distribution</p>
          </div>
          <div className="relative mx-auto h-56 max-w-xs">
            <Doughnut data={statusChart} options={{ ...chartOptions, plugins: { ...chartOptions.plugins, legend: { position: 'bottom', labels: { color: '#526782', usePointStyle: true, boxWidth: 8, padding: 14 } } } }} aria-label="Requests by status chart" />
          </div>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="font-bold text-[#172033]">Monthly requests</h2>
            <p className="mt-1 text-xs text-[#64748B]">Recent activity by month</p>
          </div>
          {monthlyChart.labels.length ? (
            <div className="h-56">
              <Bar data={monthlyChart} options={{ ...chartOptions, plugins: { ...chartOptions.plugins, legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#64748B' } }, y: { beginAtZero: true, ticks: { precision: 0, color: '#64748B' }, grid: { color: '#E8EEF5' } } } }} aria-label="Monthly requests bar chart" />
            </div>
          ) : (
            <div className="grid h-56 place-items-center rounded-lg bg-[#F5F7FB] text-sm text-[#64748B]">Monthly data is not available yet.</div>
          )}
        </div>
      </section>

      {/* Recent Quotations Table */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
        <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#172033]">Recent Quotations</h2>
          <a href="/admin/quotations" className="text-sm text-[#173A9B] font-medium hover:underline">View All</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5F7FB] text-[#172033]">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">ID</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Customer</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Service</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Department</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Date</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {dashboard.recentQuotations.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-[#173A9B]">{q.request_number || q.reference_code}</td>
                  <td className="px-6 py-4 text-sm text-[#172033]">{q.customer_name}</td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{q.specific_service || q.service_name}</td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{q.department_name}</td>
                  <td className="px-6 py-4"><StatusBadge status={q.status} /></td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{new Date(q.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4"><button type="button" onClick={() => viewQuotation(q)} title="View quotation" aria-label={`View quotation ${q.request_number || q.reference_code}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {selectedRecord && <RecordViewer {...selectedRecord} onClose={() => setSelectedRecord(null)} />}
    </div>
  );
}
