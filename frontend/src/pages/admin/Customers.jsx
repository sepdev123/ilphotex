import { HiEye, HiMagnifyingGlass, HiPlus } from 'react-icons/hi2';
import { useEffect, useState } from 'react';
import api from '../../utils/api';
import RecordViewer from '../../components/ui/RecordViewer';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/customers', { params: { search } })
      .then((response) => setCustomers(response.data.customers))
      .catch(() => setCustomers([]));
  }, [search]);

  const viewCustomer = async (customer) => {
    setError('');
    try {
      const { data } = await api.get(`/customers/${customer.id}`);
      setSelectedRecord({
        record: { ...data.customer, quotation_history: data.quotations || [] },
        title: 'Customer record',
        type: 'customer',
      });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load customer details.');
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#172033]">Customers</h1>
          <p className="text-[#64748B] mt-1">Manage your customer relationships.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <HiMagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} className="pl-10 pr-4 py-2.5 rounded-lg border border-[#E2E8F0] text-sm text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none" placeholder="Search customers..." />
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-[#0879C9] px-5 py-2.5 text-white font-medium hover:bg-[#0879C9]/90 transition-colors">
            <HiPlus size={18} /> Add Customer
          </button>
        </div>
      </div>
      {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5F7FB] text-[#172033]">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Customer</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Phone</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Department</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Requests</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Joined</th>
                <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm text-[#172033] font-medium">{c.name}</p>
                    <p className="text-xs text-[#64748B]">{c.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{c.phone}</td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{c.department || '—'}</td>
                  <td className="px-6 py-4 text-sm text-[#172033] font-medium">{c.total_quotations}</td>
                  <td className="px-6 py-4 text-sm text-[#64748B]">{new Date(c.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button type="button" onClick={() => viewCustomer(c)} title="View customer record" aria-label={`View ${c.name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button>
                      <button className="text-xs font-medium text-[#64748B] hover:underline">Edit</button>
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
