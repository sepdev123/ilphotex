import { Link, useParams } from 'react-router-dom';
import {
  HiArrowLeft,
  HiChartBarSquare,
  HiClipboardDocumentList,
  HiCog6Tooth,
  HiDocumentText,
  HiTruck,
  HiUsers,
} from 'react-icons/hi2';

const modules = {
  requests: {
    title: 'Service Requests',
    description: 'Review, search, assign and move customer requests through the service workflow.',
    icon: HiClipboardDocumentList,
    metrics: ['New requests', 'Under review', 'Need more info', 'Active requests'],
    actions: ['Search requests', 'Filter by status', 'Assign to staff', 'Review attachments'],
  },
  services: {
    title: 'Services & Categories',
    description: 'Manage Education, ICT, Transport and Business categories, services, pricing and availability.',
    icon: HiClipboardDocumentList,
    metrics: ['Categories', 'Active services', 'Pricing rules', 'Unavailable'],
    actions: ['Add service', 'Edit category', 'Set availability', 'Set estimated duration'],
  },
  orders: {
    title: 'Orders & Projects',
    description: 'Track approved work, assigned staff, milestones, deadlines and progress percentage.',
    icon: HiClipboardDocumentList,
    metrics: ['Approved orders', 'Active projects', 'Due this week', 'Completed'],
    actions: ['Create order', 'Assign project', 'Add milestone', 'Update progress'],
  },
  transport: {
    title: 'Transport Management',
    description: 'Coordinate vehicles, drivers, bookings, routes, passengers, cargo and trip status.',
    icon: HiTruck,
    metrics: ['Vehicles', 'Available drivers', 'Open bookings', 'Trips today'],
    actions: ['Register vehicle', 'Add driver', 'Create booking', 'Assign trip'],
  },
  deliveries: {
    title: 'Delivery Management',
    description: 'Manage delivery numbers, pickup and drop-off addresses, assignees and proof of delivery.',
    icon: HiTruck,
    metrics: ['Pending deliveries', 'Dispatched', 'Delivered', 'Proofs uploaded'],
    actions: ['New delivery', 'Assign delivery', 'Update status', 'View proof'],
  },
  finance: {
    title: 'Finance',
    description: 'Keep invoices, payments, balances, references and financial summaries organized.',
    icon: HiDocumentText,
    metrics: ['Total invoiced', 'Paid', 'Outstanding', 'Overdue'],
    actions: ['Create invoice', 'Record payment', 'View balances', 'Financial summary'],
  },
  messages: {
    title: 'Messages',
    description: 'Keep customer conversations and request comments together for clear follow-up.',
    icon: HiDocumentText,
    metrics: ['Unread', 'Open conversations', 'Awaiting reply', 'Resolved'],
    actions: ['View messages', 'Reply to customer', 'Link to request', 'Mark resolved'],
  },
  notifications: {
    title: 'Notifications',
    description: 'Monitor customer and staff updates for requests, quotations, payments and delivery.',
    icon: HiDocumentText,
    metrics: ['Today', 'Unread', 'Customer alerts', 'Staff alerts'],
    actions: ['View notifications', 'Send update', 'Notification settings', 'Mark all read'],
  },
  users: {
    title: 'Users & Roles',
    description: 'Create staff accounts, assign roles, manage permissions and deactivate access securely.',
    icon: HiUsers,
    metrics: ['Total users', 'Customers', 'Staff', 'Inactive'],
    actions: ['Add user', 'Manage roles', 'Reset access', 'Deactivate account'],
  },
  'audit-logs': {
    title: 'Audit Logs',
    description: 'Review important actions performed in the system for accountability and security.',
    icon: HiChartBarSquare,
    metrics: ['Today', 'This week', 'Admin actions', 'Security events'],
    actions: ['Search logs', 'Filter by user', 'Filter by action', 'Export logs'],
  },
};

export default function AdminModule() {
  const { module } = useParams();
  const current = modules[module] || modules.requests;
  const Icon = current.icon;

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link to="/admin" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#0879C9] hover:underline"><HiArrowLeft size={17} /> Dashboard</Link>
          <div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-xl bg-[#173A9B] text-white"><Icon size={24} /></div><div><h1 className="text-2xl font-bold text-[#172033]">{current.title}</h1><p className="mt-1 text-[#64748B]">{current.description}</p></div></div>
        </div>
        <button type="button" className="inline-flex items-center gap-2 rounded-lg bg-[#173A9B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#12004A]">{current.actions[0]}</button>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {current.metrics.map((metric) => <div key={metric} className="rounded-xl border border-[#E2E8F0] bg-white p-5"><p className="text-2xl font-bold text-[#12004A]">0</p><p className="mt-1 text-sm text-[#64748B]">{metric}</p></div>)}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-6"><div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4"><div><h2 className="text-lg font-bold text-[#172033]">{current.title} workspace</h2><p className="mt-1 text-sm text-[#64748B]">Records and actions for this module will appear here.</p></div><HiCog6Tooth size={22} className="text-[#64748B]" /></div><div className="grid min-h-48 place-items-center py-10 text-center"><div><Icon size={38} className="mx-auto mb-3 text-[#0879C9]" /><p className="font-semibold text-[#172033]">No records to display</p><p className="mt-1 text-sm text-[#64748B]">Connect records to start managing this module.</p></div></div></section>
        <aside className="rounded-xl border border-[#E2E8F0] bg-white p-6"><h2 className="text-lg font-bold text-[#172033]">Quick actions</h2><div className="mt-4 space-y-2">{current.actions.map((action) => <button key={action} type="button" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-left text-sm font-medium text-[#173A9B] hover:border-[#0879C9] hover:bg-[#F5F7FB]">{action}</button>)}</div></aside>
      </div>
    </div>
  );
}
