import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiBuildingOffice2,
  HiCheckCircle,
  HiChevronDown,
  HiCloudArrowUp,
  HiComputerDesktop,
  HiCpuChip,
  HiCircleStack,
  HiExclamationTriangle,
  HiFlag,
  HiGlobeAlt,
  HiLockClosed,
  HiMagnifyingGlass,
  HiServerStack,
  HiShieldCheck,
  HiSignal,
  HiSparkles,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';

const issueItems = [
  'Computer Won’t Start',
  'Computer Is Slow',
  'Virus / Suspicious Software',
  'Security Concern',
  'Lost or Inaccessible Data',
  'Network / Connectivity Problem',
  'Software Error',
  'System Needs Maintenance',
];

const supportServices = [
  {
    title: 'Hardware Diagnostics & Repair',
    description: 'We diagnose hardware problems and help identify issues affecting laptops, desktops and other supported computer equipment.',
    icon: HiCpuChip,
    chips: ['RAM', 'SSD / HDD', 'Battery', 'Screen', 'Cooling'],
    accent: 'from-[#4917EC] to-[#173A9B]',
  },
  {
    title: 'Software Troubleshooting',
    description: 'We help identify and resolve common operating-system, application, driver and configuration problems.',
    icon: HiComputerDesktop,
    chips: ['OS', 'Drivers', 'Settings', 'Apps', 'Errors'],
    accent: 'from-[#173A9B] to-[#0879C9]',
  },
  {
    title: 'Virus Removal & Security',
    description: 'We help identify unwanted or malicious software and improve the security of supported devices.',
    icon: HiShieldCheck,
    chips: ['Scan', 'Threats', 'Protection', 'Updates', 'Safe Setup'],
    accent: 'from-[#0879C9] to-[#4ec3ff]',
  },
  {
    title: 'Data Recovery & Backup',
    description: 'We help with appropriate data-recovery situations and establish practical backup approaches to reduce the risk of data loss.',
    icon: HiCircleStack,
    chips: ['Backup', 'Recovery', 'Cloud', 'Drive', 'Files'],
    accent: 'from-[#0f5db5] to-[#4917EC]',
  },
  {
    title: 'Preventive Maintenance',
    description: 'Regular maintenance can help identify potential problems, improve system reliability and keep devices running efficiently.',
    icon: HiWrenchScrewdriver,
    chips: ['Updates', 'Health', 'Cleanup', 'Checks', 'Performance'],
    accent: 'from-[#173A9B] to-[#4917EC]',
  },
];

const carePoints = [
  ['Professional diagnostics', HiCheckCircle],
  ['Practical solutions', HiCheckCircle],
  ['Security-conscious support', HiShieldCheck],
  ['Preventive maintenance', HiSparkles],
];

const processSteps = [
  ['01', 'Report', 'Tell us what is happening.'],
  ['02', 'Diagnose', 'We identify the likely cause of the issue.'],
  ['03', 'Recommend', 'We explain the appropriate solution or next step.'],
  ['04', 'Repair / Configure', 'We carry out the agreed repair, configuration or support work.'],
  ['05', 'Test', 'We check that the supported system is functioning as expected.'],
  ['06', 'Follow Up', 'Where appropriate, we provide maintenance recommendations or ongoing support.'],
];

const businessNeeds = [
  'Computer setup',
  'Software troubleshooting',
  'User support',
  'Device maintenance',
  'Data backup',
  'Security assistance',
  'Network-related troubleshooting',
  'IT recommendations',
];

const schoolNeeds = [
  'Computer labs',
  'School office computers',
  'Network troubleshooting',
  'Device security',
  'Data backup',
  'Staff IT support',
  'Printer troubleshooting',
  'System maintenance',
];

const deviceSupport = [
  ['Laptop', 'Portable devices and performance issues.'],
  ['Desktop', 'System troubleshooting and upgrades.'],
  ['Printer', 'Connection and print quality support.'],
  ['Monitor', 'Display and connectivity troubleshooting.'],
  ['Keyboard & Mouse', 'Input device issues and setup.'],
  ['Network Equipment', 'Connectivity and shared network support.'],
  ['Storage Devices', 'Drive and backup support considerations.'],
  ['Other Supported IT Equipment', 'Supported equipment may include additional hardware depending on scope.'],
];

const diagnosticOptions = [
  {
    key: 'Computer Slow',
    area: 'Performance and storage usage',
    next: 'Review startup programs, storage health and system load.',
    support: 'Performance check and maintenance review.',
  },
  {
    key: 'Computer Won’t Start',
    area: 'Power, startup sequence and system boot',
    next: 'Check basic power, boot status and startup configuration.',
    support: 'Diagnostics and repair planning for the device.',
  },
  {
    key: 'Virus Concern',
    area: 'Security and system integrity',
    next: 'Review active processes, security settings and suspicious software.',
    support: 'Security review and malware cleanup support.',
  },
  {
    key: 'Software Error',
    area: 'Applications and operating system settings',
    next: 'Check updates, app integrity and configuration issues.',
    support: 'Troubleshooting and corrective configuration support.',
  },
  {
    key: 'Data Problem',
    area: 'Files, backup status and storage access',
    next: 'Assess storage access, backups and recovery options.',
    support: 'Backup guidance and appropriate data support.',
  },
  {
    key: 'Other',
    area: 'General IT issue review',
    next: 'Describe the device, symptoms and what changed before the issue began.',
    support: 'Review and recommend the most suitable support path.',
  },
];

const faqList = [
  ['Can you repair laptops and desktop computers?', 'Yes. We can assess and support common laptop and desktop issues depending on the problem and the scope of support required.'],
  ['Can you diagnose a computer that will not start?', 'Yes. We can review the likely startup issue and recommend the most suitable next step.'],
  ['Can you help with slow computers?', 'Yes. We can review possible causes such as performance load, storage health and system configuration.'],
  ['Can you remove viruses and unwanted software?', 'Yes. We can help identify and remove unwanted software and review security settings on supported devices.'],
  ['Can you help recover lost data?', 'Yes. We can assess appropriate recovery options and discuss any limitations based on the scenario and device condition.'],
  ['Can you help set up backups?', 'Yes. We can discuss practical backup approaches to reduce the risk of future data loss.'],
  ['Do you provide preventive maintenance?', 'Yes. Regular maintenance helps identify emerging issues before they disrupt operations.'],
  ['Can you support school computer labs?', 'Yes. We can support school technology environments, including office devices, labs and general maintenance needs.'],
  ['Can you help businesses with IT problems?', 'Yes. We can assist with common business technology problems, support needs and practical recommendations.'],
  ['Do you provide ongoing IT support?', 'Ongoing support can be discussed depending on the client’s requirements and the type of support needed.'],
  ['How much does computer repair cost?', 'The cost depends on the problem, required work, device type and support scope. We can discuss the best next step after reviewing your issue.'],
  ['How long does a repair take?', 'Repair time depends on the issue, parts required and testing needed. We can provide a more realistic estimate after diagnosis.'],
];

const supportTypes = [
  ['One-Time Repair', 'For a specific computer or technical issue.'],
  ['Preventive Maintenance', 'For regular device health checks and maintenance.'],
  ['Business IT Support', 'For organizations that need ongoing technical assistance.'],
  ['School IT Support', 'For schools managing multiple technology resources.'],
  ['Custom IT Support', 'For specific technical requirements.'],
];

const checklist = [
  'System updates',
  'Security review',
  'Storage check',
  'Performance review',
  'Backup check',
  'Software cleanup',
  'Hardware inspection',
  'Basic system health review',
];

const healthStats = [
  ['CPU', 'Healthy'],
  ['Memory', 'Good'],
  ['Storage', 'Good'],
  ['Security', 'Protected'],
  ['Updates', 'Available'],
  ['Backup', 'Recent'],
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${light ? 'text-white' : ''}`}>
      <p className={`text-xs font-black uppercase tracking-[0.2em] ${light ? 'text-blue-100' : 'text-[#0879C9]'}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className={`mt-4 text-base leading-7 ${light ? 'text-blue-100' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

function DeviceMockup() {
  return (
    <div className="relative mx-auto w-[360px] max-w-full rounded-[32px] border-[8px] border-[#173A9B] bg-[#f3f8ff] p-3 shadow-2xl">
      <div className="rounded-[24px] bg-white p-4 shadow-inner">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-slate-200" />

        <div className="rounded-[22px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-4 text-white">
          <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-[0.2em] text-blue-100">
            <span>Diagnostics</span>
            <span className="rounded-full bg-white/15 px-2 py-1">Live</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2">
            {healthStats.map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white/10 p-2 text-center">
                <div className="text-[8px] uppercase tracking-[0.18em] text-blue-100">{label}</div>
                <div className="mt-2 text-sm font-black">{value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-[#F5F7FB] p-3">
            <div>
              <div className="text-[9px] font-black uppercase tracking-[0.18em] text-[#0879C9]">System</div>
              <div className="mt-1 text-sm font-black text-[#173A9B]">Operational</div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf6ff] text-[#173A9B]">
              <HiShieldCheck size={17} />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-[0.16em] text-[#173A9B]">
              <span>Backup</span>
              <span className="text-green-600">Recent</span>
            </div>
            <div className="mt-3 flex h-12 items-end gap-1">
              {[24, 36, 52, 58, 72, 66].map((height, index) => (
                <span key={index} className="flex-1 rounded-t bg-[#0879C9]" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HealthDashboard() {
  return (
    <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Sample Diagnostic Dashboard</div>
          <div className="mt-2 text-2xl font-black text-[#173A9B]">System Health</div>
        </div>
        <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-xs font-black text-[#173A9B]">Protected</div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {healthStats.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
            <div className="mt-3 text-lg font-black text-[#173A9B]">{value}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">System status</span>
          <span className="text-xs font-black text-green-600">Operational</span>
        </div>
        <div className="mt-4 flex h-24 items-end gap-2">
          {[30, 50, 42, 75, 60, 88, 76].map((height, index) => (
            <span key={index} className="flex-1 rounded-t bg-[#173A9B]" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SupportProcessVisual() {
  return (
    <div className="rounded-[32px] bg-[linear-gradient(135deg,#f5f7fb,#edf6ff)] p-6 shadow-xl">
      <div className="grid gap-4 md:grid-cols-6">
        {['DEVICE', 'DIAGNOSTICS', 'PROBLEM IDENTIFIED', 'REPAIR / CONFIGURATION', 'TESTING', 'READY'].map((step, index) => (
          <div key={step} className="relative flex items-center justify-center">
            <div className="w-full rounded-[20px] bg-white p-4 text-center shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{index + 1}</div>
              <div className="mt-3 text-xs font-black text-[#173A9B]">{step}</div>
            </div>
            {index < 5 && <div className="absolute -right-2 top-1/2 hidden h-0.5 w-4 -translate-y-1/2 bg-[#0879C9] md:block" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function usePageMeta() {
  useEffect(() => {
    document.title = 'Computer Repair & IT Support Services | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'ILPHOTEX LTD provides computer repair, diagnostics, software troubleshooting, security support, data backup and preventive IT maintenance for businesses, schools and organizations.'
      );
    }
  }, []);
}

export default function ComputerRepair() {
  const [selectedIssue, setSelectedIssue] = useState('Computer Slow');
  const [openFaq, setOpenFaq] = useState(null);
  const [checkedItems, setCheckedItems] = useState({
    'System updates': true,
    'Security review': true,
    'Storage check': false,
    'Performance review': true,
    'Backup check': false,
    'Software cleanup': false,
    'Hardware inspection': false,
    'Basic system health review': true,
  });

  usePageMeta();

  const activeTeamIssue = diagnosticOptions.find((item) => item.key === selectedIssue) || diagnosticOptions[0];

  const toggleChecklist = (item) => {
    setCheckedItems((current) => ({ ...current, [item]: !current[item] }));
  };

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate bg-[linear-gradient(125deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.12fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-blue-100">
              Computer Repair &amp; IT Support
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-black tracking-tight sm:text-6xl">
              Keep Your Technology Running Smoothly
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Reliable computer repair, maintenance and IT support for businesses, schools,
              organizations and individuals. We help diagnose technical problems, restore systems and
              keep your technology working efficiently.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Request IT Support <HiArrowLongRight size={19} />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/20"
              >
                Explore Our Services <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="relative">
            <DeviceMockup />
            <div className="absolute -left-4 top-8 rounded-xl bg-white px-4 py-3 text-xs font-black text-[#173A9B] shadow-xl sm:-left-8">
              <span className="block text-[#16A34A]">System Checked</span>
              <span className="mt-1 block text-slate-500">Device health</span>
            </div>
            <div className="absolute -right-3 bottom-10 rounded-xl bg-white px-4 py-3 text-xs font-black text-[#173A9B] shadow-xl sm:-right-8">
              <span className="block text-[#0879C9]">Backup Completed</span>
              <span className="mt-1 block text-slate-500">Secure status</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white px-6 py-6">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Having a Computer or IT Problem?</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {issueItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSelectedIssue(item === 'Computer Is Slow' ? 'Computer Slow' : item === 'Computer Won’t Start' ? 'Computer Won’t Start' : item === 'Virus / Suspicious Software' ? 'Virus Concern' : item === 'Software Error' ? 'Software Error' : item === 'Lost or Inaccessible Data' ? 'Data Problem' : item === 'Network / Connectivity Problem' ? 'Other' : item === 'Security Concern' ? 'Virus Concern' : 'Other')}
                className="rounded-full border border-slate-200 bg-[#f5f7fb] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] transition hover:border-[#0879C9] hover:text-[#0879C9]"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {carePoints.map(([label, Icon]) => (
            <div key={label} className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-[#F5F7FB]">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]">
                <Icon size={18} />
              </span>
              <span className="font-bold text-[#173A9B]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our IT Services"
          title="Support for the Problems That Interrupt Your Work"
          description="We help diagnose technical issues, review device health and recommend practical solutions based on the issue and your environment."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {supportServices.map(({ title, description, icon: Icon, chips, accent }) => (
            <article key={title} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div className={`bg-gradient-to-br ${accent} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                    <Icon size={22} />
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/80">Service</span>
                </div>
                <div className="mt-6 rounded-[22px] bg-white/10 p-4 text-white backdrop-blur-sm">
                  <div className="flex flex-wrap gap-2">
                    {chips.map((chip) => (
                      <span key={chip} className="rounded-full bg-white/15 px-2 py-1 text-[8px] font-black uppercase tracking-[0.12em]">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-black text-[#173A9B]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                <button type="button" className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#0879C9] transition group-hover:gap-3">
                  Learn More <HiArrowLongRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Check Your Computer’s Health"
          title="Sample Diagnostic Dashboard"
          description="This demonstration shows how a health review can summarize device condition and system status without acting as a live scan."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex justify-center">
            <DeviceMockup />
          </div>
          <HealthDashboard />
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From Technical Problems to Practical Solutions"
          title="A Clearer Path From Issue to Resolution"
        />
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-3">
          <div className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#DC2626]">Before</div>
            <ul className="mt-5 space-y-3 text-slate-600">
              {['Slow computer', 'Frequent errors', 'Security warnings', 'Storage problems', 'No backup strategy'].map((item) => (
                <li key={item} className="flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-[#edf6ff] text-3xl text-[#173A9B]">↓</div>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-[#edf6ff] p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#16A34A]">After</div>
            <ul className="mt-5 space-y-3 text-slate-600">
              {['Diagnosed issue', 'Improved configuration', 'Security review', 'Storage management', 'Backup approach'].map((item) => (
                <li key={item} className="flex items-center gap-3"><span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="How We Handle Your IT Problem"
          title="A Structured Support Process"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-3">
          {processSteps.map(([number, title, description]) => (
            <div key={number} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-4xl font-black text-[#0879C9]/30">{number}</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From Diagnosis to Repair"
          title="A Practical Service Workflow"
        />
        <SupportProcessVisual />
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="IT Support for Businesses"
          title="Technology Support That Helps Teams Focus on Their Work"
          description="Reliable technology support helps teams spend less time dealing with technical problems and more time focusing on their work."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-xl">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10"><HiBuildingOffice2 size={22} /></span>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Business Support</div>
                <div className="mt-2 text-2xl font-black">Operations</div>
              </div>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {businessNeeds.map((item) => (
                <div key={item} className="rounded-xl border border-white/15 bg-white/10 p-3 text-xs font-black uppercase tracking-[0.12em]">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Reliable device support', 'Computer and system support for everyday business use.'],
                ['Practical issue resolution', 'A clear path for technical problems affecting work continuity.'],
                ['Security and maintenance', 'Support designed to reduce common risks and stability issues.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[20px] bg-white p-4 shadow-sm">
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
          eyebrow="IT Support for Schools"
          title="Technology Support That Keeps Learning and Administration Running"
          description="Schools depend on reliable technology for administration, teaching, communication and daily operations. ILPHOTEX can provide practical IT support around those needs."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#edf6ff,#ffffff)] p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {schoolNeeds.map((item) => (
                <div key={item} className="rounded-[20px] border border-slate-200 bg-white p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['School environments', 'Support for classrooms, offices and shared technology spaces.'],
                ['Device reliability', 'Help with everyday computer issues affecting teaching and operations.'],
                ['Maintenance planning', 'A practical approach to keeping systems steady and manageable.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[20px] bg-white p-4 shadow-sm">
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
          eyebrow="What Can We Help With?"
          title="Support for Common Devices and Technology"
          description="Supported equipment may include a variety of devices and hardware depending on the service scope and the issue involved."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deviceSupport.map(([title, description]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf6ff] text-[#173A9B]">
                {title.includes('Laptop') ? <HiComputerDesktop size={20} /> : title.includes('Desktop') ? <HiComputerDesktop size={20} /> : title.includes('Printer') ? <HiGlobeAlt size={20} /> : title.includes('Monitor') ? <HiSignal size={20} /> : title.includes('Keyboard') ? <HiWrenchScrewdriver size={20} /> : title.includes('Network') ? <HiServerStack size={20} /> : <HiCircleStack size={20} />}
              </div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Keep Your Devices Safer"
          title="Practical Security Support for Everyday Use"
          description="We help improve device security through practical checks, configuration and maintenance."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Security review', HiLockClosed],
            ['Malware and virus checks', HiShieldCheck],
            ['Software updates', HiSparkles],
            ['Account and security settings', HiMagnifyingGlass],
            ['Backup planning', HiCloudArrowUp],
            ['Safe computing practices', HiCheckCircle],
          ].map(([label, Icon]) => (
            <div key={label} className="flex items-center gap-4 rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf6ff] text-[#173A9B]">
                <Icon size={20} />
              </span>
              <span className="font-bold text-[#173A9B]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Protect Important Data Before You Need It"
          title="A Backup Strategy Reduces Data Loss Risk"
          description="A practical backup strategy helps reduce the impact of hardware failure, accidental deletion and other data-loss situations."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Backup Flow</span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">Protected</span>
            </div>
            <div className="mt-8 space-y-4">
              {['Computer', 'Backup', 'External Storage / Cloud', 'Recovery'].map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-sm font-black">{index + 1}</div>
                  <div className="text-sm font-bold tracking-[0.12em] uppercase text-blue-100">{step}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Assess the risk', 'Understand which files, systems and data are most important to protect.'],
                ['Choose a practical backup approach', 'A backup plan should match the device, workflow and risk level.'],
                ['Review recovery readiness', 'Planning for recovery helps reduce disruption when a problem occurs.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[20px] bg-white p-4 shadow-sm">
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
          eyebrow="Prevent Problems Before They Become Bigger Problems"
          title="Maintenance Checklist"
          description="A regular check helps keep devices stable and reduces the risk of unexpected issues."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {checklist.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => toggleChecklist(item)}
              className={`flex items-center gap-3 rounded-[20px] border p-4 text-left shadow-sm transition ${checkedItems[item] ? 'border-[#16A34A] bg-green-50 text-[#173A9B]' : 'border-slate-200 bg-[#f5f7fb] text-slate-700'
                }`}
            >
              <span className={`grid h-8 w-8 place-items-center rounded-lg ${checkedItems[item] ? 'bg-[#16A34A] text-white' : 'bg-white text-[#173A9B]'}`}>
                {checkedItems[item] ? <HiCheckCircle size={18} /> : <HiExclamationTriangle size={18} />}
              </span>
              <span className="font-bold">{item}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Choose the Support You Need"
          title="Support Plans That Fit Different Requirements"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-5">
          {supportTypes.map(([title, description]) => (
            <div key={title} className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Support</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Tell Us What Is Wrong"
          title="Request Support"
          description="Use the form preview to describe the device, issue and contact details."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[24px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-lg">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Support request</div>
            <h3 className="mt-4 text-2xl font-black">Need a fast answer?</h3>
            <p className="mt-3 text-sm leading-6 text-blue-100">
              Share your device type and the issue you are facing so we can review the right next step.
            </p>
            <div className="mt-6 space-y-3 text-sm text-blue-100">
              <div className="rounded-xl bg-white/10 p-3">Device type</div>
              <div className="rounded-xl bg-white/10 p-3">Problem category</div>
              <div className="rounded-xl bg-white/10 p-3">Description</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-black text-[#173A9B]">Name</label>
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Your name" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-black text-[#173A9B]">Organization</label>
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="School / Business / Individual" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-black text-[#173A9B]">Phone</label>
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Phone number" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-black text-[#173A9B]">Email</label>
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Email address" />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-black text-[#173A9B]">Device Type</label>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Laptop / Desktop / Printer / Other" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-black text-[#173A9B]">Problem Category</label>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Slow computer / security / backup / other" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-black text-[#173A9B]">Problem Description</label>
              <textarea rows="4" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Describe what is happening" />
            </div>
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0d2d6f]">
              Request Support <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Interactive Service Guide"
          title="Choose a Problem"
          description="This is a front-end demonstration only and is not a real diagnostic tool."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {diagnosticOptions.map(({ key }) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedIssue(key)}
                className={`w-full rounded-[18px] border px-4 py-3 text-left font-black transition ${selectedIssue === key ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {key}
              </button>
            ))}
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0879C9]">Recommended next step</div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{activeTeamIssue.key}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[20px] bg-[#f5f7fb] p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Possible area</div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{activeTeamIssue.area}</p>
              </div>
              <div className="rounded-[20px] bg-[#edf6ff] p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">ILPHOTEX support</div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{activeTeamIssue.support}</p>
              </div>
            </div>
            <div className="mt-5 rounded-[20px] border border-slate-200 bg-[#f5f7fb] p-4">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Recommended next step</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{activeTeamIssue.next}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions About Computer Repair & IT Support" />
          <div className="mt-10 space-y-3">
            {faqList.map(([question, answer], index) => (
              <div key={question} className="rounded-xl border border-slate-200 bg-[#f5f7fb]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B] focus:outline-none focus:ring-2 focus:ring-[#0879C9]"
                >
                  {question}
                  <HiChevronDown className={`shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} size={19} />
                </button>
                {openFaq === index && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiComputerDesktop className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Need Help With Your Computer or IT System?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Tell us what is happening and what equipment or system is affected. We can help you understand the problem and determine the appropriate next step.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request IT Support <HiArrowLongRight size={19} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Contact ILPHOTEX <HiArrowLongRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
