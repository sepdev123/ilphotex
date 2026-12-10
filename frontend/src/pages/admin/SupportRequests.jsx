import { useCallback, useEffect, useState } from 'react';
import { HiArrowPath, HiPhone } from 'react-icons/hi2';
import api from '../../utils/api';

const statusLabels = {
  new: 'Bishya',
  contacted: 'Yaravugishijwe',
  resolved: 'Byarangiye',
};

export default function SupportRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadRequests = useCallback(async () => {
    try {
      const { data } = await api.get('/admin/support-requests');
      setError('');
      setRequests(data.requests);
    } catch (loadError) {
      setError(loadError.response?.data?.message || 'Ntibishobotse kubona ubusabe bw\'ubufasha.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRequests();
    const timer = window.setInterval(loadRequests, 60000);
    return () => window.clearInterval(timer);
  }, [loadRequests]);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    setNotice('');
    setError('');
    try {
      await api.patch(`/admin/support-requests/${id}`, { status });
      setNotice('Imiterere y\'ubusabe yahinduwe.');
      await loadRequests();
    } catch (updateError) {
      setError(updateError.response?.data?.message || 'Ntibishobotse guhindura imiterere y\'ubusabe.');
    } finally {
      setUpdatingId(null);
    }
  };

  const counts = requests.reduce((result, request) => {
    result[request.status] = (result[request.status] || 0) + 1;
    return result;
  }, {});

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#0879C9]">Ubufasha ku bakiriya</p>
          <h1 className="mt-1 text-2xl font-bold text-[#172033]">Ubusabe bw'ubufasha</h1>
          <p className="mt-1 text-[#64748B]">Hamagara umukiriya, hanyuma uhindure uko ubusabe buhagaze.</p>
        </div>
        <button type="button" onClick={loadRequests} className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#173A9B] hover:bg-slate-50"><HiArrowPath size={17} /> Cusboonaysii</button>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4"><p className="text-sm text-[#64748B]">Bishya</p><p className="mt-1 text-2xl font-black text-[#173A9B]">{counts.new || 0}</p></div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4"><p className="text-sm text-[#64748B]">La xiriiray</p><p className="mt-1 text-2xl font-black text-amber-600">{counts.contacted || 0}</p></div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4"><p className="text-sm text-[#64748B]">Dhammaystiran</p><p className="mt-1 text-2xl font-black text-emerald-600">{counts.resolved || 0}</p></div>
      </div>

      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {notice && <p role="status" className="mb-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</p>}
      {loading ? (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-10 text-center text-sm text-[#64748B]">Waa la soo rarayaa...</div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-[#F5F7FB] text-xs uppercase text-[#172033]"><tr><th className="px-5 py-4">Telefoni</th><th className="px-5 py-4">Ubusab</th><th className="px-5 py-4">Taariikh</th><th className="px-5 py-4">Xaalad</th></tr></thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {requests.map((request) => (
                <tr key={request.id} className="align-top hover:bg-slate-50">
                  <td className="px-5 py-4"><a href={`tel:${request.phone}`} className="inline-flex items-center gap-2 font-semibold text-[#1554A6] hover:underline"><HiPhone size={16} />{request.phone}</a></td>
                  <td className="max-w-xl whitespace-pre-wrap px-5 py-4 text-sm leading-6 text-[#334155]">{request.message}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-[#64748B]">{new Date(request.created_at).toLocaleString()}</td>
                  <td className="px-5 py-4"><select aria-label={`Xaaladda codsiga ${request.id}`} value={request.status} disabled={updatingId === request.id} onChange={(event) => updateStatus(request.id, event.target.value)} className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-semibold text-[#172033] disabled:opacity-60">{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></td>
                </tr>
              ))}
              {!requests.length && <tr><td colSpan="4" className="px-5 py-12 text-center text-sm text-[#64748B]">Weli ma jiro ubusabe bw'ubufasha.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
