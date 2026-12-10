import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { HiBell, HiChatBubbleLeftRight, HiCheckCircle, HiClock, HiDocumentText, HiEye, HiFolder, HiPlus, HiTruck, HiUserCircle } from 'react-icons/hi2';
import StatusBadge from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import ChatComposer from '../../components/ui/ChatComposer';
import AccountMenu from '../../components/ui/AccountMenu';
import MessageAttachment from '../../components/ui/MessageAttachment';
import FloatingChatWidget from '../../components/ui/FloatingChatWidget';
import ProfileSettings from '../../components/ui/ProfileSettings';
import RecordViewer from '../../components/ui/RecordViewer';
import MetricCard from '../../components/ui/MetricCard';

export default function Portal() {
  const { isAuthenticated, isAdmin, loading, user, logout } = useAuth();
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [profile, setProfile] = useState({ name: '', email: '', phone: '' });
  const [notifications, setNotifications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [messageDraft, setMessageDraft] = useState('');
  const [messageAttachment, setMessageAttachment] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [quotationMessage, setQuotationMessage] = useState('');

  useEffect(() => {
    if (!isAuthenticated || isAdmin) return;
    api.get('/quotations/mine')
      .then((response) => setRequests(response.data.quotations))
      .catch(() => setError('Unable to load your requests. Please try again.'));
    api.get('/customers/profile')
      .then((response) => setProfile(response.data.customer))
      .catch(() => setProfile({ name: '', email: '', phone: '' }));
    api.get('/customers/notifications')
      .then((response) => setNotifications(response.data.notifications))
      .catch(() => setNotifications([]));
    api.get('/messages/mine')
      .then((response) => setMessages(response.data.messages))
      .catch(() => setMessages([]));
  }, [isAuthenticated, isAdmin]);

  useEffect(() => {
    if (!isAuthenticated || isAdmin) return undefined;
    const loadNotifications = () => api.get('/customers/notifications').then((response) => setNotifications(response.data.notifications)).catch(() => { });
    const timer = window.setInterval(loadNotifications, 60000);
    return () => window.clearInterval(timer);
  }, [isAuthenticated, isAdmin]);

  if (loading) return <div className="min-h-screen grid place-items-center bg-[#F5F7FB]">Loading...</div>;
  if (!isAuthenticated || isAdmin) return <Navigate to="/login" replace />;

  const visibleRequests = filter === 'all' ? requests : requests.filter((request) => request.status === filter);
  const activeCount = requests.filter((request) => !['completed', 'cancelled', 'rejected'].includes(request.status)).length;
  const completedCount = requests.filter((request) => request.status === 'completed').length;
  const sectionItems = [
    { id: 'dashboard', label: 'Dashboard', icon: HiDocumentText },
    { id: 'requests', label: 'My Requests', icon: HiDocumentText },
    { id: 'quotations', label: 'Quotations', icon: HiFolder },
    { id: 'orders', label: 'Orders / Projects', icon: HiClock },
    { id: 'finance', label: 'Invoices & Payments', icon: HiDocumentText },
    { id: 'documents', label: 'Documents', icon: HiFolder },
    { id: 'notifications', label: 'Notifications', icon: HiBell },
    { id: 'profile', label: 'Profile', icon: HiUserCircle },
    { id: 'feedback', label: 'Feedback', icon: HiCheckCircle },
    { id: 'transport-booking', label: 'Transport Booking', icon: HiTruck },
  ];
  const quotations = requests.filter((request) => ['quotation_preparing', 'quotation_sent', 'approved', 'rejected'].includes(request.status));
  const orders = requests.filter((request) => ['approved', 'in_progress', 'ready', 'dispatched', 'delivered', 'completed'].includes(request.status));
  const documents = requests.filter((request) => request.attachment_path);
  const markNotificationRead = async (id) => {
    try { await api.patch(`/customers/notifications/${id}/read`); setNotifications((current) => current.map((notification) => notification.id === id ? { ...notification, read_at: new Date().toISOString() } : notification)); } catch { setError('Unable to update notification.'); }
  };
  const sendMessage = async (event) => {
    event.preventDefault();
    if (!messageDraft.trim() && !messageAttachment) return;
    try {
      const payload = new FormData();
      payload.append('message', messageDraft);
      if (messageAttachment) payload.append('attachment', messageAttachment);
      await api.post('/messages/mine', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMessageDraft('');
      setMessageAttachment(null);
      const response = await api.get('/messages/mine');
      setMessages(response.data.messages);
    } catch { setError('Unable to send message.'); }
  };

  const decideQuotation = async (decision) => {
    try {
      const response = await api.patch(`/quotations/${selectedQuotation.id}/customer-decision`, { decision });
      setRequests((current) => current.map((request) => request.id === selectedQuotation.id ? { ...request, status: response.data.status } : request));
      setSelectedQuotation(null);
      setQuotationMessage(`Quotation ${decision} successfully.`);
    } catch (decisionError) {
      setQuotationMessage(decisionError.response?.data?.message || 'Unable to update this quotation.');
    }
  };

  const EmptySection = ({ title, description }) => (
    <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center">
      <HiFolder size={38} className="mx-auto mb-3 text-[#0879C9]" />
      <h2 className="text-lg font-bold text-[#172033]">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#64748B]">{description}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F7FB] lg:flex">
      <aside className="w-full shrink-0 bg-[#12004A] text-white lg:min-h-screen lg:w-72">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 lg:block lg:px-6">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.jpg" alt="ILPHOTEX LTD Logo" className="h-10 w-10 rounded-xl object-contain" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
            <span className="text-lg font-bold tracking-wide">ILPHOTEX LTD</span>
          </Link>
          <span className="hidden text-xs text-white/60 lg:mt-2 lg:block">Customer Portal</span>
        </div>
        <div className="hidden border-b border-white/10 p-5 lg:block">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-[#0879C9] text-lg font-bold">{profile.name?.charAt(0)?.toUpperCase() || 'C'}</div>
            <div className="min-w-0"><p className="truncate font-semibold">{profile.name || 'Customer'}</p><p className="truncate text-xs text-white/60">{profile.email || 'Customer account'}</p></div>
          </div>
          <Link to="/quote" className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-[#0879C9] px-4 py-3 text-sm font-semibold hover:bg-[#0a8fe5]"><HiPlus size={18} /> New request</Link>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-4 py-3 lg:block lg:space-y-1 lg:px-3 lg:py-5">
          {sectionItems.map(({ id, label, icon: Icon, path }) => (
            path || id === 'transport-booking' ? <Link key={id} to={path || '/portal/transport-booking'} className="flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white lg:w-full"><Icon size={17} /> {label}</Link> : <button key={id} onClick={() => setActiveSection(id)} className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors lg:w-full ${activeSection === id ? 'bg-[#0879C9] text-white shadow-lg shadow-[#0879C9]/20' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={17} /> {label}
            </button>
          ))}
        </nav>
        <div className="hidden border-t border-white/10 p-4 text-xs text-white/50 lg:block">Quality Services. Reliable Solutions.</div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="-mx-4 -mt-8 mb-8 flex min-h-[76px] items-center justify-end bg-[#082B78] px-4 shadow-lg sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 lg:-mt-10">
            <AccountMenu user={profile.name ? { ...user, ...profile } : user} role={user?.role} notificationCount={notifications.filter((notification) => !notification.read_at).length} onNotificationClick={() => setActiveSection('notifications')} onLogout={logout} onSectionChange={(section) => section === 'messages' ? setChatOpen(true) : setActiveSection(section)} />
          </div>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-sm font-semibold uppercase tracking-wider text-[#0879C9]">Customer Portal</p><h1 className="mt-2 text-3xl font-bold text-[#172033]">Welcome, {profile.name || requests[0]?.customer_name || 'Customer'}</h1><p className="mt-2 text-[#64748B]">Manage your requests, quotations, projects, payments and documents in one place.</p></div>
            <Link to="/quote" className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#173A9B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#12004A]"><HiPlus size={18} /> New service request</Link>
          </div>

          {error && <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-[#DC2626]">{error}</p>}
          {activeSection === 'dashboard' && <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: 'All requests', value: requests.length, icon: HiDocumentText, tone: 'blue' },
              { label: 'Active work', value: activeCount, icon: HiClock, tone: 'amber' },
              { label: 'Completed', value: completedCount, icon: HiCheckCircle, tone: 'green' },
            ].map((item) => <MetricCard key={item.label} {...item} />)}
          </div>}
          {activeSection === 'quotations' && <div className="mb-8"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold text-[#172033]">My quotations</h2><p className="mt-1 text-sm text-[#64748B]">Review the request details and follow the quotation status.</p></div>{quotationMessage && <p className="rounded-lg bg-green-50 px-4 py-2 text-sm text-green-700">{quotationMessage}</p>}</div>{quotations.length ? <div className="grid gap-4 md:grid-cols-2">{quotations.map((quotation) => <button type="button" key={quotation.id} onClick={() => setSelectedQuotation(quotation)} className="rounded-xl border border-[#E2E8F0] bg-white p-5 text-left transition hover:border-[#0879C9] hover:shadow-md"><div className="flex items-start justify-between gap-3"><div><p className="font-semibold text-[#173A9B]">{quotation.request_number || quotation.reference_code}</p><p className="mt-1 text-sm font-medium text-[#172033]">{quotation.specific_service || quotation.service_name}</p></div><StatusBadge status={quotation.status} /></div><div className="mt-4 grid grid-cols-2 gap-3 text-xs"><div><span className="block text-[#64748B]">Department</span><span className="font-medium text-[#172033]">{quotation.department_name || 'Not specified'}</span></div><div><span className="block text-[#64748B]">Submitted</span><span className="font-medium text-[#172033]">{new Date(quotation.created_at).toLocaleDateString()}</span></div></div><span className="mt-5 block text-sm font-semibold text-[#0879C9]">View quotation details</span></button>)}</div> : <EmptySection title="No quotations yet" description="When our team prepares a quotation for one of your requests, it will appear here." />}</div>}
          {selectedQuotation && <div className="fixed inset-0 z-50 grid place-items-center bg-[#12004A]/60 p-4" role="presentation" onClick={() => setSelectedQuotation(null)}><div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="quotation-detail-title" onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5"><div><p className="text-sm font-semibold uppercase tracking-wide text-[#0879C9]">Quotation details</p><h2 id="quotation-detail-title" className="mt-1 text-xl font-bold text-[#172033]">{selectedQuotation.request_number || selectedQuotation.reference_code}</h2></div><button type="button" onClick={() => setSelectedQuotation(null)} className="text-2xl leading-none text-[#64748B]" aria-label="Close quotation details">&times;</button></div><div className="mt-5 flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold text-[#172033]">{selectedQuotation.specific_service || selectedQuotation.service_name}</p><p className="mt-1 text-sm text-[#64748B]">{selectedQuotation.department_name || 'Service request'}</p></div><StatusBadge status={selectedQuotation.status} /></div><div className="mt-6 grid gap-4 rounded-xl bg-[#F5F7FB] p-4 sm:grid-cols-2"><div><p className="text-xs uppercase text-[#64748B]">Quantity</p><p className="mt-1 font-semibold text-[#172033]">{selectedQuotation.quantity || 'Not specified'}</p></div><div><p className="text-xs uppercase text-[#64748B]">Budget</p><p className="mt-1 font-semibold text-[#172033]">{selectedQuotation.budget ? `${Number(selectedQuotation.budget).toLocaleString()} RWF` : 'Not specified'}</p></div><div><p className="text-xs uppercase text-[#64748B]">Start date</p><p className="mt-1 font-semibold text-[#172033]">{selectedQuotation.preferred_start_date || 'Not specified'}</p></div><div><p className="text-xs uppercase text-[#64748B]">Completion date</p><p className="mt-1 font-semibold text-[#172033]">{selectedQuotation.preferred_completion_date || 'Not specified'}</p></div></div><div className="mt-6"><h3 className="font-semibold text-[#172033]">Requirement description</h3><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#64748B]">{selectedQuotation.message}</p></div>{selectedQuotation.admin_notes && <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-4"><h3 className="font-semibold text-[#173A9B]">Message from ILPHOTEX</h3><p className="mt-1 text-sm leading-6 text-[#173A9B]">{selectedQuotation.admin_notes}</p></div>}{selectedQuotation.status === 'quotation_sent' && <div className="mt-6 flex flex-wrap justify-end gap-3"><button type="button" onClick={() => decideQuotation('rejected')} className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50">Reject quotation</button><button type="button" onClick={() => decideQuotation('approved')} className="rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700">Approve quotation</button></div>}</div></div>}
          {activeSection === 'orders' && <div className="mb-8"><h2 className="mb-4 text-lg font-bold text-[#172033]">My orders and projects</h2>{orders.length ? <div className="space-y-3">{orders.map((order) => <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-5"><div><p className="font-semibold text-[#173A9B]">{order.request_number || order.reference_code}</p><p className="mt-1 text-sm text-[#172033]">{order.specific_service || order.service_name}</p></div><StatusBadge status={order.status} /></div>)}</div> : <EmptySection title="No orders or projects yet" description="Approved requests will appear here while ILPHOTEX works on delivery or implementation." />}</div>}
          {activeSection === 'documents' && <div className="mb-8"><h2 className="mb-4 text-lg font-bold text-[#172033]">My documents</h2>{documents.length ? <div className="space-y-3">{documents.map((document) => <a key={document.id} href={document.attachment_path} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 hover:border-[#0879C9]"><span><span className="block font-semibold text-[#172033]">{document.request_number || document.reference_code}</span><span className="text-sm text-[#64748B]">Request attachment</span></span><span className="text-sm font-semibold text-[#0879C9]">Download</span></a>)}</div> : <EmptySection title="No documents yet" description="Documents attached to your service requests will be available here." />}</div>}
          {activeSection === 'notifications' && <div className="mb-8"><h2 className="mb-4 text-lg font-bold text-[#172033]">Notifications</h2>{notifications.length ? <div className="space-y-3">{notifications.map((notification) => <div key={notification.id} className={`rounded-xl border border-[#E2E8F0] bg-white p-5 ${notification.read_at ? '' : 'border-l-4 border-l-[#0879C9] bg-blue-50/30'}`}><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-semibold text-[#172033]">{notification.title}</h3><p className="mt-1 text-sm leading-6 text-[#64748B]">{notification.message}</p><p className="mt-2 text-xs text-[#94A3B8]">{new Date(notification.created_at).toLocaleString()}</p></div>{!notification.read_at && <button type="button" onClick={() => markNotificationRead(notification.id)} className="text-xs font-semibold text-[#173A9B] hover:underline">Mark read</button>}</div></div>)}</div> : <EmptySection title="No notifications yet" description="Updates about your requests, quotations and projects will appear here." />}</div>}
          {activeSection === 'messages' && <div className="mb-8 max-w-3xl rounded-[24px] border border-[#E2E8F0] bg-white p-5 shadow-sm"><div className="mb-4 flex items-center gap-3 border-b border-[#E2E8F0] pb-4"><div className="grid h-10 w-10 place-items-center rounded-full bg-[#173A9B] text-white"><HiChatBubbleLeftRight size={19} /></div><div><h2 className="font-bold text-[#172033]">Support from ILPHOTEX</h2><p className="text-xs text-[#16A34A]">Team conversation</p></div></div><div className="max-h-[26rem] space-y-3 overflow-y-auto py-2">{messages.map((item) => { const outgoing = item.sender_role === 'customer'; return <div key={item.id} className={`flex ${outgoing ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm ${outgoing ? 'bg-[#173A9B] text-white' : 'bg-[#F1F5F9] text-[#172033]'}`}>{item.message && <p className="whitespace-pre-wrap">{item.message}</p>}<MessageAttachment path={item.attachment_path} name={item.attachment_name} type={item.attachment_type} outgoing={outgoing} /><p className={`mt-2 text-[11px] ${outgoing ? 'text-white/70' : 'text-[#64748B]'}`}>{new Date(item.created_at).toLocaleString()}</p></div></div>; })}{!messages.length && <p className="py-8 text-center text-sm text-[#64748B]">Start a conversation with our support team.</p>}</div><div className="mt-4 border-t border-[#E2E8F0] pt-4"><ChatComposer value={messageDraft} onChange={setMessageDraft} onSubmit={sendMessage} attachment={messageAttachment} onAttachment={setMessageAttachment} onRemoveAttachment={() => setMessageAttachment(null)} /></div></div>}
          {['finance', 'feedback'].includes(activeSection) && <div className="mb-8"><EmptySection title={sectionItems.find((item) => item.id === activeSection)?.label} description={activeSection === 'finance' ? 'Invoices, payments and outstanding balances will appear here when finance records are created.' : 'After a service is completed, you will be able to rate it and leave feedback here.'} /></div>}
          {activeSection === 'profile' && <ProfileSettings profile={profile} setProfile={setProfile} />}
          {!['dashboard', 'requests'].includes(activeSection) ? null : <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#172033]">Request history</h2>
            <div className="flex flex-wrap gap-2">
              {['all', 'new', 'under_review', 'in_progress', 'completed'].map((status) => (
                <button key={status} onClick={() => setFilter(status)} className={`rounded-lg px-3 py-2 text-xs font-medium ${filter === status ? 'bg-[#173A9B] text-white' : 'border border-[#E2E8F0] bg-white text-[#64748B]'}`}>
                  {status === 'all' ? 'All' : status.replaceAll('_', ' ')}
                </button>
              ))}
            </div>
          </div>}
          {['dashboard', 'requests'].includes(activeSection) && <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            <div className="overflow-x-auto">
              <table className="customer-data-table">
                <thead className="bg-[#F5F7FB] text-left text-xs uppercase tracking-wider text-[#172033]">
                  <tr>
                    <th className="px-6 py-4">Request</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Submitted</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {visibleRequests.map((request) => (
                    <tr key={request.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm font-medium text-[#173A9B]">{request.request_number || request.reference_code}</td>
                      <td className="px-6 py-4 text-sm text-[#172033]">{request.specific_service || request.service_name}</td>
                      <td className="px-6 py-4 text-sm text-[#64748B]">{request.department_name || 'Not specified'}</td>
                      <td className="px-6 py-4"><StatusBadge status={request.status} label={request.status.replaceAll('_', ' ')} /></td>
                      <td className="px-6 py-4 text-sm text-[#64748B]">{new Date(request.created_at).toLocaleDateString()}</td>
                      <td className="px-6 py-4"><button type="button" onClick={() => setSelectedRecord({ record: request, title: 'My request', type: 'request' })} title="View request" aria-label={`View request ${request.request_number || request.reference_code}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6E1EF] text-[#1554A6] transition hover:bg-[#EAF5FF]"><HiEye size={18} /></button></td>
                    </tr>
                  ))}
                  {visibleRequests.length === 0 && (
                    <tr><td colSpan="6" className="px-6 py-12 text-center text-sm text-[#64748B]">You have not submitted any requests yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>}
        </div>
      </main>
      {selectedRecord && <RecordViewer {...selectedRecord} onClose={() => setSelectedRecord(null)} />}
      <FloatingChatWidget messages={messages} value={messageDraft} onChange={setMessageDraft} onSubmit={sendMessage} attachment={messageAttachment} onAttachment={setMessageAttachment} onRemoveAttachment={() => setMessageAttachment(null)} open={chatOpen} onOpenChange={setChatOpen} />
    </div>
  );
}
