import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  HiArrowLeft,
  HiChartBarSquare,
  HiClipboardDocumentList,
  HiCog6Tooth,
  HiDocumentText,
  HiTruck,
  HiUsers,
  HiXMark,
} from 'react-icons/hi2';
import MetricCard from '../../components/ui/MetricCard';
import api from '../../utils/api';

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
    actions: ['Create order', 'Assign project', 'Add milestone', 'Update milestone', 'Update progress'],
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

export default function AdminModule({ module: moduleProp }) {
  const { module: routeModule } = useParams();
  const module = moduleProp || routeModule;
  const current = modules[module] || modules.requests;
  const Icon = current.icon;
  const [departments, setDepartments] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [servicesError, setServicesError] = useState('');
  const [quickAction, setQuickAction] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [savingAction, setSavingAction] = useState(false);
  const [serviceForm, setServiceForm] = useState({ department_id: '', name: '', description: '' });
  const [categoryForm, setCategoryForm] = useState({ department_id: '', name: '', slug: '', description: '', color: '' });
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [availabilityValue, setAvailabilityValue] = useState('true');
  const [durationValue, setDurationValue] = useState('');
  const [orderData, setOrderData] = useState({ orders: [], projects: [], milestones: [], eligibleQuotations: [] });
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState('');
  const [orderActionForm, setOrderActionForm] = useState({
    quotation_id: '',
    order_id: '',
    project_id: '',
    milestone_id: '',
    name: '',
    start_date: '',
    due_date: '',
    title: '',
    description: '',
    progress_percent: '0',
    status: 'planned',
    milestone_status: 'planned',
  });

  const fetchDepartments = async () => {
    const { data } = await api.get('/admin/departments');
    return Promise.all((data.departments || []).map(async (department) => {
      const response = await api.get(`/admin/services/${department.id}`);
      return { ...department, services: response.data.services || [] };
    }));
  };

  const fetchOrderData = async () => {
    const { data } = await api.get('/admin/orders');
    return data;
  };

  useEffect(() => {
    if (module !== 'services') return undefined;
    let active = true;
    setServicesLoading(true);
    setServicesError('');
    fetchDepartments()
      .then((rows) => {
        if (active) setDepartments(rows);
        if (active && rows.length) setServiceForm((form) => ({ ...form, department_id: form.department_id || String(rows[0].id) }));
      })
      .catch((error) => {
        if (active) setServicesError(error.response?.data?.message || 'Unable to load service categories.');
      })
      .finally(() => {
        if (active) setServicesLoading(false);
      });
    return () => { active = false; };
  }, [module]);

  useEffect(() => {
    if (module !== 'orders') return undefined;
    let active = true;
    setOrdersLoading(true);
    setOrdersError('');
    fetchOrderData()
      .then((data) => { if (active) setOrderData(data); })
      .catch((error) => { if (active) setOrdersError(error.response?.data?.message || 'Unable to load orders and projects.'); })
      .finally(() => { if (active) setOrdersLoading(false); });
    return () => { active = false; };
  }, [module]);

  const serviceCount = departments.reduce((total, department) => total + department.services.length, 0);
  const unavailableCount = departments.reduce((total, department) => total + department.services.filter((service) => Number(service.is_available) === 0).length, 0);
  const activeServiceCount = serviceCount - unavailableCount;
  const services = departments.flatMap((department) => department.services.map((service) => ({ ...service, department_name: department.name })));
  const selectedDepartment = departments.find((department) => String(department.id) === String(categoryForm.department_id));
  const activeProjectCount = orderData.projects.filter((project) => ['planned', 'in_progress', 'review'].includes(project.status)).length;
  const completedProjectCount = orderData.projects.filter((project) => project.status === 'completed').length;
  const weekStart = new Date();
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const dueThisWeekCount = orderData.projects.filter((project) => {
    if (!project.due_date || ['completed', 'cancelled'].includes(project.status)) return false;
    const dueDate = new Date(`${String(project.due_date).slice(0, 10)}T00:00:00`);
    return dueDate >= weekStart && dueDate < weekEnd;
  }).length;

  const selectServiceSettings = (serviceId) => {
    setSelectedServiceId(serviceId);
    const service = services.find((item) => String(item.id) === serviceId);
    setAvailabilityValue(Number(service?.is_available ?? 1) === 0 ? 'false' : 'true');
    setDurationValue(service?.estimated_duration_minutes ? String(service.estimated_duration_minutes) : '');
  };

  const openQuickAction = (action) => {
    setQuickAction(action);
    setActionMessage('');
    if (module === 'orders') {
      const defaultProject = orderData.projects[0] || null;
      const defaultProjectMilestones = defaultProject ? orderData.milestones.filter((item) => Number(item.project_id) === Number(defaultProject.id)) : [];
      const defaultMilestone = defaultProjectMilestones[0] || null;
      setOrderActionForm({
        quotation_id: String(orderData.eligibleQuotations[0]?.id || ''),
        order_id: String(orderData.orders[0]?.id || ''),
        project_id: String(defaultProject?.id || ''),
        milestone_id: String(defaultMilestone?.id || ''),
        name: '',
        start_date: defaultProject?.start_date ? String(defaultProject.start_date).slice(0, 10) : '',
        due_date: defaultProject?.due_date ? String(defaultProject.due_date).slice(0, 10) : '',
        title: defaultMilestone?.title || '',
        description: defaultMilestone?.description || '',
        progress_percent: String(defaultProject?.progress_percent ?? 0),
        status: defaultProject?.status || 'planned',
        milestone_status: defaultMilestone?.status || 'planned',
      });
      return;
    }
    if (action === 'Edit category' && departments.length) {
      const department = departments[0];
      setCategoryForm({ department_id: String(department.id), name: department.name || '', slug: department.slug || '', description: department.description || '', color: department.color || '' });
    }
    if (action === 'Add service' && departments.length) {
      setServiceForm((form) => ({ ...form, department_id: form.department_id || String(departments[0].id) }));
    }
    if (action === 'Set availability' || action === 'Set estimated duration') {
      setAvailabilityValue('true');
      setDurationValue('');
      selectServiceSettings('');
    }
  };

  const updateCategoryForm = (event) => {
    const { name, value } = event.target;
    setCategoryForm((form) => {
      if (name === 'department_id') {
        const department = departments.find((item) => String(item.id) === value);
        return department ? { department_id: value, name: department.name || '', slug: department.slug || '', description: department.description || '', color: department.color || '' } : form;
      }
      const next = { ...form, [name]: value };
      if (name === 'name' && selectedDepartment && form.slug === selectedDepartment.slug) {
        next.slug = value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      }
      return next;
    });
  };

  const saveQuickAction = async (event) => {
    event.preventDefault();
    setSavingAction(true);
    setActionMessage('');
    try {
      if (module === 'orders') {
        if (quickAction === 'Create order') {
          await api.post('/admin/orders', { quotation_id: Number(orderActionForm.quotation_id) });
        } else if (quickAction === 'Assign project') {
          await api.post('/admin/projects', {
            order_id: Number(orderActionForm.order_id), name: orderActionForm.name,
            start_date: orderActionForm.start_date || null, due_date: orderActionForm.due_date || null,
          });
        } else if (quickAction === 'Add milestone') {
          await api.post(`/admin/projects/${orderActionForm.project_id}/milestones`, {
            title: orderActionForm.title, description: orderActionForm.description, due_date: orderActionForm.due_date || null,
          });
        } else if (quickAction === 'Update milestone') {
          await api.patch(`/admin/projects/${orderActionForm.project_id}/milestones/${orderActionForm.milestone_id}`, {
            title: orderActionForm.title,
            description: orderActionForm.description,
            due_date: orderActionForm.due_date || null,
            status: orderActionForm.milestone_status,
          });
        } else if (quickAction === 'Update progress') {
          await api.patch(`/admin/projects/${orderActionForm.project_id}/progress`, {
            progress_percent: Number(orderActionForm.progress_percent), status: orderActionForm.status,
          });
        }
        setOrderData(await fetchOrderData());
      } else if (quickAction === 'Add service') {
        await api.post('/admin/services', { ...serviceForm, department_id: Number(serviceForm.department_id) });
        setServiceForm((form) => ({ ...form, name: '', description: '' }));
      } else if (quickAction === 'Edit category') {
        await api.patch(`/admin/departments/${categoryForm.department_id}`, categoryForm);
      } else if (quickAction === 'Set availability') {
        await api.patch(`/admin/services/${selectedServiceId}`, { is_available: availabilityValue === 'true' });
      } else if (quickAction === 'Set estimated duration') {
        await api.patch(`/admin/services/${selectedServiceId}`, { estimated_duration_minutes: durationValue === '' ? null : Number(durationValue) });
      }
      if (module !== 'orders') setDepartments(await fetchDepartments());
      setActionMessage(`${quickAction} saved successfully.`);
    } catch (error) {
      setActionMessage(error.response?.data?.message || `Unable to ${quickAction.toLowerCase()}.`);
    } finally {
      setSavingAction(false);
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link to="/admin" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#0879C9] hover:underline"><HiArrowLeft size={17} /> Dashboard</Link>
          <div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-xl bg-[#173A9B] text-white"><Icon size={24} /></div><div><h1 className="text-2xl font-bold text-[#172033]">{current.title}</h1><p className="mt-1 text-[#64748B]">{current.description}</p></div></div>
        </div>
        {module !== 'services' && <button type="button" className="inline-flex items-center gap-2 rounded-lg bg-[#173A9B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#12004A]">{current.actions[0]}</button>}
      </div>

      {module === 'orders' ? (
        <>
          <div className="mb-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
            <MetricCard label="Approved orders" value={ordersLoading ? '—' : orderData.orders.filter((order) => order.status === 'approved').length} detail="Ready for project work" tone="navy" icon={HiDocumentText} />
            <MetricCard label="Active projects" value={ordersLoading ? '—' : activeProjectCount} detail="Planned, active or in review" tone="blue" icon={HiClipboardDocumentList} />
            <MetricCard label="Due this week" value={ordersLoading ? '—' : dueThisWeekCount} detail="Open project deadlines" tone="amber" icon={HiCog6Tooth} />
            <MetricCard label="Completed" value={ordersLoading ? '—' : completedProjectCount} detail="Finished projects" tone="green" icon={HiUsers} />
          </div>
          {ordersError && <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-700">{ordersError}</div>}
        </>
      ) : module === 'services' ? (
        <>
          <div className="mb-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
            <MetricCard label="Categories" value={servicesLoading ? '—' : departments.length} detail="Service departments" tone="navy" icon={HiClipboardDocumentList} />
            <MetricCard label="Active services" value={servicesLoading ? '—' : activeServiceCount} detail="Available to customers" tone="blue" icon={HiDocumentText} />
            <MetricCard label="Pricing rules" value="—" detail="Not configured" tone="amber" icon={HiDocumentText} />
            <MetricCard label="Unavailable" value={servicesLoading ? '—' : unavailableCount} detail="Temporarily hidden" tone="red" icon={HiCog6Tooth} />
          </div>
          {servicesError ? (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-700">{servicesError}</div>
          ) : servicesLoading ? (
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-8 text-center text-sm text-[#64748B]">Loading categories and services...</div>
          ) : departments.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {departments.map((department, index) => {
                const tone = ['border-t-[#173A9B]', 'border-t-[#0879C9]', 'border-t-[#16A34A]', 'border-t-[#F59E0B]'][index % 4];
                return (
                  <section key={department.id} className={`overflow-hidden rounded-xl border border-[#E2E8F0] border-t-4 ${tone} bg-white`}>
                    <div className="flex items-start justify-between gap-3 p-5">
                      <div className="min-w-0">
                        <h2 className="text-base font-extrabold text-[#172033]">{department.name}</h2>
                        <p className="mt-1 text-xs text-[#64748B]">{department.description || department.slug}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#F5F7FB] px-3 py-1 text-xs font-bold text-[#1554A6]">{department.services.length} services</span>
                    </div>
                    <ul className="divide-y divide-[#E8EEF5] border-t border-[#E8EEF5]">
                      {department.services.length ? department.services.map((service) => (
                        <li key={service.id} className="px-5 py-3">
                          <p className="text-sm font-bold text-[#173A9B]">{service.name}</p>
                          {service.description && <p className="mt-1 text-xs leading-5 text-[#64748B]">{service.description}</p>}
                        </li>
                      )) : (
                        <li className="px-5 py-4 text-sm text-[#64748B]">No services linked to this category.</li>
                      )}
                    </ul>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center text-sm text-[#64748B]">No service categories have been configured.</div>
          )}
        </>
      ) : (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {current.metrics.map((metric) => <MetricCard key={metric} label={metric} value="—" detail="Not connected" tone="navy" />)}
        </div>
      )}

      <div className={['services', 'orders'].includes(module) ? 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]' : 'grid gap-6'}>
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-6">
          {module === 'orders' ? (
            <>
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div><h2 className="text-lg font-bold text-[#172033]">Orders & Projects</h2><p className="mt-1 text-sm text-[#64748B]">Orders are created from approved quotations; projects and milestones link to those orders.</p></div>
                <HiCog6Tooth size={22} className="shrink-0 text-[#64748B]" />
              </div>
              {quickAction ? (
                <form onSubmit={saveQuickAction} className="mt-5 space-y-4">
                  {quickAction === 'Create order' && <label className="block text-sm font-semibold text-[#172033]">Approved quotation<select value={orderActionForm.quotation_id} onChange={(event) => setOrderActionForm((form) => ({ ...form, quotation_id: event.target.value }))} required className="input mt-1" disabled={!orderData.eligibleQuotations.length}><option value="">{orderData.eligibleQuotations.length ? 'Select approved quotation' : 'No approved quotations available'}</option>{orderData.eligibleQuotations.map((quotation) => <option key={quotation.id} value={quotation.id}>{quotation.request_number || quotation.reference_code} · {quotation.customer_name} · {quotation.specific_service || quotation.service_name}</option>)}</select>{!orderData.eligibleQuotations.length && <span className="mt-1 block text-xs font-medium text-[#B45309]">Create or approve a quotation first before creating an order.</span>}</label>}
                  {quickAction === 'Assign project' && <>
                    {orderData.orders.length === 0 && <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-700">No orders are available yet. Create an order from an approved quotation first.</div>}
                    <label className="block text-sm font-semibold text-[#172033]">Order<select value={orderActionForm.order_id} onChange={(event) => setOrderActionForm((form) => ({ ...form, order_id: event.target.value }))} required className="input mt-1" disabled={!orderData.orders.length}><option value="">{orderData.orders.length ? 'Select order' : 'No orders available'}</option>{orderData.orders.map((order) => <option key={order.id} value={order.id}>{order.order_number} · {order.customer_name || 'Customer'}</option>)}</select></label>
                    <label className="block text-sm font-semibold text-[#172033]">Project name<input value={orderActionForm.name} onChange={(event) => setOrderActionForm((form) => ({ ...form, name: event.target.value }))} required maxLength={180} className="input mt-1" disabled={!orderData.orders.length} /></label>
                    <div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold text-[#172033]">Start date<input type="date" value={orderActionForm.start_date} onChange={(event) => setOrderActionForm((form) => ({ ...form, start_date: event.target.value }))} className="input mt-1" disabled={!orderData.orders.length} /></label><label className="block text-sm font-semibold text-[#172033]">Due date<input type="date" value={orderActionForm.due_date} onChange={(event) => setOrderActionForm((form) => ({ ...form, due_date: event.target.value }))} className="input mt-1" disabled={!orderData.orders.length} /></label></div>
                  </>}
                  {quickAction === 'Add milestone' && <>
                    {orderData.projects.length === 0 && <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-700">No projects are available yet. Create a project from an order first.</div>}
                    <label className="block text-sm font-semibold text-[#172033]">Project<select value={orderActionForm.project_id} onChange={(event) => setOrderActionForm((form) => ({ ...form, project_id: event.target.value }))} required className="input mt-1" disabled={!orderData.projects.length}><option value="">{orderData.projects.length ? 'Select project' : 'No projects available'}</option>{orderData.projects.map((project) => <option key={project.id} value={project.id}>{project.name} · {project.order_number}</option>)}</select></label>
                    <label className="block text-sm font-semibold text-[#172033]">Milestone title<input value={orderActionForm.title} onChange={(event) => setOrderActionForm((form) => ({ ...form, title: event.target.value }))} required maxLength={180} className="input mt-1" disabled={!orderData.projects.length} /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Description<textarea value={orderActionForm.description} onChange={(event) => setOrderActionForm((form) => ({ ...form, description: event.target.value }))} rows={3} className="input mt-1" disabled={!orderData.projects.length} /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Due date<input type="date" value={orderActionForm.due_date} onChange={(event) => setOrderActionForm((form) => ({ ...form, due_date: event.target.value }))} className="input mt-1" disabled={!orderData.projects.length} /></label>
                  </>}
                  {quickAction === 'Update milestone' && <>
                    <label className="block text-sm font-semibold text-[#172033]">Project<select value={orderActionForm.project_id} onChange={(event) => {
                      const project = orderData.projects.find((item) => String(item.id) === event.target.value);
                      const projectMilestones = project ? orderData.milestones.filter((item) => Number(item.project_id) === Number(project.id)) : [];
                      const nextMilestone = projectMilestones[0] || null;
                      setOrderActionForm((form) => ({
                        ...form,
                        project_id: event.target.value,
                        milestone_id: nextMilestone ? String(nextMilestone.id) : '',
                        title: nextMilestone?.title || '',
                        description: nextMilestone?.description || '',
                        due_date: nextMilestone?.due_date ? String(nextMilestone.due_date).slice(0, 10) : '',
                        milestone_status: nextMilestone?.status || 'planned',
                      }));
                    }} required className="input mt-1"><option value="">Select project</option>{orderData.projects.map((project) => <option key={project.id} value={project.id}>{project.name} · {project.order_number}</option>)}</select></label>
                    <label className="block text-sm font-semibold text-[#172033]">Milestone<select value={orderActionForm.milestone_id} onChange={(event) => {
                      const milestone = orderData.milestones.find((item) => String(item.id) === event.target.value);
                      setOrderActionForm((form) => ({
                        ...form,
                        milestone_id: event.target.value,
                        title: milestone?.title || '',
                        description: milestone?.description || '',
                        due_date: milestone?.due_date ? String(milestone.due_date).slice(0, 10) : '',
                        milestone_status: milestone?.status || 'planned',
                      }));
                    }} required className="input mt-1" disabled={!orderActionForm.project_id || !orderData.milestones.filter((item) => Number(item.project_id) === Number(orderActionForm.project_id)).length}><option value="">Select milestone</option>{orderData.milestones.filter((item) => Number(item.project_id) === Number(orderActionForm.project_id)).map((milestone) => <option key={milestone.id} value={milestone.id}>{milestone.title}</option>)}</select></label>
                    <label className="block text-sm font-semibold text-[#172033]">Milestone title<input value={orderActionForm.title} onChange={(event) => setOrderActionForm((form) => ({ ...form, title: event.target.value }))} required maxLength={180} className="input mt-1" /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Description<textarea value={orderActionForm.description} onChange={(event) => setOrderActionForm((form) => ({ ...form, description: event.target.value }))} rows={3} className="input mt-1" /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Due date<input type="date" value={orderActionForm.due_date} onChange={(event) => setOrderActionForm((form) => ({ ...form, due_date: event.target.value }))} className="input mt-1" /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Milestone status<select value={orderActionForm.milestone_status} onChange={(event) => setOrderActionForm((form) => ({ ...form, milestone_status: event.target.value }))} className="input mt-1"><option value="planned">Planned</option><option value="in_progress">In progress</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></label>
                  </>}
                  {quickAction === 'Update progress' && <>
                    {orderData.projects.length === 0 && <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-700">No projects are available yet. Create a project from an order before updating progress.</div>}
                    <label className="block text-sm font-semibold text-[#172033]">Project<select value={orderActionForm.project_id} onChange={(event) => { const project = orderData.projects.find((item) => String(item.id) === event.target.value); setOrderActionForm((form) => ({ ...form, project_id: event.target.value, progress_percent: String(project?.progress_percent ?? 0), status: project?.status || 'planned' })); }} required className="input mt-1" disabled={!orderData.projects.length}><option value="">{orderData.projects.length ? 'Select project' : 'No projects available'}</option>{orderData.projects.map((project) => <option key={project.id} value={project.id}>{project.name} · {project.order_number}</option>)}</select></label>
                    <label className="block text-sm font-semibold text-[#172033]">Progress ({orderActionForm.progress_percent}%)<input type="range" min="0" max="100" step="1" value={orderActionForm.progress_percent} onChange={(event) => setOrderActionForm((form) => ({ ...form, progress_percent: event.target.value }))} className="mt-3 w-full accent-[#173A9B]" disabled={!orderData.projects.length} /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Project status<select value={orderActionForm.status} onChange={(event) => setOrderActionForm((form) => ({ ...form, status: event.target.value }))} className="input mt-1" disabled={!orderData.projects.length}><option value="planned">Planned</option><option value="in_progress">In progress</option><option value="review">In review</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></label>
                  </>}
                  {actionMessage && <p role="status" className={`rounded-lg px-4 py-3 text-sm font-semibold ${actionMessage.startsWith('Unable') ? 'bg-red-50 text-red-700' : 'bg-[#EAF5FF] text-[#1554A6]'}`}>{actionMessage}</p>}
                  <div className="flex flex-wrap gap-2"><button type="submit" disabled={savingAction || (quickAction === 'Create order' && !orderActionForm.quotation_id) || (quickAction === 'Assign project' && (!orderActionForm.order_id || !orderActionForm.name.trim())) || ((['Add milestone', 'Update milestone', 'Update progress'].includes(quickAction)) && !orderActionForm.project_id) || (quickAction === 'Update milestone' && (!orderActionForm.milestone_id || !orderActionForm.title.trim()))} className="action disabled:cursor-not-allowed disabled:opacity-50">{savingAction ? 'Saving...' : 'Save changes'}</button><button type="button" onClick={() => { setQuickAction(''); setActionMessage(''); }} className="rounded-lg border border-[#E2E8F0] px-4 py-3 text-sm font-semibold text-[#64748B] hover:bg-[#F5F7FB]">Cancel</button></div>
                </form>
              ) : ordersLoading ? (
                <div className="grid min-h-48 place-items-center py-10 text-sm text-[#64748B]">Loading orders and projects...</div>
              ) : orderData.orders.length || orderData.projects.length ? (
                <div className="mt-5 grid gap-5 xl:grid-cols-2">
                  <div><h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-[#526782]">Orders</h3><div className="space-y-2">{orderData.orders.map((order) => <article key={order.id} className="rounded-lg border border-[#E5ECF5] bg-[#F8FAFD] p-4"><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="font-bold text-[#173A9B]">{order.order_number}</p><p className="mt-1 text-sm text-[#172033]">{order.customer_name} · {order.specific_service || order.service_name}</p></div><span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold capitalize text-[#526782]">{order.status.replaceAll('_', ' ')}</span></div></article>)}</div></div>
                  <div><h3 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-[#526782]">Projects & milestones</h3><div className="space-y-2">{orderData.projects.map((project) => { const milestones = orderData.milestones.filter((item) => Number(item.project_id) === Number(project.id)); return <article key={project.id} className="rounded-lg border border-[#E5ECF5] bg-[#F8FAFD] p-4"><div className="flex items-start justify-between gap-2"><div><p className="font-bold text-[#173A9B]">{project.name}</p><p className="mt-1 text-xs text-[#64748B]">{project.order_number} · {milestones.length} milestones</p></div><span className="text-sm font-extrabold text-[#142847]">{project.progress_percent}%</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#DFE8F2]"><div className="h-full rounded-full bg-[#0879C9]" style={{ width: `${project.progress_percent}%` }} /></div><p className="mt-2 text-xs capitalize text-[#64748B]">{project.status.replaceAll('_', ' ')}{project.due_date ? ` · Due ${String(project.due_date).slice(0, 10)}` : ''}</p>{milestones.length > 0 && <ul className="mt-3 space-y-1.5 border-t border-[#E1E9F3] pt-3">{milestones.map((milestone) => <li key={milestone.id} className="flex flex-wrap items-center justify-between gap-2 text-xs"><span className="font-semibold text-[#243753]">{milestone.title}</span><span className="capitalize text-[#64748B]">{milestone.status.replaceAll('_', ' ')}{milestone.due_date ? ` · ${String(milestone.due_date).slice(0, 10)}` : ''}</span></li>)}</ul>}</article>; })}</div></div>
                </div>
              ) : (
                <div className="grid min-h-48 place-items-center py-10 text-center"><div><Icon size={38} className="mx-auto mb-3 text-[#0879C9]" /><p className="font-semibold text-[#172033]">No orders or projects yet</p><p className="mt-1 text-sm text-[#64748B]">Create an order from an approved quotation to get started.</p></div></div>
              )}
            </>
          ) : module === 'services' ? (
            <>
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div><h2 className="text-lg font-bold text-[#172033]">{quickAction || 'Service management'}</h2><p className="mt-1 text-sm text-[#64748B]">Changes are saved to the service catalogue.</p></div>
                <HiCog6Tooth size={22} className="shrink-0 text-[#64748B]" />
              </div>
              {quickAction ? (
                <form onSubmit={saveQuickAction} className="mt-5 space-y-4">
                  {quickAction === 'Add service' && <>
                    <label className="block text-sm font-semibold text-[#172033]">Category<select value={serviceForm.department_id} onChange={(event) => setServiceForm((form) => ({ ...form, department_id: event.target.value }))} required className="input mt-1"><option value="">Select category</option>{departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}</select></label>
                    <label className="block text-sm font-semibold text-[#172033]">Service name<input value={serviceForm.name} onChange={(event) => setServiceForm((form) => ({ ...form, name: event.target.value }))} required maxLength={150} className="input mt-1" /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Description<textarea value={serviceForm.description} onChange={(event) => setServiceForm((form) => ({ ...form, description: event.target.value }))} rows={3} className="input mt-1" /></label>
                  </>}
                  {quickAction === 'Edit category' && <>
                    <label className="block text-sm font-semibold text-[#172033]">Category<select name="department_id" value={categoryForm.department_id} onChange={updateCategoryForm} required className="input mt-1">{departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}</select></label>
                    <label className="block text-sm font-semibold text-[#172033]">Category name<input name="name" value={categoryForm.name} onChange={updateCategoryForm} required maxLength={100} className="input mt-1" /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Slug<input name="slug" value={categoryForm.slug} onChange={updateCategoryForm} required pattern="[a-z0-9]+(-[a-z0-9]+)*" className="input mt-1" /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Description<textarea name="description" value={categoryForm.description} onChange={updateCategoryForm} rows={3} className="input mt-1" /></label>
                    <label className="block text-sm font-semibold text-[#172033]">Category color<input type="color" name="color" value={categoryForm.color || '#173A9B'} onChange={updateCategoryForm} className="mt-1 h-11 w-full rounded-lg border border-[#E2E8F0] bg-white p-1" /></label>
                  </>}
                  {(quickAction === 'Set availability' || quickAction === 'Set estimated duration') && <>
                    <label className="block text-sm font-semibold text-[#172033]">Service<select value={selectedServiceId} onChange={(event) => selectServiceSettings(event.target.value)} required className="input mt-1"><option value="">Select service</option>{services.map((service) => <option key={service.id} value={service.id}>{service.department_name} · {service.name}</option>)}</select></label>
                    {quickAction === 'Set availability' ? (
                      <label className="block text-sm font-semibold text-[#172033]">Availability<select value={availabilityValue} onChange={(event) => setAvailabilityValue(event.target.value)} className="input mt-1"><option value="true">Available</option><option value="false">Unavailable</option></select></label>
                    ) : (
                      <label className="block text-sm font-semibold text-[#172033]">Estimated duration (minutes)<input type="number" min="1" max="65535" step="1" value={durationValue} onChange={(event) => setDurationValue(event.target.value)} placeholder="Leave blank to clear" className="input mt-1" /></label>
                    )}
                  </>}
                  {actionMessage && <p role="status" className={`rounded-lg px-4 py-3 text-sm font-semibold ${actionMessage.includes('Unable') ? 'bg-red-50 text-red-700' : 'bg-[#EAF5FF] text-[#1554A6]'}`}>{actionMessage}</p>}
                  <div className="flex flex-wrap gap-2">
                    <button type="submit" disabled={savingAction || servicesLoading || ((quickAction === 'Set availability' || quickAction === 'Set estimated duration') && !selectedServiceId)} className="action disabled:cursor-not-allowed disabled:opacity-50">{savingAction ? 'Saving...' : 'Save changes'}</button>
                    <button type="button" onClick={() => { setQuickAction(''); setActionMessage(''); }} className="rounded-lg border border-[#E2E8F0] px-4 py-3 text-sm font-semibold text-[#64748B] hover:bg-[#F5F7FB]">Cancel</button>
                  </div>
                </form>
              ) : (
                <div className="grid min-h-48 place-items-center py-10 text-center"><div><Icon size={38} className="mx-auto mb-3 text-[#0879C9]" /><p className="font-semibold text-[#172033]">Choose a quick action</p><p className="mt-1 text-sm text-[#64748B]">Add a service, edit a category or update service settings.</p></div></div>
              )}
            </>
          ) : (
            <><div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4"><div><h2 className="text-lg font-bold text-[#172033]">{current.title} workspace</h2><p className="mt-1 text-sm text-[#64748B]">Records and actions for this module will appear here.</p></div><HiCog6Tooth size={22} className="text-[#64748B]" /></div><div className="grid min-h-48 place-items-center py-10 text-center"><div><Icon size={38} className="mx-auto mb-3 text-[#0879C9]" /><p className="font-semibold text-[#172033]">No records to display</p><p className="mt-1 text-sm text-[#64748B]">Connect records to start managing this module.</p></div></div></>
          )}
        </section>
        {['services', 'orders'].includes(module) && <aside className="h-fit rounded-xl border border-[#E2E8F0] bg-white p-6"><h2 className="text-lg font-bold text-[#172033]">Quick actions</h2><div className="mt-4 space-y-2">{current.actions.map((action) => <button key={action} type="button" onClick={() => openQuickAction(action)} className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-semibold transition ${quickAction === action ? 'border-[#173A9B] bg-[#EAF5FF] text-[#173A9B]' : 'border-[#E2E8F0] text-[#173A9B] hover:border-[#0879C9] hover:bg-[#F5F7FB]'}`}>{action}</button>)}</div></aside>}
      </div>
    </div>
  );
}
