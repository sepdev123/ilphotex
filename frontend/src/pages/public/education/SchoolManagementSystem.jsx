import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiArrowTrendingUp,
  HiBell,
  HiBookOpen,
  HiBriefcase,
  HiBuildingOffice2,
  HiCalendarDays,
  HiChartBarSquare,
  HiCheckCircle,
  HiChevronDown,
  HiClipboardDocumentCheck,
  HiClipboardDocumentList,
  HiCog6Tooth,
  HiComputerDesktop,
  HiDocumentText,
  HiGlobeAlt,
  HiHome,
  HiLockClosed,
  HiPaperClip,
  HiPhone,
  HiShieldCheck,
  HiSparkles,
  HiUserGroup,
  HiUsers,
  HiWallet,
} from 'react-icons/hi2';

const dashboardTabs = ['Overview', 'Students', 'Academics', 'Attendance', 'Finance', 'Communication'];

const moduleCategories = {
  Academic: {
    title: 'Academic',
    description: 'Manage classes, subjects, growth, assessment and student academic progress.',
    modules: ['Students', 'Classes', 'Subjects', 'Grades', 'Report Cards', 'Timetables'],
  },
  People: {
    title: 'People',
    description: 'Keep every school role connected around the student lifecycle.',
    modules: ['Students', 'Teachers', 'Staff', 'Parents'],
  },
  Operations: {
    title: 'Operations',
    description: 'Help keep school operations visible, organized and manageable.',
    modules: ['Attendance', 'Fees', 'Communication', 'Documents', 'Events'],
  },
  Management: {
    title: 'Management',
    description: 'Support school leaders with approvals, monitoring and guided decisions.',
    modules: ['Reports', 'Approvals', 'Settings', 'Roles', 'Audit Logs'],
  },
};

const moduleDetails = {
  Students: {
    purpose: 'Student records and lifecycle tracking',
    workflow: 'Create record → assign class → track academics → monitor fee and attendance status.',
    sample: 'Sample student information dashboard with profile, documents and status view.',
  },
  Classes: {
    purpose: 'Class structure and academic organization',
    workflow: 'Define class → assign subjects → monitor progress → publish reports.',
    sample: 'Sample class overview for teacher coordination and academic planning.',
  },
  Subjects: {
    purpose: 'Academic content and learning structure',
    workflow: 'Assign curriculum → set learning periods → monitor performance → update reports.',
    sample: 'Sample subject overview with teaching structure and classmapping.',
  },
  Grades: {
    purpose: 'Academic results and assessment tracking',
    workflow: 'Assess → enter marks → review performance → prepare reports.',
    sample: 'Sample grade overview for assessment tracking and review.',
  },
  'Report Cards': {
    purpose: 'Term and performance summaries',
    workflow: 'Prepare marks → review → generate report card → share with parents.',
    sample: 'Sample report card experience with marks, grades and remarks.',
  },
  Timetables: {
    purpose: 'Class scheduling and teaching calendar',
    workflow: 'Build timetable → assign lessons → update changes → get staff visibility.',
    sample: 'Sample timetable board to support academic planning and coordination.',
  },
  Teachers: {
    purpose: 'Teacher administration and assignment visibility',
    workflow: 'Add teacher → assign class → set schedule → track classroom activity.',
    sample: 'Sample teacher directory and class assignment overview.',
  },
  Staff: {
    purpose: 'Support staff and administrative roles',
    workflow: 'Add staff → assign department → set access → monitor support tasks.',
    sample: 'Sample operational staff overview for school administration.',
  },
  Parents: {
    purpose: 'Parent communication and status visibility',
    workflow: 'Add guardian → share notices → provide academic and fee updates → receive communication.',
    sample: 'Sample parent communication and overview panel.',
  },
  Attendance: {
    purpose: 'Track who is present, absent or late',
    workflow: 'Teacher selects class → marks attendance → logs data → sends notification if configured.',
    sample: 'Sample attendance board and class-level status summary.',
  },
  Fees: {
    purpose: 'Finance tracking and fee visibility',
    workflow: 'Create fee record → collect payment → verify → record transaction → report status.',
    sample: 'Sample school finance overview with payment and outstanding trends.',
  },
  Communication: {
    purpose: 'Announcements, notices and messaging',
    workflow: 'Draft message → select audience → review → schedule or send → track delivery.',
    sample: 'Sample communication dashboard for announcements and updates.',
  },
  Documents: {
    purpose: 'Policy, report and student document access',
    workflow: 'Upload file → classify → share with relevant group → store and review.',
    sample: 'Sample document library for forms, policies and school content.',
  },
  Events: {
    purpose: 'School activity and schedule management',
    workflow: 'Create event → set audience → send notice → track participation.',
    sample: 'Sample event schedule and planning dashboard.',
  },
  Reports: {
    purpose: 'Operational visibility and trend monitoring',
    workflow: 'Filter data → select report → review → export or share when supported.',
    sample: 'Sample performance and operations report overview.',
  },
  Approvals: {
    purpose: 'Decision and authorization flows',
    workflow: 'Review request → approve or reject → log action → update record.',
    sample: 'Sample approval center with school requests and decisions.',
  },
  Settings: {
    purpose: 'School configuration and system setup',
    workflow: 'Configure roles → define settings → assign permissions → set preferences.',
    sample: 'Sample school configuration center for platform setup.',
  },
  Roles: {
    purpose: 'Permission and access management',
    workflow: 'Define role → assign permissions → review access → update when needed.',
    sample: 'Sample permission matrix for school roles and access control.',
  },
  'Audit Logs': {
    purpose: 'Action history and accountability trail',
    workflow: 'User performs action → record event → review log → support accountability.',
    sample: 'Sample audit trail to review key updates and decision logs.',
  },
};

const roleMatrix = [
  ['School Owner', 'Full dashboard visibility', 'Approvals, school overview, reports', 'Yes', 'Limited'],
  ['Administrator', 'Daily school operations', 'Students, attendance, finance, settings', 'Yes', 'Yes'],
  ['Teacher', 'Class and academic data', 'Attendance, classes, marks', 'Yes', 'Own classes'],
  ['Parent', 'Relevant child information', 'Notices, attendance, academic info', 'Limited', 'Own child'],
  ['Student', 'Academic access', 'Academic info, schedules, notices', 'Limited', 'Own profile'],
  ['Finance Officer', 'Finance access', 'Fees, payments, reports', 'Yes', 'Authorized'],
];

const faqItems = [
  ['What is a school management system?', 'It is a digital environment that helps schools organize students, academics, attendance, staff, communication, finance and reporting in one connected place.'],
  ['Which school operations can it manage?', 'Common areas include admissions, student records, attendance, academic management, reports, communication and finance, depending on the school’s requirements and setup.'],
  ['Can it manage student records?', 'Yes, a student information system can centralize profile records, class placement, documents and school status information for the school.'],
  ['Can teachers record attendance?', 'This is commonly included as a class-based attendance workflow where teachers mark attendance and the data is stored in the system.'],
  ['Can parents access information?', 'Depending on the configuration, parent access can include communication, relevant academic updates and selected school information.'],
  ['Can the system manage academic records?', 'Academic workflows usually include classes, subjects, grades, performance views and report card preparation.'],
  ['Can finance be included?', 'Finance can be included as a module where relevant, such as fee tracking, payment records and revenue reporting.'],
  ['Can the system have different user roles?', 'Yes, role-based access is commonly used to control visibility and permissions based on the user’s role.'],
  ['Can the system send notifications?', 'Notifications can be configured depending on the actual implementation and communication channels.'],
  ['Can it connect to a school website?', 'A school website and school management system can be connected conceptually where the technical requirements and implementation support that relationship.'],
  ['Can existing systems be integrated?', 'Possible integrations depend on the actual application architecture, API availability and technical requirements.'],
  ['Can it be customized for our school?', 'Yes, school configuration often depends on structure, workflows, modules and operational needs.'],
  ['Can ILPHOTEX provide training and support?', 'Training and support can be discussed as part of the project scope and supported services.'],
  ['How do we request a quotation?', 'Use the quote form or contact the team with your school needs, modules and required workflows.'],
];

const checklistItems = [
  'Student records',
  'Attendance',
  'Academic records',
  'Teacher management',
  'Parent communication',
  'Finance',
  'Reports',
  'Documents',
  'Approvals',
  'Alerts',
  'Website',
  'Digital admissions',
  'School procurement',
];

const sectionHeading = ({ eyebrow, title, description, light = false }) => (
  <div className={`mx-auto max-w-3xl ${light ? 'text-white' : 'text-[#172033]'}`}>
    <p className={`text-[11px] font-black uppercase tracking-[0.2em] ${light ? 'text-blue-100' : 'text-[#0879C9]'}`}>
      {eyebrow}
    </p>
    <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
    {description && <p className={`mt-4 text-base leading-7 ${light ? 'text-blue-100' : 'text-slate-600'}`}>{description}</p>}
  </div>
);

function usePageMeta() {
  useEffect(() => {
    document.title = 'School Management System | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Modern school management solutions for student records, academics, attendance, teacher and parent communication, finance and connected school operations.'
      );
    }
  }, []);
}

export default function SchoolManagementSystem() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [activeCategory, setActiveCategory] = useState('Academic');
  const [activeModule, setActiveModule] = useState('Students');
  const [selectedRole, setSelectedRole] = useState('Administrator');
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [checkedItems, setCheckedItems] = useState([]);

  usePageMeta();

  const dashboardMockup = {
    Overview: {
      cards: [
        ['Students', '812', '+6.2%'],
        ['Teachers', '64', '+2'],
        ['Attendance', '94%', '+1.4%'],
        ['Fees', 'K 4.2M', '62%'],
      ],
      chartTitle: 'Attendance Trend',
      chartBars: [58, 62, 66, 68, 72, 78, 81, 84, 90, 92],
      feed: ['New student registered', 'Attendance recorded', 'Report published', 'Parent notification sent'],
    },
    Students: {
      cards: [
        ['Admissions', '142', 'This term'],
        ['Active Students', '812', 'Current'],
        ['Transfers', '18', 'Pending'],
        ['Documents', '91%', 'Updated'],
      ],
      chartTitle: 'Student Distribution',
      chartBars: [35, 42, 64, 56, 70, 52],
      feed: ['Student profile updated', 'New parent added', 'Document verified', 'Class assignment revised'],
    },
    Academics: {
      cards: [
        ['Classes', '18', 'Active'],
        ['Subjects', '42', 'Tracked'],
        ['Assessments', '126', 'This term'],
        ['Reports', '9', 'Ready'],
      ],
      chartTitle: 'Academic Performance',
      chartBars: [51, 58, 63, 72, 74, 80, 87],
      feed: ['Assessment published', 'Grade review scheduled', 'Progress report updated', 'Class timetable revised'],
    },
    Attendance: {
      cards: [
        ['Present', '516', 'Today'],
        ['Absent', '13', 'Today'],
        ['Late', '19', 'Today'],
        ['Excused', '8', 'Today'],
      ],
      chartTitle: 'Attendance Trend',
      chartBars: [48, 54, 59, 60, 66, 72, 75, 80, 85, 88],
      feed: ['Attendance submitted by teacher', 'Late entry reviewed', 'Class summary published', 'Absence follow-up actioned'],
    },
    Finance: {
      cards: [
        ['Expected', 'K 9.5M', 'Term'],
        ['Received', 'K 6.1M', 'Collected'],
        ['Outstanding', 'K 3.4M', 'Pending'],
        ['Recent', '64', 'Payments'],
      ],
      chartTitle: 'Fee Collection Overview',
      chartBars: [22, 28, 35, 41, 46, 58, 64, 70, 76, 82],
      feed: ['Fee record verified', 'Payment receipt issued', 'Expense approval requested', 'Finance summary published'],
    },
    Communication: {
      cards: [
        ['Announcements', '12', 'Active'],
        ['Messages', '84', 'Unread'],
        ['Events', '7', 'Scheduled'],
        ['Parents', 'Dormant', 'Ready'],
      ],
      chartTitle: 'Communication Activity',
      chartBars: [30, 42, 54, 62, 70, 75, 80, 83, 88, 94],
      feed: ['Term opening notice sent', 'Parent message reply pending', 'Event reminder scheduled', 'School bulletin published'],
    },
  };

  const toggleChecklist = (item) => {
    setCheckedItems((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  const currentDashboard = dashboardMockup[activeTab];
  const activeModuleInfo = moduleDetails[activeModule] || moduleDetails.Students;

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.75)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              School operating platform
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Run Your School From One Connected Platform.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Modern school management solutions that help organize student records, academics, attendance, staff, communication, finance, reporting and everyday school operations in one digital environment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Digitize My School <HiArrowLongRight size={18} />
              </Link>
              <a href="#platform" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Explore the System <HiArrowLongRight size={18} />
              </a>
            </div>
          </div>

          <div className="relative rounded-[30px] border border-white/15 bg-white/10 p-4 shadow-[0_40px_100px_rgba(10,18,38,0.42)] backdrop-blur-sm">
            <div className="rounded-[24px] border border-slate-200 bg-white p-3 shadow-xl">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#FB7185]" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                  <div className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Smart School Dashboard</div>
              </div>

              <div className="mt-3 grid gap-3 lg:grid-cols-[0.8fr_1.2fr]">
                <aside className="rounded-[18px] bg-[#f5f7fb] p-3">
                  <div className="mb-4 flex items-center gap-3 rounded-[12px] bg-white p-2 shadow-sm">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-[#edf6ff] text-[#173A9B] font-black">A</div>
                    <div>
                      <div className="text-xs font-black text-[#173A9B]">Academy</div>
                      <div className="text-[9px] uppercase tracking-[0.12em] text-slate-500">Private School</div>
                    </div>
                  </div>
                  <nav className="space-y-2 text-sm font-black text-slate-600">
                    {['Dashboard', 'Students', 'Academics', 'Attendance', 'Teachers & Staff', 'Parents', 'Finance', 'Communication', 'Reports', 'Settings'].map((item) => (
                      <div key={item} className={`rounded-xl px-3 py-2 ${item === 'Dashboard' ? 'bg-[#173A9B] text-white' : 'bg-white'}`}>
                        {item}
                      </div>
                    ))}
                  </nav>
                </aside>

                <div className="rounded-[18px] bg-[#f5f7fb] p-3">
                  <div className="flex flex-wrap gap-2">
                    {dashboardTabs.map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] transition ${activeTab === tab ? 'bg-[#173A9B] text-white' : 'bg-white text-[#173A9B]'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {currentDashboard.cards.map(([label, value, tag]) => (
                      <div key={label} className="rounded-[16px] bg-white p-3 shadow-sm">
                        <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                        <div className="mt-2 text-2xl font-black text-[#173A9B]">{value}</div>
                        <div className="mt-1 text-[10px] font-bold text-[#16A34A]">{tag}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
                    <div className="rounded-[16px] bg-white p-3 shadow-sm">
                      <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{currentDashboard.chartTitle}</div>
                      <div className="mt-3 flex h-24 items-end gap-1">
                        {currentDashboard.chartBars.map((height, idx) => (
                          <div key={`${height}-${idx}`} className="flex-1 rounded-t-md bg-[linear-gradient(180deg,#0879C9,#173A9B)]" style={{ height: `${height}%` }} />
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[16px] bg-white p-3 shadow-sm">
                      <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Recent activity</div>
                      <div className="mt-3 space-y-2 text-[11px] text-slate-600">
                        {currentDashboard.feed.map((item) => (
                          <div key={item} className="rounded-[10px] bg-[#f5f7fb] px-2 py-2">{item}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="platform" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <sectionHeading
            eyebrow="One School. One Connected System."
            title="Everything your school needs, connected in one digital environment"
            description="Instead of disconnected spreadsheets, paper records, messages, and separate tools, the school can organize important operations within one connected platform."
          />

          <div className="relative mt-12 rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-[420px] w-[420px] rounded-full border border-dashed border-[#c7d2fe]" />
            </div>
            <div className="relative grid gap-6 lg:grid-cols-[1.1fr_1.3fr_1.1fr]">
              <div className="space-y-4">
                {['Students', 'Academics', 'Attendance', 'Teachers', 'Parents'].map((item) => (
                  <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-center text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
                ))}
              </div>
              <div className="rounded-[28px] bg-[linear-gradient(135deg,#edf6ff,#dbeafe)] p-6 text-center shadow-inner">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">School Management Platform</div>
                <div className="mt-4 text-3xl font-black text-[#173A9B]">Connected School Operations</div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {['Finance', 'Communication', 'Reports', 'Documents', 'Administration', 'Security'].map((item) => (
                    <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {['Students', 'Academics', 'Attendance', 'Teachers', 'Parents'].map((item) => (
                  <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-center text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="System module ecosystem"
          title="A connected school system for academic, operational and communication workflows"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="flex flex-wrap gap-2">
              {Object.keys(moduleCategories).map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition ${activeCategory === category ? 'bg-[#173A9B] text-white' : 'bg-white text-[#173A9B]'}`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {moduleCategories[activeCategory].modules.map((module) => (
                <button
                  key={module}
                  type="button"
                  onClick={() => setActiveModule(module)}
                  className={`flex w-full items-center justify-between rounded-[16px] border px-4 py-3 text-left text-sm font-black transition ${activeModule === module ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-white text-[#173A9B]'}`}
                >
                  {module}
                  <HiArrowLongRight size={16} />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{moduleCategories[activeCategory].title}</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{activeModule}</h3>
            <p className="mt-3 text-base leading-7 text-slate-600">{moduleCategories[activeCategory].description}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[18px] bg-[#f5f7fb] p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Purpose</div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{activeModuleInfo.purpose}</p>
              </div>
              <div className="rounded-[18px] bg-[#f5f7fb] p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Sample UI</div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{activeModuleInfo.sample}</p>
              </div>
            </div>
            <div className="mt-6 rounded-[18px] border border-dashed border-[#bfdbfe] bg-[#edf6ff] p-4">
              <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Example workflow</div>
              <p className="mt-2 text-sm leading-6 text-slate-700">{activeModuleInfo.workflow}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Student information system"
          title="Know every student. Manage every record."
          description="Sample student information views help schools organize academic, attendance and support information without exposing real personal data."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex flex-wrap gap-2">
              {['Overview', 'Academics', 'Attendance', 'Finance', 'Documents'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className="rounded-full border border-slate-200 bg-[#f5f7fb] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]"
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-[24px] bg-[#f5f7fb] p-5">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-[#173A9B] text-xl font-black text-white">A</div>
                <div>
                  <div className="text-lg font-black text-[#173A9B]">Student A</div>
                  <div className="text-sm text-slate-600">Student ID: ST-2048 • Class: Grade 8</div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {['Name', 'Parent', 'Attendance', 'Academic performance', 'Fee status', 'Documents'].map((item) => (
                  <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Sample Student Details</div>
            <h3 className="mt-3 text-2xl font-black">Student Profile</h3>
            <div className="mt-6 space-y-3">
              {[
                ['Student ID', 'ST-2048'],
                ['Academic Year', '2026 / 2027'],
                ['Parent / Guardian', 'Parent A'],
                ['Attendance', '94%'],
                ['Academic Performance', 'Strong'],
                ['Fee Status', 'Up to date'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-[14px] bg-white/10 p-3 text-sm">
                  <span className="font-bold text-blue-100">{label}</span>
                  <span className="font-black">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Student registration workflow"
          title="Application → registration → class assignment → active record"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">
              {['Application', 'Registration', 'Class Assignment', 'Guardian', 'Documents', 'Active Record'].map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="rounded-full bg-[#173A9B] px-2 py-1 text-white">{idx + 1}</div>
                  <span>{step}</span>
                  {idx < 5 && <HiArrowLongRight size={12} />}
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {['Student name', 'Date of birth', 'Gender', 'Class', 'Parent / Guardian', 'Phone', 'Address', 'Emergency contact'].map((field) => (
                <label key={field} className="block">
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{field}</span>
                  <input className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]" placeholder="Sample value" />
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Sample registration summary</div>
            <h3 className="mt-3 text-2xl font-black">New student onboarding</h3>
            <div className="mt-6 space-y-3">
              {['Student name: Student A', 'Date of birth: 2015-08-02', 'Class: Grade 8', 'Parent: Parent A', 'Documents: Uploaded', 'Status: Active record ready'].map((line) => (
                <div key={line} className="rounded-[14px] bg-white/10 p-3 text-sm font-bold">{line}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Attendance management"
          title="See attendance clearly."
          description="A school can review attendance status by class, day, teacher or period with a sample dashboard designed for quick oversight."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="grid gap-3 sm:grid-cols-2">
              {['Present', 'Absent', 'Late', 'Excused'].map((item) => (
                <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-4">
                  <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{item}</div>
                  <div className="mt-3 text-2xl font-black text-[#173A9B]">{item === 'Present' ? '516' : item === 'Absent' ? '13' : item === 'Late' ? '19' : '8'}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Class view</div>
            <div className="mt-4 overflow-hidden rounded-[20px] border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#173A9B] text-white">
                  <tr>
                    <th className="p-3 font-black">Student</th>
                    <th className="p-3 font-black">Status</th>
                    <th className="p-3 font-black">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {['Student A', 'Student B', 'Student C'].map((student, idx) => (
                    <tr key={student} className="border-b border-slate-200">
                      <td className="p-3 font-bold text-[#173A9B]">{student}</td>
                      <td className="p-3">{idx === 0 ? 'Present' : idx === 1 ? 'Late' : 'Absent'}</td>
                      <td className="p-3">2026-09-26</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Attendance workflow"
          title="Teacher → class → record → school record → optional parent communication"
        />

        <div className="mx-auto mt-12 max-w-6xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-6">
            {['Teacher', 'Select Class', 'Mark Attendance', 'Submit', 'School Record', 'Parent Notification (Optional)'].map((step, idx) => (
              <div key={step} className="rounded-[18px] bg-white p-4 text-center shadow-sm">
                <div className="mx-auto mb-2 grid h-8 w-8 place-items-center rounded-full bg-[#173A9B] text-xs font-black text-white">{idx + 1}</div>
                <div className="text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Academic management"
          title="Turn academic records into useful information."
          description="Schools can organize classes, subjects, assessments, performance trends and school-wide academic reporting in a structured and readable way."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Academic overview</div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {['Classes', 'Subjects', 'Assessments', 'Performance'].map((item) => (
                <div key={item} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Performance trends</div>
            <div className="mt-4 flex h-28 items-end gap-2">
              {[36, 42, 51, 58, 63, 68, 75, 83].map((height, idx) => (
                <div key={height + idx} className="flex-1 rounded-t-xl bg-[linear-gradient(180deg,#8ab7ff,#173A9B)]" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Report card experience"
          title="School report cards can be reviewed, previewed and exported in a clearer format"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="rounded-[20px] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Student Report</div>
                  <div className="mt-2 text-xl font-black text-[#173A9B]">Student A</div>
                </div>
                <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">Term 1</div>
              </div>
              <div className="mt-5 space-y-2">
                {['English: 85', 'Mathematics: 90', 'Science: 88', 'Social Studies: 84', 'Attendance: 94%'].map((row) => (
                  <div key={row} className="flex items-center justify-between rounded-[12px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">
                    <span>{row.split(':')[0]}</span>
                    <span>{row.split(':')[1].trim()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[30px] bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Actions</div>
            <h3 className="mt-3 text-2xl font-black">Report actions</h3>
            <div className="mt-6 space-y-3">
              {['Preview', 'Print', 'Download PDF', 'Export'].map((action) => (
                <div key={action} className="rounded-[14px] bg-white/10 p-3 text-sm font-black">{action}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Teacher & staff management"
          title="Give school leaders a clear view of their team."
          description="A school can organize teacher assignments, departments, subjects and schedules with a sample staff overview that is clear and easy to navigate."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {['Teachers', 'Administrative Staff', 'Departments', 'Assigned Classes'].map((item) => (
                <div key={item} className="rounded-[16px] bg-[#f5f7fb] p-4">
                  <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{item}</div>
                  <div className="mt-2 text-xl font-black text-[#173A9B]">{item === 'Teachers' ? '64' : item === 'Administrative Staff' ? '18' : item === 'Departments' ? '12' : '42'}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Teacher Dashboard</div>
            <div className="mt-4 space-y-3">
              {['My Classes', 'Today’s Tasks', 'Quick Actions'].map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Parent communication portal"
          title="Keep parents connected to the school."
          description="A parent portal can provide a clear mobile-friendly view of attendance updates, notices, academic information and fee communication."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-slate-200 bg-[#f5f7fb] p-4 shadow-xl">
            <div className="mx-auto max-w-[320px] rounded-[28px] border border-slate-200 bg-white p-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="text-sm font-black text-[#173A9B]">Parent App</div>
                <div className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
              </div>
              <div className="mt-4 space-y-3">
                {['Announcements', 'Attendance', 'Academic info', 'Events', 'Fees', 'Messages'].map((item) => (
                  <div key={item} className="rounded-[12px] bg-[#edf6ff] p-3 text-sm font-black text-[#173A9B]">{item}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Communication flow</div>
            <div className="mt-5 grid gap-3 md:grid-cols-4">
              {['School Admin', 'Message', 'Parent', 'Read / Response'].map((step, idx) => (
                <div key={step} className="rounded-[16px] bg-[#f5f7fb] p-3 text-center text-sm font-black text-[#173A9B]">
                  <div className="mb-2 text-[10px] uppercase tracking-[0.12em] text-[#0879C9]">{idx + 1}</div>
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School communication center"
          title="Announcements, event updates and direct communication in one place"
        />

        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="flex flex-wrap gap-2">
            {['Announcements', 'Messages', 'Notifications', 'Events'].map((tab) => (
              <button
                key={tab}
                type="button"
                className="rounded-full border border-slate-200 bg-[#f5f7fb] px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]"
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-[22px] bg-[#f5f7fb] p-5">
            <div className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample message</div>
            <h3 className="text-2xl font-black text-[#173A9B]">Term Opening Notice</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">This sample communication board demonstrates how a school can send a term opening notice to selected parent groups, staff or class audiences.</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Finance module"
          title="Bring school financial information into one view."
          description="Finance-related workflows can help schools track expected fees, received payments and outstanding balances in a more organized way."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {['Expected Fees', 'Received', 'Outstanding', 'Recent Payments'].map((label) => (
                <div key={label} className="rounded-[18px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                  <div className="mt-2 text-xl font-black text-[#173A9B]">{label === 'Expected Fees' ? 'K 9.5M' : label === 'Received' ? 'K 6.1M' : label === 'Outstanding' ? 'K 3.4M' : '64'}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Payment integration concept</div>
            <div className="mt-5 grid gap-3">
              {['Parent', 'Payment', 'School Account / Payment Flow', 'Transaction Record', 'Receipt'].map((step) => (
                <div key={step} className="rounded-[14px] bg-white/10 p-3 text-sm font-black">{step}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Director dashboard"
          title="Know what is happening in your school — even when you are away."
          description="Sample school owner dashboards help leadership understand engagement, academic movement, approvals and operational attention areas."
        />

        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {['Enrollment', 'Attendance', 'Academic Overview', 'Fees'].map((item) => (
              <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{item}</div>
                <div className="mt-2 text-xl font-black text-[#173A9B]">{item === 'Enrollment' ? '812' : item === 'Attendance' ? '94%' : item === 'Academic Overview' ? 'Strong' : 'K 6.1M'}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[20px] bg-[#f5f7fb] p-4">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Requires attention</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {['Pending approval', 'Attendance issue', 'Outstanding finance item', 'New admission request', 'Important announcement'].map((alert) => (
                <div key={alert} className="rounded-[14px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{alert}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Approval center"
          title="Put important decisions through the right workflow."
        />
        <div className="mx-auto mt-12 max-w-7xl grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {['Admission request', 'Expense request', 'Staff request', 'Document approval'].map((item) => (
            <div key={item} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Pending</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{item}</h3>
              <div className="mt-4 flex gap-2">
                <button type="button" className="rounded-full bg-[#173A9B] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-white">Approve</button>
                <button type="button" className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B]">Reject</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School reporting center"
          title="Turn school data into decisions."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-5">
          {['Academic', 'Attendance', 'Finance', 'People', 'Operations'].map((category) => {
            const categoryItems =
              category === 'Academic'
                ? ['Performance', 'Grades', 'Class reports']
                : category === 'Attendance'
                  ? ['Student attendance', 'Class attendance', 'Trends']
                  : category === 'Finance'
                    ? ['Fees', 'Collections', 'Outstanding']
                    : category === 'People'
                      ? ['Students', 'Staff', 'Enrollment']
                      : ['Events', 'Activities', 'Requests'];

            return (
              <div key={category} className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{category}</div>
                <div className="mt-4 space-y-2 text-sm font-black text-[#173A9B]">
                  {categoryItems.map((item) => (
                    <div key={item} className="rounded-[12px] bg-[#f5f7fb] p-2">{item}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School calendar & events"
          title="Keep the school calendar organized."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <div key={day} className="rounded-[12px] bg-white p-2">{day}</div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-7 gap-2 text-center text-sm">
              {Array.from({ length: 35 }).map((_, index) => (
                <div key={index} className={`rounded-[12px] p-2 ${index === 5 || index === 11 || index === 20 ? 'bg-[#173A9B] text-white' : 'bg-white text-slate-600'}`}>
                  {index + 1}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Event schedule</div>
            <div className="mt-4 space-y-3">
              {['Parent Meeting', 'Examination', 'Sports Day', 'Graduation', 'School Trip'].map((event) => (
                <div key={event} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{event}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Document management"
          title="Keep important school documents organized."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {['Policies', 'Forms', 'Reports', 'Certificates', 'Notices', 'Student Documents', 'Staff Documents', 'Uploads'].map((item) => (
              <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-4 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Role-based access control"
          title="The right people see the right information."
          description="Actual permissions depend on system configuration, roles and authorization setup."
        />

        <div className="mx-auto mt-12 max-w-7xl overflow-hidden rounded-[30px] border border-slate-200 bg-[#f5f7fb] shadow-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#173A9B] text-white">
              <tr>
                <th className="p-4 font-black">Role</th>
                <th className="p-4 font-black">Primary View</th>
                <th className="p-4 font-black">Typical Access</th>
                <th className="p-4 font-black">Approval</th>
                <th className="p-4 font-black">Data Scope</th>
              </tr>
            </thead>
            <tbody>
              {roleMatrix.map(([role, primaryView, access, approval, scope]) => (
                <tr key={role} className="border-b border-slate-200">
                  <td className="p-4 font-black text-[#173A9B]">{role}</td>
                  <td className="p-4 text-slate-700">{primaryView}</td>
                  <td className="p-4 text-slate-700">{access}</td>
                  <td className="p-4 text-slate-700">{approval}</td>
                  <td className="p-4 text-slate-700">{scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Security & audit log"
          title="Built around controlled access and traceable action history."
          description="This visual sequence shows how access, permission and action can be tracked in a structured environment."
        />

        <div className="mx-auto mt-12 max-w-7xl grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-3 text-center text-sm font-black text-[#173A9B]">
              {['Login', 'Role', 'Permission', 'Action', 'Audit Record'].map((step) => (
                <div key={step} className="rounded-[16px] bg-[#f5f7fb] p-3">{step}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample audit log</div>
            <div className="mt-4 space-y-3">
              {['User logged in', 'Student record updated', 'Grade submitted', 'Announcement published', 'Approval completed'].map((item) => (
                <div key={item} className="rounded-[14px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Login experience"
          title="Welcome to your school"
          description="A sample multi-role sign-in interface for administrator, teacher, parent and student access."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-3 text-center">
              {['Administrator', 'Teacher', 'Parent', 'Student'].map((role) => (
                <button key={role} type="button" onClick={() => setSelectedRole(role)} className={`w-full rounded-[14px] px-4 py-3 text-sm font-black ${selectedRole === role ? 'bg-[#173A9B] text-white' : 'bg-white text-[#173A9B]'}`}>
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample login</div>
            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Email / Username</span>
                <input className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]" placeholder="sample@school.org" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Password</span>
                <input type="password" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]" placeholder="••••••••" />
              </label>
              <button type="button" className="w-full rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white">Sign In</button>
              <div className="text-center text-sm font-black text-[#173A9B]">Forgot Password?</div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Smart school command center"
          title="See the school at a glance."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {['Academic', 'Attendance', 'Finance', 'Communication'].map((item) => (
              <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{item}</div>
                <div className="mt-3 text-xl font-black text-[#173A9B]">Overview</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[22px] bg-[#f5f7fb] p-4">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">System alerts</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {['Attendance issue', 'Pending approval', 'New admission', 'Fee update', 'Announcement', 'Report ready'].map((alert) => (
                <div key={alert} className="rounded-[14px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{alert}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Mobile school management"
          title="The school goes with you."
          description="Sample mobile views help show how a school overview might look for leaders, teachers and parents on mobile devices."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3">
          {['Owner', 'Teacher', 'Parent'].map((role) => (
            <div key={role} className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-4 shadow-xl">
              <div className="mx-auto max-w-[220px] rounded-[24px] border border-slate-200 bg-white p-4 shadow-lg">
                <div className="mb-4 flex items-center justify-between">
                  <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{role}</div>
                  <div className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                </div>
                <div className="space-y-2">
                  {['Overview', 'Attendance', 'Alerts', 'Communication'].map((item) => (
                    <div key={item} className="rounded-[12px] bg-[#edf6ff] p-2 text-xs font-black text-[#173A9B]">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School operations automation"
          title="Reduce repetitive school administration."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {['Attendance → Record → Report → Notification', 'Admission → Review → Approval → Student Record', 'Assessment → Marks → Grades → Report Card', 'Finance → Payment → Receipt → Report'].map((item) => (
            <div key={item} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Automation concept</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Smart alerts"
          title="An alert center for attention and operational awareness"
        />
        <div className="mx-auto mt-12 max-w-6xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="flex flex-wrap gap-2">
            {['All', 'Academic', 'Finance', 'Operations', 'Communication'].map((filter) => (
              <button key={filter} type="button" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">
                {filter}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {['Attendance issue', 'Pending approval', 'New admission', 'Fee record update', 'New announcement', 'Report ready'].map((alert) => (
              <div key={alert} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{alert}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School system architecture"
          title="A professional SaaS-style architecture view"
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-4 text-center text-sm font-black text-[#173A9B]">
            {['Users', 'Application', 'Modules', 'Data / services'].map((layer) => (
              <div key={layer} className="rounded-[18px] bg-[#f5f7fb] p-4">{layer}</div>
            ))}
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            {['Owner', 'Admin', 'Teacher', 'Parent', 'Student'].map((user) => (
              <div key={user} className="rounded-[14px] bg-[#edf6ff] p-3 text-sm font-black text-[#173A9B]">{user}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Connect your existing digital tools"
          title="Possible integrations depend on technical requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {['Payment systems', 'SMS', 'Email', 'WhatsApp', 'School website', 'Learning systems', 'Accounting tools', 'Identity / auth', 'APIs'].map((item) => (
            <div key={item} className="rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School website connection"
          title="Your school website and your school system can be connected conceptually."
        />
        <div className="mx-auto mt-12 max-w-7xl grid gap-8 lg:grid-cols-2">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Public website</div>
            <div className="mt-4 space-y-3">
              {['Admissions', 'Announcements', 'Contact'].map((item) => (
                <div key={item} className="rounded-[14px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School system</div>
            <div className="mt-4 space-y-3">
              {['Student records', 'Academics', 'Attendance', 'Finance', 'Communication'].map((item) => (
                <div key={item} className="rounded-[14px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School procurement concept"
          title="From school need to school order."
          description="Optional ordering workflows can support requests for books, uniforms, stationery, printing and other school necessities."
        />

        <div className="mx-auto mt-12 max-w-7xl grid gap-6 md:grid-cols-3">
          {['School Admin', 'Select Supplies', 'Submit Order', 'Approval', 'Supplier / ILPHOTEX', 'Order Status'].map((step) => (
            <div key={step} className="rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 text-sm font-black text-[#173A9B] shadow-sm">{step}</div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Implementation journey"
          title="From school requirements to digital platform"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
          {['Understand', 'Configure', 'Design', 'Develop', 'Test', 'Train', 'Launch', 'Support'].map((step, idx) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">0{idx + 1}</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Who is it for?"
          title="School system audiences and operational focus"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {['School Owners', 'School Directors', 'Administrators', 'Teachers', 'Parents', 'Students'].map((item) => (
            <div key={item} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Audience</div>
              <h3 className="mt-3 text-xl font-black text-[#173A9B]">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School size / configuration"
          title="Recommended module sets can vary by school type"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {['Nursery / ECD', 'Primary', 'Secondary', 'Combined'].map((schoolType) => (
            <div key={schoolType} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School Type</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{schoolType}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Sample dashboard showcase"
          title="Three ways the same system can be organized"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3">
          {['Administrator Dashboard', 'Teacher Dashboard', 'Parent Dashboard'].map((dashboard) => (
            <div key={dashboard} className="rounded-[26px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Interactive sample</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{dashboard}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Sample configuration packages"
          title="Conceptual package ideas for a school platform"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            ['School Core', 'Students, classes, attendance, basic reports'],
            ['School Professional', 'Core, academics, teachers, parents, communication'],
            ['Smart School', 'Professional, finance, approvals, alerts, advanced reports'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample configuration</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Tell us what your school needs"
          title="A simple consultation form for school system planning"
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-5 md:grid-cols-2">
            {['School Name', 'Contact Person', 'Phone / WhatsApp', 'School Level', 'Current System', 'Biggest Challenge', 'Modules Needed', 'Parent Communication', 'Finance', 'Reports', 'Website', 'Integrations'].map((field) => (
              <label key={field} className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{field}</span>
                <input className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]" />
              </label>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white">
              Request a School System Consultation <HiArrowLongRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Is your school ready?"
          title="Your digital school needs checklist"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2">
          {checklistItems.map((item) => {
            const checked = checkedItems.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleChecklist(item)}
                className={`flex items-center gap-3 rounded-[18px] border px-4 py-3 text-left text-sm font-black transition ${checked ? 'border-[#16A34A] bg-[#ecfdf5] text-[#166534]' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B]'}`}
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${checked ? 'border-[#16A34A] bg-[#16A34A] text-white' : 'border-slate-300 bg-white text-slate-400'}`}>{checked ? '✓' : ''}</span>
                {item}
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Why ILPHOTEX"
          title="Why build your school digital platform with ILPHOTEX?"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {[
            ['School-Focused', 'Designed around school operations and communication realities.'],
            ['Modular', 'Different schools can require different modules and workflows.'],
            ['Connected', 'Digital services can be structured to work together where supported.'],
            ['Practical', 'Built around real school workflows instead of technology alone.'],
            ['Scalable', 'Designed so additional modules can be considered as requirements grow.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="FAQ"
          title="Common questions about school management systems"
        />
        <div className="mx-auto mt-10 max-w-4xl space-y-3">
          {faqItems.map(([question, answer], index) => (
            <div key={question} className="rounded-[18px] border border-slate-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => setSelectedFaq(selectedFaq === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]"
              >
                {question}
                <HiChevronDown className={`shrink-0 transition-transform ${selectedFaq === index ? 'rotate-180' : ''}`} size={18} />
              </button>
              {selectedFaq === index && <p className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiSparkles className="mx-auto text-blue-100" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to Build a Smarter School?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Bring your school’s important information, workflows, communication and reporting into a more connected digital environment.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Digitize My School <HiArrowLongRight size={18} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Request a Quote <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
