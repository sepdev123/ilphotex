import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowLongRight,
  HiArrowPath,
  HiBolt,
  HiBriefcase,
  HiBuildingOffice2,
  HiCheckCircle,
  HiChartBar,
  HiChevronDown,
  HiCircleStack,
  HiClipboardDocumentList,
  HiCodeBracketSquare,
  HiCpuChip,
  HiDocumentText,
  HiExclamationTriangle,
  HiFolderOpen,
  HiGlobeAlt,
  HiInboxArrowDown,
  HiListBullet,
  HiPaperAirplane,
  HiShieldCheck,
  HiSparkles,
  HiUserGroup,
} from 'react-icons/hi2';

const valueCards = [
  ['Automate', 'Reduce repetitive manual work.'],
  ['Connect', 'Move information between systems.'],
  ['Organize', 'Create clear, structured workflows.'],
  ['Monitor', 'Track activities and results.'],
];

const solutions = [
  {
    title: 'Workflow Automation',
    description: 'Design structured workflows that move tasks and information from one step to the next with less manual repetition.',
    icon: HiClipboardDocumentList,
    accent: 'from-[#4917EC] to-[#173A9B]',
    examples: ['Customer inquiries', 'Service requests', 'Approval flows', 'Task assignments'],
  },
  {
    title: 'Data Integration Systems',
    description: 'Connect different systems so approved information can move between platforms without repeated manual data entry.',
    icon: HiCircleStack,
    accent: 'from-[#173A9B] to-[#0879C9]',
    examples: ['Website to CRM', 'Forms to database', 'School system sync', 'Reporting data'],
  },
  {
    title: 'CRM & ERP Automation',
    description: 'Support customer, sales, finance, inventory and operational workflows where structured process rules can help reduce delays.',
    icon: HiBriefcase,
    accent: 'from-[#0879C9] to-[#4EA8FF]',
    examples: ['Lead routing', 'Order updates', 'Task follow-up', 'Dashboard changes'],
  },
  {
    title: 'Invoice & Billing Automation',
    description: 'Create invoice workflows that help organize customer records, billing records, payment status and recurring notifications.',
    icon: HiDocumentText,
    accent: 'from-[#0F5DB5] to-[#173A9B]',
    examples: ['Invoice generation', 'Status updates', 'Due-date reminders', 'Finance reporting'],
  },
  {
    title: 'Reporting & Analytics Automation',
    description: 'Collect information from multiple sources and prepare dashboards or reports that can be updated more consistently.',
    icon: HiChartBar,
    accent: 'from-[#173A9B] to-[#4917EC]',
    examples: ['Sales reports', 'Operational summaries', 'Inventory trends', 'Monthly updates'],
  },
  {
    title: 'Process Automation',
    description: 'Simplify repetitive tasks using rules, triggers, notifications and review steps built around how your team works.',
    icon: HiCpuChip,
    accent: 'from-[#0d7ad9] to-[#173A9B]',
    examples: ['Request handling', 'Approvals', 'Notifications', 'Task tracking'],
  },
];

const beforeAfter = {
  before: ['Manual Entry', 'Copy & Paste', 'Email / Phone Follow-up', 'Manual Update', 'Manual Report'],
  after: ['Trigger', 'Automation', 'System Integration', 'Notification / Approval', 'Updated Record', 'Report'],
};

const workflows = [
  ['Sales', 'Lead capture, assignment and status tracking.'],
  ['Customer Service', 'Request handling, notifications and follow-up.'],
  ['Finance', 'Invoices, billing records and status updates.'],
  ['Inventory', 'Stock records and reorder alerts.'],
  ['HR', 'Employee requests and approval workflows.'],
  ['Schools', 'Admissions, requests, orders and finance workflows.'],
  ['Operations', 'Task assignment and records.'],
  ['Reporting', 'Dashboard and recurring report generation.'],
];

const schoolFlow = ['Parents', 'Teachers', 'Students', 'School Owner', 'Administration'];
const schoolSystem = ['School System', 'Finance', 'Academics', 'Attendance', 'Communication', 'Orders', 'Reports'];
const businessFlow = ['Customer', 'Website / App', 'Request', 'CRM', 'Task Assignment', 'Staff', 'Invoice', 'Payment Status', 'Report'];

const dashboardTabs = {
  Overview: ['Active Workflows', 'Tasks Processed', 'Pending Approvals', 'Data Sync', 'Notifications', 'Recent Activity'],
  Workflows: ['Request handling', 'Approval flow', 'Task follow-up', 'Notification routing'],
  Tasks: ['Pending tasks', 'Auto-assigned tasks', 'Review items', 'Completed items'],
  Integrations: ['Website sync', 'School system', 'Database', 'API layer'],
  Notifications: ['Incoming alerts', 'Task updates', 'Review queue', 'Alert log'],
  Reports: ['Operational summary', 'Finance snapshot', 'Workflow summary', 'Monthly report'],
  Logs: ['Recent runs', 'Failed attempts', 'Retry trail', 'Status log'],
  Settings: ['Rules setup', 'Permissions', 'Access control', 'Monitoring'],
};

const activityLog = [
  '09:41 — New order received',
  '09:42 — Customer record updated',
  '09:42 — Invoice created',
  '09:43 — Finance notification sent',
  '09:44 — Order status updated',
  '09:45 — Report updated',
];

const automationTools = [
  ['Trigger', 'New customer inquiry'],
  ['Rules', 'Validate record and assign workflow'],
  ['Data', 'Save to database or connected system'],
  ['Task', 'Create assignment or follow-up'],
  ['Notify', 'Send update to relevant staff'],
  ['Report', 'Update dashboard or summary'],
];

const faqItems = [
  ['What is business process automation?', 'Business process automation means using defined rules and connected systems to handle repetitive or structured tasks with less manual repetition.'],
  ['What tasks can be automated?', 'Tasks that are repetitive, rule-based and structured are often suitable, such as data entry, notifications, approvals, record updates and report generation.'],
  ['Can ILPHOTEX connect different systems?', 'Integration can be considered depending on the systems involved, their architecture, APIs and access available.'],
  ['Can automation work with school systems?', 'Automation can support school workflows such as requests, approvals, records, communication and reporting, while keeping sensitive information protected.'],
  ['Can automation completely replace employees?', 'Automation usually supports or handles specific tasks, while people remain important for review, judgment and exception handling.'],
  ['Can invoices be generated automatically?', 'Invoice workflows can be automated in many business scenarios, though payment processing depends on the actual payment integration in place.'],
  ['Can reports be generated automatically?', 'Data can be collected, processed and summarized into dashboards or reports depending on the system design.'],
  ['What happens if an automation fails?', 'Good automation includes validation, logs, notifications, retries or alerts depending on the workflow design.'],
  ['How much does automation cost?', 'Cost depends on the workflow complexity, systems involved, integrations, data handling and the required support and maintenance.'],
  ['Can existing software be automated?', 'This depends on the software’s architecture, available APIs and the workflow being automated.'],
];

const packageCards = [
  ['Workflow Automation', 'For organizations that need repetitive processes automated.'],
  ['System Integration', 'For organizations that need systems connected.'],
  ['Business Process Automation', 'For larger multi-step operational workflows.'],
  ['Reporting Automation', 'For series of automated dashboards and reports.'],
  ['Custom Automation', 'For organization-specific requirements.'],
];

const needOptions = [
  'Customer inquiries',
  'Data entry',
  'Invoices',
  'Approvals',
  'Notifications',
  'Reports',
  'Inventory updates',
  'School workflows',
  'Employee requests',
  'System integration',
  'Other',
];

const automationRuleExamples = [
  ['IF', 'Invoice becomes overdue'],
  ['THEN', 'Create reminder task'],
  ['AND', 'Notify responsible staff'],
  ['AND', 'Update dashboard'],
];

const dataFlow = ['Input', 'Validation', 'Processing', 'Database', 'Action', 'Notification', 'Report'];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${light ? 'text-white' : ''}`}>
      <p className={`text-[11px] font-black uppercase tracking-[0.2em] ${light ? 'text-blue-100' : 'text-[#0879C9]'}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className={`mt-4 text-base leading-7 ${light ? 'text-blue-100' : 'text-slate-600'}`}>{description}</p>}
    </div>
  );
}

function usePageMeta() {
  useEffect(() => {
    document.title = 'Business Automation & Workflow Solutions | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'ILPHOTEX designs workflow automation, system integration, CRM and ERP automation, invoice workflows and automated reporting solutions for businesses, schools and organizations.'
      );
    }
  }, []);
}

export default function AutomationSystem() {
  const [selectedTab, setSelectedTab] = useState('Overview');
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [selectedNeed, setSelectedNeed] = useState(needOptions[0]);
  const [selectedWorkflowStep, setSelectedWorkflowStep] = useState(0);
  const [selectedTrigger, setSelectedTrigger] = useState('New customer inquiry');
  const [selectedDataStep, setSelectedDataStep] = useState(0);

  usePageMeta();

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.02fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              Automation Systems
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Automate the Work. Connect the Systems. Simplify Operations.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              ILPHOTEX designs intelligent automation systems that connect your tools, organize workflows and reduce repetitive manual tasks across businesses, schools and organizations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#solutions" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Explore Automation Solutions <HiArrowLongRight size={19} />
              </a>
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Request an Automation Consultation <HiArrowLongRight size={19} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[30px] border border-white/15 bg-[linear-gradient(135deg,#0f1630,#122d73)] p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)]">
              <div className="rounded-[24px] border border-white/10 bg-[#f5f7fb] p-4 text-[#173A9B] shadow-inner">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Automation Interface</div>
                    <div className="mt-2 text-lg font-black text-[#173A9B]">Workflow Engine</div>
                  </div>
                  <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#173A9B]">Illustrative</div>
                </div>

                <div className="mt-5 rounded-[18px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0879C9]">New Customer Request</div>
                  <div className="mt-2 text-sm font-bold text-[#173A9B]">Request received from website form.</div>
                </div>

                <div className="mt-4 rounded-[18px] bg-[#edf6ff] p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0879C9]">Automation Engine</div>
                  <div className="mt-2 text-sm leading-6 text-[#173A9B]">Check information → update database → create task → notify team → update report.</div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {['Workflow Active', 'Data Synced', 'Task Created', 'Invoice Generated', 'Report Updated', 'Notification Sent'].map((item) => (
                    <div key={item} className="rounded-[16px] bg-white p-3 shadow-sm">
                      <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Status</div>
                      <div className="mt-1 text-xs font-black text-[#173A9B]">{item}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          {valueCards.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Turn Repetitive Work Into Connected Workflows"
          title="From Manual Processes to Connected Workflows"
          description="Many organizations repeatedly enter the same information, move data between systems, send updates, prepare reports and assign follow-up tasks. Automation can help structure these actions more consistently."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Before</div>
            <div className="mt-5 space-y-3">
              {beforeAfter.before.map((item) => (
                <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">After</div>
            <div className="mt-5 space-y-3">
              {beforeAfter.after.map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Main Automation Solutions"
          title="Automation Services for Real Business Workflows"
          description="Each solution can be designed around specific business rules, systems and operational needs."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {solutions.map(({ title, description, icon: Icon, accent, examples }) => (
            <article key={title} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div className={`bg-gradient-to-br ${accent} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                    <Icon size={22} />
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/80">Automation</span>
                </div>
                <div className="mt-5 rounded-[22px] bg-white/10 p-4 text-white backdrop-blur-sm">
                  <div className="flex flex-wrap gap-2">
                    {examples.slice(0, 3).map((item) => (
                      <span key={item} className="rounded-full bg-white/15 px-2 py-1 text-[8px] font-black uppercase tracking-[0.12em] text-white/90">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-[#173A9B]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#0879C9] transition group-hover:gap-3">
                  Explore <HiArrowLongRight size={15} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Can We Automate?"
          title="Practical Automation Categories"
          description="These are common areas where organizations can benefit from rule-based and workflow-based automation."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {workflows.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Area</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Automation for Smarter School Operations"
          title="Automation for Schools"
          description="School automation can support parent requests, orders, communications, finance and reporting processes in a structured way."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid gap-3 sm:grid-cols-2">
              {schoolFlow.map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
            <div className="rounded-[18px] bg-[#173A9B] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-white shadow-sm">
              School System
            </div>
            <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
            <div className="grid gap-3 sm:grid-cols-3">
              {schoolSystem.map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Parent request automation', 'A request is logged, assigned and followed up with the right staff.'],
                ['School order workflow', 'An order request is stored and tracked through to completion.'],
                ['Finance workflow', 'A payment record can trigger updates and notifications.'],
                ['Report automation', 'Approved data can be summarized into school reports.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
                  <h3 className="font-black text-[#173A9B]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Automation for Business Operations"
          title="Automation for Businesses"
          description="Operational flows can be organized so information, approvals and reporting happen more consistently."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-3">
              {businessFlow.map((item, index) => (
                <div key={item} className="flex items-center justify-center">
                  <div className="rounded-[18px] bg-white px-4 py-3 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                    {item}
                  </div>
                  {index < businessFlow.length - 1 && <div className="mx-2 text-2xl font-black text-[#173A9B]">↓</div>}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Customer management', 'Contacts, requests and status updates can be coordinated more consistently.'],
                ['Sales workflow', 'Leads can be assigned and followed up through rules and notifications.'],
                ['Finance workflow', 'Invoices and payment tracking can be linked to records and alerts.'],
                ['Reporting', 'Operational dashboards and summaries can be generated from connected data.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
                  <h3 className="font-black text-[#173A9B]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="See How an Automated Workflow Works"
          title="Interactive Workflow Builder Demo"
          description="Interactive Demonstration — Not a Live Automation System"
        />
        <div className="mx-auto mt-12 max-w-6xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="flex flex-wrap gap-3">
            {['New customer inquiry', 'New order', 'New invoice', 'New school request', 'New employee request', 'New form submission'].map((trigger) => (
              <button
                key={trigger}
                type="button"
                onClick={() => setSelectedTrigger(trigger)}
                className={`rounded-full px-3 py-2 text-[9px] font-black uppercase tracking-[0.12em] transition ${selectedTrigger === trigger ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-white text-[#173A9B]'
                  }`}
              >
                {trigger}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-7">
            {['Receive information', 'Validate information', 'Save record', 'Assign task', 'Notify responsible person', 'Update status', 'Generate report'].map((step, index) => (
              <button
                key={step}
                type="button"
                onClick={() => setSelectedWorkflowStep(index)}
                className={`rounded-[18px] border p-3 text-center text-[10px] font-black uppercase tracking-[0.12em] transition ${selectedWorkflowStep === index ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-white text-[#173A9B]'
                  }`}
              >
                {step}
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] border border-slate-200 bg-white p-6">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Current Trigger</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{selectedTrigger}</h3>
            <p className="mt-3 text-base leading-7 text-slate-600">
              {selectedWorkflowStep === 0 && 'The system receives the submitted information and starts the process.'}
              {selectedWorkflowStep === 1 && 'Relevant details are checked against expected rules and required fields.'}
              {selectedWorkflowStep === 2 && 'A record is created in the appropriate database or connected system.'}
              {selectedWorkflowStep === 3 && 'A task is assigned to the relevant user, team or department.'}
              {selectedWorkflowStep === 4 && 'The responsible person receives a notification about the next step or required action.'}
              {selectedWorkflowStep === 5 && 'Status is updated so everyone can see progress and current state.'}
              {selectedWorkflowStep === 6 && 'A summary or report is prepared based on the updated workflow information.'}
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From Manual Processes to Connected Workflows"
          title="Before & After Process Review"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Manual Customer Request</div>
            <div className="mt-5 space-y-3">
              {['Email', 'Read', 'Copy Information', 'Enter CRM', 'Assign Staff', 'Follow Up', 'Update Record'].map((item) => (
                <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Automated Workflow</div>
            <div className="mt-5 space-y-3">
              {['Request', 'Automation', 'CRM', 'Staff Notification', 'Follow-up', 'Status Update'].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Connect the Systems You Already Use"
          title="System Integration Architecture"
          description="Automation does not always require replacing existing software. An integration layer can connect current systems and coordinate workflows."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-7">
            {['Website', 'Mobile App', 'CRM', 'ERP', 'School System', 'Payment System', 'Database'].map((item) => (
              <div key={item} className="rounded-[18px] bg-white p-3 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">{item}</div>
            ))}
          </div>
          <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
          <div className="rounded-[18px] bg-[#173A9B] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-white shadow-sm">
            API / Integration Layer
          </div>
          <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
          <div className="rounded-[18px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
            Automation Engine
          </div>
          <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
          <div className="rounded-[18px] bg-white p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
            Workflows → Database / Reporting / Notifications
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample Automation Dashboard"
          title="Sample Automation Dashboard — Demonstration Data"
          description="This dashboard is illustrative and demonstrates the kind of reporting and monitoring an automation system can support."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(dashboardTabs).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${selectedTab === tab ? 'bg-[#173A9B] text-white shadow-lg' : 'border border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {dashboardTabs[selectedTab].map((item) => (
                <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-4 shadow-sm">
                  <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Status</div>
                  <div className="mt-2 text-sm font-black text-[#173A9B]">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Workflow Log / Activity Monitor"
          title="Sample Workflow Activity"
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="space-y-3">
            {activityLog.map((item) => (
              <div key={item} className="rounded-[18px] bg-white p-4 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Automation With Human Control"
          title="Automation That Keeps People Involved Where It Matters"
          description="Important decisions and exceptions should still be reviewed by people when required."
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-white p-8 shadow-xl">
          <div className="grid gap-4 md:grid-cols-3">
            {['Automation', 'Check Rules', 'Human Review / Approval'].map((item) => (
              <div key={item} className="rounded-[20px] bg-[#f5f7fb] p-5 text-center text-sm font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 text-center text-3xl font-black text-[#173A9B]">→</div>
          <div className="mt-4 rounded-[18px] bg-[#edf6ff] p-4 text-center text-sm font-black uppercase tracking-[0.12em] text-[#173A9B]">
            Action + Record
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Notification Automation"
          title="Event → Automation → Notification"
          description="Possible event notifications can include email, in-app messages or dashboard updates depending on the system design."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {['Event', 'Automation', 'Notification', 'Follow-up'].map((item) => (
            <div key={item} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 text-center text-sm font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Automation Rules"
          title="Sample Automation Rule"
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-4">
            {automationRuleExamples.map(([label, value]) => (
              <div key={label} className="rounded-[18px] bg-white p-4 text-center shadow-sm">
                <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                <div className="mt-2 text-sm font-black text-[#173A9B]">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Data Flow Visualization"
          title="How Information Moves Through an Automated Process"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-7">
          {dataFlow.map((step, index) => (
            <button
              key={step}
              type="button"
              onClick={() => setSelectedDataStep(index)}
              className={`rounded-[18px] border p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] transition ${selectedDataStep === index ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B]'
                }`}
            >
              {step}
            </button>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-4xl rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
          <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Current Stage</div>
          <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{dataFlow[selectedDataStep]}</h3>
          <p className="mt-3 text-base leading-7 text-slate-600">
            {selectedDataStep === 0 && 'The input is received from a user, a form, a system or an external request.'}
            {selectedDataStep === 1 && 'The information is checked for required fields, consistency and any business rules.'}
            {selectedDataStep === 2 && 'The system prepares the request for the next step and applies any required transformation or logic.'}
            {selectedDataStep === 3 && 'The validated information is stored in the relevant database or system of record.'}
            {selectedDataStep === 4 && 'A task, assignment or action is triggered based on the workflow rules.'}
            {selectedDataStep === 5 && 'The relevant staff or system receives a notification based on the defined rule.'}
            {selectedDataStep === 6 && 'The process generates a summary, record update or final report for review.'}
          </p>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Automation Layer for Smart School Systems"
          title="Smart School Automation"
          description="A school automation layer can help coordinate information, records, reports and approvals across different school processes."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {['Student', 'Parent', 'Teacher', 'School Admin', 'Owner', 'Finance', 'Academics', 'Communication', 'Reports'].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
            <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
            <div className="rounded-[18px] bg-[#173A9B] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-white shadow-sm">Smart School System</div>
            <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
            <div className="rounded-[18px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">Automation Engine</div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Parent request workflow', 'A request is logged, reviewed and routed.'],
                ['School order workflow', 'Orders are tracked through approval and completion.'],
                ['Finance rule', 'A payment or billing action triggers a notification.'],
                ['Attendance reporting', 'Records can be updated and summarized.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
                  <h3 className="font-black text-[#173A9B]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Automation Development Process"
          title="A Practical Path to Workflow Automation"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-8">
          {[
            ['01', 'Discover'],
            ['02', 'Map'],
            ['03', 'Identify'],
            ['04', 'Design'],
            ['05', 'Build'],
            ['06', 'Test'],
            ['07', 'Deploy'],
            ['08', 'Monitor'],
          ].map(([step, text]) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{step}</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{text}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Automation Health / Monitoring"
          title="Sample Automation Monitoring Interface"
          description="Status monitoring can help teams understand what is active, pending, failed or in need of review."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Workflow Status', 'Active'],
            ['Integration Status', 'Connected'],
            ['Pending Tasks', '14'],
            ['Failed Tasks', '2'],
          ].map(([title, value]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{value}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Reliable Automation Needs More Than a Workflow"
          title="Error Handling & Safety"
          description="Good automation must consider validation, logging, retry logic and human review for risky or sensitive flows."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Validation', 'Check data before it continues.'],
            ['Error handling', 'Log failures and route them to review.'],
            ['Retry logic', 'Retry predictable issues where appropriate.'],
            ['Human approval', 'Keep review steps for important actions.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Safety</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Security & Access Control"
          title="Automation Should Respect Access, Roles and Data Protection"
          description="Automation systems should consider permissions, authentication, data protection and activity logs as part of the design."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['User roles', 'Define who can view and act on records.'],
            ['Authentication', 'Verify the identity of system and user actions.'],
            ['Secure APIs', 'Use safe and restricted integration patterns.'],
            ['Activity logs', 'Record important events for review and traceability.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Principle</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Who We Serve"
          title="Automation for Different Organizations"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Schools', 'Requests, records and administrative workflows.'],
            ['Businesses', 'Operations, customer workflows and reporting.'],
            ['Organizations', 'Approvals, information flow and process coordination.'],
            ['Startups', 'Lean operational systems and workflow support.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Audience</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Guidance Tool"
          title="What Repetitive Task Would You Like to Automate?"
          description="Guidance Tool — Final automation design depends on the actual workflow."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {needOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedNeed(option)}
                className={`w-full rounded-[18px] border px-4 py-3 text-left font-black transition ${selectedNeed === option ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Possible Automation Approach</div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{selectedNeed}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {selectedNeed === 'Customer inquiries' && 'A form can collect the request, save it to a system and then route it to the right team or staff member.'}
              {selectedNeed === 'Data entry' && 'Structured inputs can be validated and recorded in a database or connected system to reduce manual repetition.'}
              {selectedNeed === 'Invoices' && 'An invoice workflow can create records, update status and notify finance or the responsible person.'}
              {selectedNeed === 'Approvals' && 'Approval steps can be structured so a request is checked and escalated when needed.'}
              {selectedNeed === 'Notifications' && 'The system can send alerts when certain conditions are met, while preserving a record of the action.'}
              {selectedNeed === 'Reports' && 'A reporting workflow can combine structured data and generate summary dashboards or recurring reports.'}
              {selectedNeed === 'Inventory updates' && 'A system can record new stock, trigger alerts and update operational records.'}
              {selectedNeed === 'School workflows' && 'Requests, orders and administration steps can be tracked through a structured school process.'}
              {selectedNeed === 'Employee requests' && 'Requests can be assigned, checked and tracked through a standardized approval flow.'}
              {selectedNeed === 'System integration' && 'An automation layer can help connect data from one platform to another while maintaining records and notifications.'}
              {selectedNeed === 'Other' && 'The ideal automation approach depends on the exact workflow, the process volume and the systems in place.'}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample Automation Solutions"
          title="Example Workflow Concepts"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            ['Customer Request Automation', 'Sample Concept'],
            ['School Order Automation', 'Sample Concept'],
            ['Invoice Workflow', 'Sample Concept'],
            ['Inventory Automation', 'Sample Concept'],
            ['Reporting Automation', 'Sample Concept'],
            ['CRM Workflow', 'Sample Concept'],
          ].map(([title, tag]) => (
            <div key={title} className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{tag}</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <div className="mt-5 rounded-[18px] bg-white p-3 text-sm text-slate-600 shadow-sm">
                Example workflow only — not a live customer project.
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Automation Packages"
          title="Possible Service Packages"
          description="Final scope depends on the organization’s workflow, systems and technical requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-5">
          {packageCards.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Package</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions About Automation Solutions"
        />
        <div className="mx-auto mt-10 max-w-4xl space-y-3">
          {faqItems.map(([question, answer], index) => (
            <div key={question} className="rounded-xl border border-slate-200 bg-[#f5f7fb]">
              <button
                type="button"
                onClick={() => setSelectedFaq(selectedFaq === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]"
              >
                {question}
                <HiChevronDown className={`shrink-0 transition-transform ${selectedFaq === index ? 'rotate-180' : ''}`} size={18} />
              </button>
              {selectedFaq === index && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiSparkles className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to Automate Your Workflow?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Tell us which repetitive task, process or system you want to improve. ILPHOTEX can help map the workflow and design an automation solution around your actual requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request an Automation Consultation <HiArrowLongRight size={19} />
            </Link>
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Request a Quote <HiArrowLongRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
