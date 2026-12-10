import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { HiEye, HiMagnifyingGlass, HiPlus, HiUserGroup } from 'react-icons/hi2';
import StatusBadge from '../../components/ui/StatusBadge';
import RecordViewer from '../../components/ui/RecordViewer';
import MetricCard from '../../components/ui/MetricCard';
import api from '../../utils/api';
import { STAFF_ROLE_LABELS } from '../../config/staffRoles';

const emptyForm = { name: '', email: '', phone: '', password: '', role: 'customer' };
const assignableRoles = ['customer', 'customer_support', 'marketing', 'developer', 'super_admin'];

export default function Users() {
  const { user: currentUser } = useAuth();
  const isSuperAdmin = currentUser?.role === 'super_admin';
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ total: 0, customers: 0, staff: 0, inactive: 0 });
  const [filters, setFilters] = useState({ search: '', role: 'all', status: 'all' });
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedRecord, setSelectedRecord] = useState(null);

  const loadUsers = () => api.get('/admin/users', { params: filters }).then((response) => { setUsers(response.data.users); setStats(response.data.stats); }).catch((error) => setMessage(error.response?.data?.message || 'Unable to load users.'));
  useEffect(() => { loadUsers(); }, [filters]);

  const createUser = async (event) => {
    event.preventDefault();
    try { await api.post('/admin/users', form); setForm(emptyForm); setShowForm(false); setMessage('User created successfully.'); loadUsers(); } catch (error) { setMessage(error.response?.data?.message || 'Unable to create user.'); }
  };
  const updateUser = async (id, field, value) => {
    try { await api.patch(`/admin/users/${id}`, { [field]: value }); setMessage('User updated successfully.'); loadUsers(); } catch (error) { setMessage(error.response?.data?.message || 'Unable to update user.'); }
  };
  const resetPassword = async (id) => {
    const password = window.prompt('Enter a new password (minimum 8 characters):');
    if (!password) return;
    try { await api.post(`/admin/users/${id}/reset-password`, { password }); setMessage('Password reset successfully.'); } catch (error) { setMessage(error.response?.data?.message || 'Unable to reset password.'); }
  };

  const viewUser = async (user) => {
    try {
      const { data } = await api.get(`/admin/users/${user.id}`);
      setSelectedRecord({ record: data.user, title: 'User record', type: 'user' });
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load user details.');
    }
  };

  return <div className="p-6 lg:p-8"><div className="mb-8 flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wide text-[#0879C9]">Administration</p><h1 className="mt-1 text-2xl font-bold text-[#172033]">Users & Roles</h1><p className="mt-1 text-[#64748B]">Create users, assign roles, control access and reset credentials.</p></div><button type="button" onClick={() => setShowForm(!showForm)} className="action"><HiPlus size={18} /> Add user</button></div>{message && <p className="mb-5 rounded-lg bg-blue-50 px-4 py-3 text-sm text-[#173A9B]">{message}</p>}
    {showForm && <form onSubmit={createUser} className="mb-6 rounded-xl border border-[#E2E8F0] bg-white p-6"><h2 className="mb-2 text-lg font-bold text-[#172033]">Create user account</h2><p className="mb-5 text-sm leading-6 text-[#64748B]">Ubufasha bw'abakiriya: ubutumwa, abakiriya n'ibisabwa serivisi. Kwamamaza: amakuru, amafoto na serivisi z'urubuga. Utegura porogaramu: serivisi n'igenamiterere ry'urubuga. Umuyobozi Mukuru: uburenganzira bwose.</p><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Full name" className="input" /><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="Email" className="input" /><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="input" /><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength="8" placeholder="Temporary password" className="input" /><select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="input">{assignableRoles.map((role) => <option key={role} value={role}>{STAFF_ROLE_LABELS[role]}</option>)}</select></div><button className="action mt-5">Create account</button></form>}
    <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-5">{[
      { label: 'Total users', value: stats.total, tone: 'navy' },
      { label: 'Customers', value: stats.customers, tone: 'blue' },
      { label: 'Staff', value: stats.staff, tone: 'green' },
      { label: 'Inactive', value: stats.inactive, tone: 'red' },
    ].map((item) => <MetricCard key={item.label} {...item} />)}</div>
    <div className="mb-5 flex flex-wrap gap-3"><div className="relative min-w-64 flex-1"><HiMagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" /><input value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} placeholder="Search name, email or phone" className="input pl-10" /></div><select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })} className="input w-auto"><option value="all">Dhammaan roles</option>{['customer', 'customer_support', 'marketing', 'developer', 'admin', 'super_admin'].map((role) => <option key={role} value={role}>{STAFF_ROLE_LABELS[role]}</option>)}</select><select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })} className="input w-auto"><option value="all">All status</option><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white"><table className="w-full text-left"><thead className="bg-[#F5F7FB] text-xs uppercase text-[#172033]"><tr>{['User', 'Phone', 'Role', 'Status', 'Joined', 'Actions'].map((head) => <th key={head} className="px-5 py-4">{head}</th>)}</tr></thead><tbody className="divide-y divide-[#E2E8F0]">{users.map((user) => <tr key={user.id} className="hover:bg-slate-50"><td className="px-5 py-4"><p className="font-medium text-[#172033]">{user.name}</p><p className="text-xs text-[#64748B]">{user.email}</p></td><td className="px-5 py-4 text-sm text-[#64748B]">{user.phone || '-'}</td>    <td className="px-5 py-4"><select value={user.role} disabled={user.role === 'super_admin' && !isSuperAdmin} onChange={(e) => updateUser(user.id, 'role', e.target.value)} className="input w-auto py-2 text-xs">{user.role === 'admin' && <option value="admin">{STAFF_ROLE_LABELS.admin}</option>}{assignableRoles.map((role) => <option key={role} value={role}>{STAFF_ROLE_LABELS[role]}</option>)}</select></td><td className="px-5 py-4"><button type="button" disabled={user.role === 'super_admin' && !isSuperAdmin} onClick={() => updateUser(user.id, 'status', user.status === 'active' ? 'inactive' : 'active')}><StatusBadge status={user.status} label={user.status} /></button></td><td className="px-5 py-4 text-sm text-[#64748B]">{new Date(user.created_at).toLocaleDateString()}</td><td className="px-5 py-4"><div className="flex items-center gap-2"><button type="button" onClick={() => viewUser(user)} title="View user record" aria-label={`View ${user.name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button><button type="button" disabled={user.role === 'super_admin' && !isSuperAdmin} onClick={() => resetPassword(user.id)} className="text-xs font-semibold text-[#0879C9] hover:underline">Reset password</button></div></td></tr>)}{!users.length && <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-[#64748B]"><HiUserGroup size={34} className="mx-auto mb-2 text-[#0879C9]" />No users found.</td></tr>}</tbody></table></div>{selectedRecord && <RecordViewer {...selectedRecord} onClose={() => setSelectedRecord(null)} />}</div>;
}
