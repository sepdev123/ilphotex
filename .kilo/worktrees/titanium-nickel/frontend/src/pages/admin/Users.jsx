import { useEffect, useState } from 'react';
import { HiMagnifyingGlass, HiPlus, HiUserGroup } from 'react-icons/hi2';
import StatusBadge from '../../components/ui/StatusBadge';
import api from '../../utils/api';

const emptyForm = { name: '', email: '', phone: '', password: '', role: 'customer' };

export default function Users() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ total: 0, customers: 0, staff: 0, inactive: 0 });
  const [filters, setFilters] = useState({ search: '', role: 'all', status: 'all' });
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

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

  return <div className="p-6 lg:p-8"><div className="mb-8 flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wide text-[#0879C9]">Administration</p><h1 className="mt-1 text-2xl font-bold text-[#172033]">Users & Roles</h1><p className="mt-1 text-[#64748B]">Create users, assign roles, control access and reset credentials.</p></div><button type="button" onClick={() => setShowForm(!showForm)} className="action"><HiPlus size={18} /> Add user</button></div>{message && <p className="mb-5 rounded-lg bg-blue-50 px-4 py-3 text-sm text-[#173A9B]">{message}</p>}
    {showForm && <form onSubmit={createUser} className="mb-6 rounded-xl border border-[#E2E8F0] bg-white p-6"><h2 className="mb-5 text-lg font-bold text-[#172033]">Create user account</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Full name" className="input" /><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="Email" className="input" /><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="input" /><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength="8" placeholder="Temporary password" className="input" /><select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="input"><option value="customer">Customer</option><option value="admin">Admin / Staff</option></select></div><button className="action mt-5">Create account</button></form>}
    <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{[['Total users', stats.total], ['Customers', stats.customers], ['Staff', stats.staff], ['Inactive', stats.inactive]].map(([label, value]) => <div key={label} className="rounded-xl border border-[#E2E8F0] bg-white p-5"><p className="text-2xl font-bold text-[#12004A]">{value || 0}</p><p className="mt-1 text-sm text-[#64748B]">{label}</p></div>)}</div>
    <div className="mb-5 flex flex-wrap gap-3"><div className="relative min-w-64 flex-1"><HiMagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" /><input value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} placeholder="Search name, email or phone" className="input pl-10" /></div><select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })} className="input w-auto"><option value="all">All roles</option><option value="customer">Customers</option><option value="admin">Staff / Admin</option></select><select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })} className="input w-auto"><option value="all">All status</option><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white"><table className="w-full text-left"><thead className="bg-[#F5F7FB] text-xs uppercase text-[#172033]"><tr>{['User', 'Phone', 'Role', 'Status', 'Joined', 'Actions'].map((head) => <th key={head} className="px-5 py-4">{head}</th>)}</tr></thead><tbody className="divide-y divide-[#E2E8F0]">{users.map((user) => <tr key={user.id} className="hover:bg-slate-50"><td className="px-5 py-4"><p className="font-medium text-[#172033]">{user.name}</p><p className="text-xs text-[#64748B]">{user.email}</p></td><td className="px-5 py-4 text-sm text-[#64748B]">{user.phone || '-'}</td><td className="px-5 py-4"><select value={user.role} onChange={(e) => updateUser(user.id, 'role', e.target.value)} className="input w-auto py-2 text-xs"><option value="customer">Customer</option><option value="admin">Admin / Staff</option></select></td><td className="px-5 py-4"><button type="button" onClick={() => updateUser(user.id, 'status', user.status === 'active' ? 'inactive' : 'active')}><StatusBadge status={user.status} label={user.status} /></button></td><td className="px-5 py-4 text-sm text-[#64748B]">{new Date(user.created_at).toLocaleDateString()}</td><td className="px-5 py-4"><button type="button" onClick={() => resetPassword(user.id)} className="text-xs font-semibold text-[#0879C9] hover:underline">Reset password</button></td></tr>)}{!users.length && <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-[#64748B]"><HiUserGroup size={34} className="mx-auto mb-2 text-[#0879C9]" />No users found.</td></tr>}</tbody></table></div></div>;
}
