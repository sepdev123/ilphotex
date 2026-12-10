import { useEffect, useState } from 'react';
import { HiEye } from 'react-icons/hi2';
import StatusBadge from '../../components/ui/StatusBadge';
import RecordViewer from '../../components/ui/RecordViewer';
import api from '../../utils/api';

export default function Quotations() {
  const [filter, setFilter] = useState('all');
  const [quotations, setQuotations] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/quotations', { params: { status: filter } })
      .then((response) => setQuotations(response.data.quotations))
      .catch(() => setQuotations([]));
  }, [filter]);

  const updateStatus = async (id, status) => {
    await api.patch(`/quotations/${id}/status`, { status });
    setQuotations((current) => current.map((quotation) => quotation.id === id ? { ...quotation, status } : quotation));
  };

  const viewQuotation = async (quotation) => {
    setError('');
    try {
      const { data } = await api.get(`/quotations/${quotation.id}`);
      setSelectedRecord({ record: data.quotation, title: 'Quotation record', type: 'quotation' });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load quotation details.');
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#172033]">Quotations</h1>
          <p className="text-[#64748B] mt-1">Manage customer quotation requests.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'new', 'under_review', 'quotation_sent', 'approved', 'rejected', 'completed'].map((s) => (
            <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === s ? 'bg-[#173A9B] text-white' : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F5F7FB]'}`}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>
      {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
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
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {quotations.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-[#173A9B]">{q.request_number || q.reference_code}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-[#172033] font-medium">{q.customer_name}</p>
                    <p className="text-xs text-[#64748B]">{q.customer_email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{q.specific_service || q.service_name}</td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{q.department_name}</td>
                  <td className="px-6 py-4"><StatusBadge status={q.status} /></td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{new Date(q.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button type="button" onClick={() => viewQuotation(q)} title="View quotation record" aria-label={`View quotation ${q.request_number || q.reference_code}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button>
                      <button onClick={() => updateStatus(q.id, 'approved')} className="text-xs font-medium text-[#16A34A] hover:underline">Approve</button>
                      <button onClick={() => updateStatus(q.id, 'rejected')} className="text-xs font-medium text-[#DC2626] hover:underline">Reject</button>
                    </div>
                  </td>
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
