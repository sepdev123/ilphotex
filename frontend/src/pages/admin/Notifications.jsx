import { useEffect, useState } from 'react';
import { HiBell, HiCheck, HiEye, HiPaperAirplane } from 'react-icons/hi2';
import api from '../../utils/api';
import RecordViewer from '../../components/ui/RecordViewer';
import MetricCard from '../../components/ui/MetricCard';

const initialForm = { user_id: '', title: '', message: '' };

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [stats, setStats] = useState({ total: 0, unread: 0, today: 0, customer_alerts: 0 });
  const [settings, setSettings] = useState([]);
  const [filter, setFilter] = useState({ unread: 'all', type: 'all' });
  const [form, setForm] = useState(initialForm);
  const [showComposer, setShowComposer] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedRecord, setSelectedRecord] = useState(null);

  const load = () => api.get('/admin/notifications', { params: filter }).then((response) => { setNotifications(response.data.notifications); setStats(response.data.stats); setSettings(response.data.settings); }).catch((error) => setMessage(error.response?.data?.message || 'Unable to load notifications.'));
  useEffect(() => { load(); api.get('/customers').then((response) => setCustomers(response.data.customers)).catch(() => setCustomers([])); }, [filter]);

  const send = async (event) => { event.preventDefault(); try { await api.post('/admin/notifications', form); setForm(initialForm); setShowComposer(false); setMessage('Notification sent successfully.'); load(); } catch (error) { setMessage(error.response?.data?.message || 'Unable to send notification.'); } };
  const markRead = async (id) => { try { await api.patch(`/admin/notifications/${id}/read`); load(); } catch { setMessage('Unable to mark notification as read.'); } };
  const markAllRead = async () => { try { await api.patch('/admin/notifications/read-all'); setMessage('All notifications marked as read.'); load(); } catch { setMessage('Unable to mark notifications as read.'); } };
  const toggleSetting = async (key, value) => { try { await api.patch(`/admin/notification-settings/${key}`, { enabled: !value }); load(); } catch { setMessage('Unable to update notification setting.'); } };
  const settingValue = (key) => settings.find((setting) => setting.setting_key === key)?.setting_value === '1';

  return <div className="p-6 lg:p-8"><div className="mb-8 flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wide text-[#0879C9]">Communication</p><h1 className="mt-1 text-2xl font-bold text-[#172033]">Notifications</h1><p className="mt-1 text-[#64748B]">Monitor customer and staff updates for requests, quotations, payments and delivery.</p></div><button type="button" onClick={() => setShowComposer(!showComposer)} className="action"><HiPaperAirplane size={18} /> Send update</button></div>{message && <p className="mb-5 rounded-lg bg-blue-50 px-4 py-3 text-sm text-[#173A9B]">{message}</p>}
    {showComposer && <form onSubmit={send} className="mb-6 rounded-xl border border-[#E2E8F0] bg-white p-6"><h2 className="mb-5 text-lg font-bold text-[#172033]">Send notification</h2><div className="grid gap-4 md:grid-cols-3"><select value={form.user_id} onChange={(e) => setForm({ ...form, user_id: e.target.value })} required className="input"><option value="">Select recipient</option>{customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.name} · {customer.email}</option>)}</select><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="Notification title" className="input" /><textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows="2" placeholder="Write your update" className="input" /></div><button className="action mt-4">Send notification</button></form>}
    <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{[
      { label: 'Today', value: stats.today, tone: 'blue' },
      { label: 'Unread', value: stats.unread, tone: 'amber' },
      { label: 'Customer alerts', value: stats.customer_alerts, tone: 'green' },
      { label: 'Total notifications', value: stats.total, tone: 'navy' },
    ].map((item) => <MetricCard key={item.label} {...item} />)}</div>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div className="flex gap-2"><select value={filter.unread} onChange={(e) => setFilter({ ...filter, unread: e.target.value })} className="input w-auto py-2"><option value="all">All notifications</option><option value="unread">Unread only</option></select><select value={filter.type} onChange={(e) => setFilter({ ...filter, type: e.target.value })} className="input w-auto py-2"><option value="all">All recipients</option><option value="customer">Customers</option><option value="staff">Staff</option></select></div><button type="button" onClick={markAllRead} className="inline-flex items-center gap-2 text-sm font-semibold text-[#0879C9] hover:underline"><HiCheck size={17} /> Mark all read</button></div>
    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white"><table className="w-full text-left"><thead className="bg-[#F5F7FB] text-xs uppercase text-[#172033]"><tr>{['Notification', 'Recipient', 'Type', 'Date', 'Status', 'Actions'].map((head) => <th key={head} className="px-5 py-4">{head}</th>)}</tr></thead><tbody className="divide-y divide-[#E2E8F0]">{notifications.map((notification) => <tr key={notification.id} className={notification.read_at ? '' : 'bg-blue-50/40'}><td className="max-w-md px-5 py-4"><p className="font-semibold text-[#172033]">{notification.title}</p><p className="mt-1 text-sm text-[#64748B]">{notification.message}</p></td><td className="px-5 py-4"><p className="text-sm font-medium text-[#172033]">{notification.recipient_name}</p><p className="text-xs text-[#64748B]">{notification.recipient_email}</p></td><td className="px-5 py-4 text-sm capitalize text-[#64748B]">{notification.recipient_role}</td><td className="px-5 py-4 text-sm text-[#64748B]">{new Date(notification.created_at).toLocaleString()}</td><td className="px-5 py-4 text-sm">{notification.read_at ? <span className="text-[#64748B]">Read</span> : <span className="font-semibold text-[#0879C9]">Unread</span>}</td><td className="px-5 py-4"><div className="flex items-center gap-2"><button type="button" onClick={() => setSelectedRecord({ record: notification, title: 'Notification record', type: 'notification' })} title="View notification" aria-label={`View ${notification.title}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button>{!notification.read_at && <button type="button" onClick={() => markRead(notification.id)} className="text-xs font-semibold text-[#173A9B] hover:underline">Mark read</button>}</div></td></tr>)}{!notifications.length && <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-[#64748B]"><HiBell size={34} className="mx-auto mb-2 text-[#0879C9]" />No notifications found.</td></tr>}</tbody></table></div>
    <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-6"><h2 className="text-lg font-bold text-[#172033]">Notification settings</h2><div className="mt-4 grid gap-3 sm:grid-cols-3">{[['email_notifications', 'Email notifications'], ['in_app_notifications', 'In-app notifications'], ['status_updates', 'Status updates']].map(([key, label]) => <label key={key} className="flex items-center justify-between rounded-lg border border-[#E2E8F0] p-4 text-sm font-medium text-[#172033]"><span>{label}</span><input type="checkbox" checked={settingValue(key)} onChange={() => toggleSetting(key, settingValue(key))} className="h-4 w-4 accent-[#173A9B]" /></label>)}</div></div>
    {selectedRecord && <RecordViewer {...selectedRecord} onClose={() => setSelectedRecord(null)} />}
  </div>;
}
