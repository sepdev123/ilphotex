import { useEffect, useState } from 'react';
import { HiChatBubbleLeftRight, HiCheck } from 'react-icons/hi2';
import api from '../../utils/api';
import MessageAttachment from '../../components/ui/MessageAttachment';
import FloatingChatWidget from '../../components/ui/FloatingChatWidget';
import MetricCard from '../../components/ui/MetricCard';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');
  const [stats, setStats] = useState({ unread: 0, open_count: 0, awaiting_reply: 0, resolved: 0 });
  const [message, setMessage] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);

  const load = () => api.get('/messages', { params: { status: filter } }).then((response) => { setMessages(response.data.messages); setStats(response.data.stats); }).catch((error) => setMessage(error.response?.data?.message || 'Unable to load messages.'));
  useEffect(() => { load(); api.get('/customers').then((response) => setCustomers(response.data.customers)).catch(() => setCustomers([])); }, [filter]);

  const send = async (event) => { event.preventDefault(); if (!selectedCustomer || (!text.trim() && !attachment)) return; try { const payload = new FormData(); payload.append('customer_id', selectedCustomer); payload.append('message', text); if (attachment) payload.append('attachment', attachment); await api.post('/messages', payload, { headers: { 'Content-Type': 'multipart/form-data' } }); setText(''); setAttachment(null); setMessage('Message sent.'); load(); } catch (error) { setMessage(error.response?.data?.message || 'Unable to send message.'); } };
  const resolve = async (id) => { try { await api.patch(`/messages/${id}/resolve`); load(); } catch { setMessage('Unable to resolve conversation.'); } };
  const read = async (id) => { try { await api.patch(`/messages/${id}/read`); load(); } catch { setMessage('Unable to mark message as read.'); } };

  const conversations = messages.reduce((groups, item) => { groups[item.customer_id] = [...(groups[item.customer_id] || []), item]; return groups; }, {});
  return <div className="p-6 lg:p-8"><div className="mb-8 flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wide text-[#0879C9]">Communication</p><h1 className="mt-1 text-2xl font-bold text-[#172033]">Messages</h1><p className="mt-1 text-[#64748B]">Keep customer conversations and request comments together for clear follow-up.</p></div><button type="button" onClick={() => { if (!selectedCustomer && customers[0]) setSelectedCustomer(String(customers[0].id)); setChatOpen(true); }} className="action"><HiChatBubbleLeftRight size={18} /> New message</button></div>{message && <p className="mb-5 rounded-lg bg-blue-50 px-4 py-3 text-sm text-[#173A9B]">{message}</p>}
    <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{[
      { label: 'Unread', value: stats.unread, tone: 'red' },
      { label: 'Open conversations', value: stats.open_count, tone: 'blue' },
      { label: 'Awaiting reply', value: stats.awaiting_reply, tone: 'amber' },
      { label: 'Resolved', value: stats.resolved, tone: 'green' },
    ].map((item) => <MetricCard key={item.label} {...item} />)}</div>
    <div className="mb-5 flex gap-2">{['all', 'unread', 'open', 'resolved'].map((value) => <button key={value} type="button" onClick={() => setFilter(value)} className={`rounded-lg px-4 py-2 text-sm font-medium ${filter === value ? 'bg-[#173A9B] text-white' : 'border border-[#E2E8F0] bg-white text-[#64748B]'}`}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div>
    <div className="grid gap-5 lg:grid-cols-2">{Object.values(conversations).map((conversation) => { const latest = conversation[conversation.length - 1]; return <section key={latest.customer_id} className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"><div className="border-b border-[#E2E8F0] bg-[#F5F7FB] px-5 py-4"><h2 className="font-bold text-[#172033]">{latest.customer_name}</h2><p className="text-xs text-[#64748B]">{latest.customer_email}</p></div><div className="max-h-96 space-y-3 overflow-y-auto p-5">{conversation.map((item) => { const outgoing = ['admin', 'super_admin'].includes(item.sender_role); return <div key={item.id} className={`flex ${outgoing ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${outgoing ? 'bg-[#173A9B] text-white' : 'bg-[#F1F5F9] text-[#172033]'}`}>{item.message && <p className="whitespace-pre-wrap">{item.message}</p>}<MessageAttachment path={item.attachment_path} name={item.attachment_name} type={item.attachment_type} outgoing={outgoing} /><p className={`mt-2 text-[11px] ${outgoing ? 'text-white/70' : 'text-[#64748B]'}`}>{new Date(item.created_at).toLocaleString()}</p></div></div>; })}</div><div className="flex items-center justify-between border-t border-[#E2E8F0] px-5 py-3">{latest.resolved_at ? <span className="text-xs text-[#64748B]">Resolved</span> : <button type="button" onClick={() => resolve(latest.id)} className="text-xs font-semibold text-[#173A9B] hover:underline">Mark resolved</button>}{!latest.read_at && !['admin', 'super_admin'].includes(latest.sender_role) && <button type="button" onClick={() => read(latest.id)} className="inline-flex items-center gap-1 text-xs font-semibold text-[#0879C9]"><HiCheck size={15} /> Mark read</button>}</div></section>; })}{!messages.length && <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center text-sm text-[#64748B]"><HiChatBubbleLeftRight size={35} className="mx-auto mb-2 text-[#0879C9]" />No messages found.</div>}</div>
    <FloatingChatWidget messages={selectedCustomer ? (conversations[selectedCustomer] || []) : []} value={text} onChange={setText} onSubmit={send} attachment={attachment} onAttachment={setAttachment} onRemoveAttachment={() => setAttachment(null)} open={chatOpen} onOpenChange={setChatOpen} outgoingRole="admin" title="Customer Support" subtitle={selectedCustomer ? `Chat with ${customers.find((customer) => String(customer.id) === String(selectedCustomer))?.name || 'customer'}` : 'Select a customer to start'} headerExtra={<select value={selectedCustomer} onChange={(event) => setSelectedCustomer(event.target.value)} className="min-h-10 w-full rounded-lg border border-white/20 bg-white/15 px-3 text-sm font-semibold text-white outline-none"><option value="" className="text-[#172033]">Select customer</option>{customers.map((customer) => <option key={customer.id} value={customer.id} className="text-[#172033]">{customer.name} · {customer.email}</option>)}</select>} />
  </div>;
}
