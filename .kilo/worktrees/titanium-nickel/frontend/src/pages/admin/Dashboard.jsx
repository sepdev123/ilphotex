import { useEffect, useState } from 'react';
import { HiDocumentText, HiUsers, HiCheckCircle, HiClock } from 'react-icons/hi2';
import StatusBadge from '../../components/ui/StatusBadge';
import api from '../../utils/api';

export default function Dashboard() {
  const [dashboard, setDashboard] = useState({ stats: { quotations: {}, customers: 0 }, recentQuotations: [] });

  useEffect(() => {
    api.get('/admin/dashboard').then((response) => setDashboard(response.data));
  }, []);

  const quotationStats = dashboard.stats.quotations;
  const stats = [
    { label: 'Total Customers', value: dashboard.stats.customers || 0, icon: HiUsers, color: 'bg-[#173A9B]' },
    { label: 'New Requests', value: quotationStats.new_count || 0, icon: HiDocumentText, color: 'bg-[#0879C9]' },
    { label: 'Active Projects', value: dashboard.stats.activeRequests || 0, icon: HiClock, color: 'bg-[#F59E0B]' },
    { label: 'Completed Services', value: quotationStats.completed_count || 0, icon: HiCheckCircle, color: 'bg-[#16A34A]' },
    { label: 'Pending Quotations', value: quotationStats.pending_count || 0, icon: HiDocumentText, color: 'bg-[#2563EB]' },
    { label: 'Unpaid Balances', value: '0 RWF', icon: HiClock, color: 'bg-[#DC2626]' },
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
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-[#E2E8F0] p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`h-12 w-12 rounded-xl ${stat.color} text-white grid place-items-center`}>
                  <Icon size={22} />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#12004A]">{stat.value}</p>
              <p className="text-[#64748B] text-sm mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
