import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowLongRight,
  HiArrowPath,
  HiBolt,
  HiBuildingOffice2,
  HiCamera,
  HiCheckCircle,
  HiChevronDown,
  HiCloudArrowUp,
  HiComputerDesktop,
  HiCpuChip,
  HiLockClosed,
  HiMagnifyingGlass,
  HiMapPin,
  HiServerStack,
  HiShieldCheck,
  HiSignal,
  HiSquare3Stack3D,
  HiWifi,
} from 'react-icons/hi2';

const trustItems = [
  ['Connected', 'Reliable network infrastructure designed around the environment.'],
  ['Secure', 'Security-conscious CCTV and network configuration.'],
  ['Organized', 'Structured cabling and professionally planned installations.'],
  ['Scalable', 'Solutions that can grow as the organization grows.'],
];

const services = [
  {
    title: 'Network Setup & Configuration',
    description: 'Router, switch and LAN configuration designed to help devices connect reliably and consistently.',
    icon: HiNetworkIcon,
    accent: 'from-[#4917EC] to-[#173A9B]',
    bullets: ['Router configuration', 'LAN setup', 'Device connectivity', 'Basic troubleshooting'],
  },
  {
    title: 'CCTV Camera Installation',
    description: 'Camera placement, cabling and recording setup to support operational visibility and monitoring.',
    icon: HiCamera,
    accent: 'from-[#173A9B] to-[#0879C9]',
    bullets: ['Camera placement planning', 'Cable connection', 'Recording setup', 'Basic remote viewing'],
  },
  {
    title: 'Structured Cabling',
    description: 'Organized, labeled and planned cabling to support clear, maintainable infrastructure.',
    icon: HiSquare3Stack3D,
    accent: 'from-[#0879C9] to-[#45a3ff]',
    bullets: ['Ethernet cabling', 'Patch panels', 'Cable labeling', 'Rack organization'],
  },
  {
    title: 'WiFi & Internet Solutions',
    description: 'WiFi coverage planning and connectivity support for offices, schools and other operational spaces.',
    icon: HiWifi,
    accent: 'from-[#0f5db5] to-[#4917EC]',
    bullets: ['Access point placement', 'Coverage planning', 'Router configuration', 'Guest WiFi concepts'],
  },
  {
    title: 'Network Security & Monitoring',
    description: 'Security-conscious network setup and device monitoring concepts designed around the environment.',
    icon: HiShieldCheck,
    accent: 'from-[#173A9B] to-[#4917EC]',
    bullets: ['Access control concepts', 'Device monitoring', 'Firewall setup', 'Firmware planning'],
  },
  {
    title: 'Network Maintenance & Troubleshooting',
    description: 'Support for connectivity problems, WiFi issues, network disconnections and device communication challenges.',
    icon: HiArrowPath,
    accent: 'from-[#0d7ad9] to-[#173A9B]',
    bullets: ['Connectivity issues', 'Device communication', 'Configuration review', 'Network expansion'],
  },
];

const envTabs = {
  Business: {
    title: 'Business infrastructure',
    nodes: ['Internet', 'Router', 'Switch', 'Staff Computers', 'WiFi', 'Printers', 'CCTV'],
  },
  School: {
    title: 'School environment',
    nodes: ['Internet', 'School Router', 'Switch', 'Administration', 'Computer Lab', 'WiFi', 'CCTV'],
  },
  Office: {
    title: 'Office setup',
    nodes: ['Internet', 'Router', 'Switch', 'Workstations', 'VoIP', 'WiFi', 'Security'],
  },
  Shop: {
    title: 'Shop or retail setup',
    nodes: ['Internet', 'Router', 'Switch', 'POS', 'CCTV', 'WiFi', 'Front Desk'],
  },
  Organization: {
    title: 'Institutional setup',
    nodes: ['Internet', 'Firewall', 'Switch', 'Staff Systems', 'Shared Devices', 'WiFi', 'CCTV'],
  },
  'Residential / Small Site': {
    title: 'Small-site solution',
    nodes: ['Internet', 'Router', 'Switch', 'Laptops', 'WiFi', 'CCTV', 'Storage'],
  },
};

const faqItems = [
  ['Can ILPHOTEX install both networking and CCTV?', 'Yes. ILPHOTEX can provide networking and CCTV installation services according to the required scope and agreed solution.'],
  ['Can you install WiFi for a school?', 'Yes. WiFi solutions can be planned according to building layout, number of users and expected coverage areas.'],
  ['Can you install CCTV in a business?', 'Yes. CCTV installation can include camera placement, cabling, recording equipment and testing based on the agreed design.'],
  ['Do you provide network maintenance?', 'Maintenance and troubleshooting can be provided according to the service arrangement and agreement.'],
  ['Can you work with an existing network?', 'Yes. An existing infrastructure can be assessed before deciding whether to maintain, improve or replace components.'],
  ['Do I need a site assessment?', 'A site assessment is often useful for determining equipment, coverage needs, cable routes and installation requirements.'],
  ['Can you help with a school computer lab network?', 'Yes. ILPHOTEX can help plan connectivity for computers, internet, WiFi, printers and other supported systems.'],
  ['Do you provide the equipment?', 'Equipment sourcing depends on the agreed project scope and quotation.'],
];

const guideOptions = [
  {
    key: 'My WiFi is weak',
    area: 'WiFi coverage/configuration',
    next: 'A site and network assessment can help confirm coverage gaps, access point placement and basic configuration needs.',
  },
  {
    key: 'My CCTV is not working',
    area: 'Camera/network/recording system',
    next: 'A technical inspection can help identify whether the problem is related to power, cabling, connectivity, recording setup or configuration.',
  },
  {
    key: 'I need a new network',
    area: 'Network planning and installation',
    next: 'A site assessment can help define the required devices, routes, network design and installation approach.',
  },
  {
    key: 'I need cameras installed',
    area: 'CCTV planning and installation',
    next: 'Coverage requirements, camera locations and monitoring goals should be reviewed before installation.',
  },
  {
    key: 'My cables are disorganized',
    area: 'Structured cabling',
    next: 'A structured cabling review can help identify cable routes, labeling needs and organization requirements.',
  },
  {
    key: 'My network keeps disconnecting',
    area: 'Connectivity/network configuration',
    next: 'Troubleshooting may involve reviewing cabling, device settings, switch/router configuration and connection stability.',
  },
];

const maintenanceChecklist = [
  'Network device review',
  'Cable inspection',
  'WiFi performance review',
  'CCTV camera check',
  'Recording system check',
  'Storage review',
  'Router/switch configuration review',
  'Software/firmware update planning',
  'Backup/configuration review',
  'General system testing',
];

const equipment = {
  network: ['Routers', 'Network Switches', 'WiFi Access Points', 'Patch Panels', 'Network Racks'],
  cctv: ['CCTV Cameras', 'NVR/DVR Systems', 'Monitors', 'PoE Equipment', 'Storage Devices'],
  infrastructure: ['Ethernet Cables', 'Network Outlets', 'Connectors', 'Cable Management', 'Mounting Accessories'],
};

const siteAssessmentChecklist = [
  'Building layout',
  'Number of users',
  'Existing network equipment',
  'WiFi coverage',
  'CCTV coverage areas',
  'Cable routes',
  'Equipment location',
  'Future expansion',
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${light ? 'text-white' : ''}`}>
      <p className={`text-[11px] font-black uppercase tracking-[0.2em] ${light ? 'text-blue-100' : 'text-[#0879C9]'}`}>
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

function HiNetworkIcon({ size = 22, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 10h12M8 7V5m8 2V5M9 18h6M12 14v4M6 18.5A2.5 2.5 0 0 1 3.5 16V9.5A2.5 2.5 0 0 1 6 7h12a2.5 2.5 0 0 1 2.5 2.5V16A2.5 2.5 0 0 1 18 18.5H6Z" />
    </svg>
  );
}

function InfrastructureVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] rounded-[30px] border border-white/15 bg-[#f5f7fb] p-5 shadow-[0_30px_80px_rgba(23,58,155,0.18)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(73,23,236,0.14),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(8,121,201,0.10),transparent_35%)]" />
      <div className="relative">
        <div className="flex justify-center">
          <div className="rounded-2xl bg-[linear-gradient(135deg,#4917EC,#173A9B)] px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg">
            Internet
          </div>
        </div>

        <div className="mx-auto mt-5 h-14 w-px bg-slate-300" />

        <div className="mx-auto mt-2 grid max-w-[300px] grid-cols-3 gap-3">
          <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Router</div>
          </div>
          <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Switch</div>
          </div>
          <div className="rounded-2xl bg-white p-3 text-center shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Server</div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          {['PCs', 'WiFi', 'Printers', 'CCTV'].map((label) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#173A9B]">{label}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
          {['Network Online', '12 Devices Connected', 'CCTV System Active', 'WiFi Coverage: Good'].map((pill) => (
            <span key={pill} className="rounded-full border border-[#dfe9ff] bg-white px-3 py-1.5 shadow-sm">
              {pill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function usePageMeta() {
  useEffect(() => {
    document.title = 'Networking & CCTV Installation Services | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Professional networking, WiFi, structured cabling, CCTV installation, network security and IT infrastructure solutions for businesses, schools and organizations.'
      );
    }
  }, []);
}

export default function NetworkingCCTV() {
  const [selectedTab, setSelectedTab] = useState('Business');
  const [selectedGuide, setSelectedGuide] = useState('My WiFi is weak');
  const [openFaq, setOpenFaq] = useState(0);

  usePageMeta();

  const activeGuide = guideOptions.find((item) => item.key === selectedGuide) || guideOptions[0];

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_50%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">
              Networking &amp; CCTV Installation
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Connect Your Business. Protect What Matters.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Professional networking, WiFi, structured cabling and CCTV solutions designed to keep your business,
              school or organization connected, secure and easier to manage.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Request a Quote <HiArrowLongRight size={19} />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15"
              >
                Explore Our Services <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="relative">
            <InfrastructureVisual />
            <div className="absolute -left-3 top-12 rounded-2xl bg-white px-3 py-2 text-xs font-black text-[#173A9B] shadow-xl sm:-left-8">
              <span className="block text-[#16A34A]">Network Online</span>
              <span className="mt-1 block text-slate-500">Connected</span>
            </div>
            <div className="absolute -right-4 bottom-8 rounded-2xl bg-white px-3 py-2 text-xs font-black text-[#173A9B] shadow-xl sm:-right-8">
              <span className="block text-[#0879C9]">CCTV System Active</span>
              <span className="mt-1 block text-slate-500">Monitoring</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          {trustItems.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="One Infrastructure"
          title="One Infrastructure. Multiple Connected Systems."
          description="ILPHOTEX helps businesses, schools and organizations plan, install and maintain network and security infrastructure according to their operational needs."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="grid gap-4">
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Internet</div>
              <div className="mx-auto h-8 w-px bg-slate-300" />
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Router / Firewall</div>
              <div className="mx-auto h-8 w-px bg-slate-300" />
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Network Switch</div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {['Computers', 'Printers', 'WiFi Access Points', 'CCTV Cameras'].map((node) => (
                  <div key={node} className="rounded-[18px] border border-slate-200 bg-[#f5f7fb] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">
                    {node}
                  </div>
                ))}
              </div>
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Servers &amp; Other Devices</div>
            </div>
          </div>

          <div className="space-y-4">
            {[
              ['Connected workspaces', 'Computers, printers and shared systems need dependable network access.'],
              ['Secure access', 'CCTV and network devices should be planned with security in mind.'],
              ['Better management', 'A well-organized infrastructure is easier to support and expand.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our Networking & CCTV Services"
          title="Infrastructure Solutions Designed Around Real Environments"
          description="Our core services cover network design, cabling, WiFi, security installation and ongoing technical support for business, school and institutional environments."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, description, icon: Icon, accent, bullets }) => (
            <article key={title} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div className={`bg-gradient-to-br ${accent} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur-sm text-white">
                    <Icon size={22} />
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/80">Service</span>
                </div>
                <div className="mt-5 rounded-[22px] bg-white/10 p-4 text-white backdrop-blur-sm">
                  <div className="flex flex-wrap gap-2">
                    {bullets.map((item) => (
                      <span key={item} className="rounded-full bg-white/10 px-2 py-1 text-[8px] font-black uppercase tracking-[0.12em] text-white/90">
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
                  Learn More <HiArrowLongRight size={15} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Can We Connect?"
          title="Infrastructure Solutions for Different Environments"
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(envTabs).map((tab) => (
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
            <div className="mb-5 text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{envTabs[selectedTab].title}</div>
            <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
              {envTabs[selectedTab].nodes.map((node, index) => (
                <div key={node} className="relative flex items-center justify-center">
                  <div className="w-full rounded-[18px] border border-slate-200 bg-[#f5f7fb] p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                    {node}
                  </div>
                  {index < envTabs[selectedTab].nodes.length - 1 && (
                    <div className="absolute -right-1 top-1/2 hidden h-px w-4 -translate-y-1/2 bg-slate-300 xl:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="See Your Space From the Right Places"
          title="CCTV Coverage Visual"
          description="Camera placement should be determined according to the site layout, security objectives, privacy considerations and applicable requirements."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-[linear-gradient(135deg,#edf6ff,#ffffff)] p-6 shadow-xl">
          <div className="relative mx-auto h-[420px] max-w-4xl rounded-[28px] border border-slate-200 bg-white p-4 shadow-inner">
            <div className="absolute inset-x-12 top-10 h-20 rounded-[30px] border-2 border-dashed border-[#173A9B]/20" />
            <div className="absolute left-10 top-28 h-48 w-24 rounded-[22px] border-2 border-slate-200 bg-[#f5f7fb]" />
            <div className="absolute right-12 top-24 h-44 w-28 rounded-[22px] border-2 border-slate-200 bg-[#f5f7fb]" />
            <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-[#0879C9]/40" />
            <div className="absolute left-16 top-12 rounded-full bg-[#173A9B] p-2 text-white shadow-lg"><HiMapPin size={14} /></div>
            <div className="absolute left-32 top-24 rounded-full bg-[#173A9B] p-2 text-white shadow-lg"><HiCamera size={14} /></div>
            <div className="absolute right-20 top-20 rounded-full bg-[#0879C9] p-2 text-white shadow-lg"><HiCamera size={14} /></div>
            <div className="absolute left-1/2 top-20 rounded-full bg-[#173A9B] p-2 text-white shadow-lg"><HiCamera size={14} /></div>
            <div className="absolute bottom-14 left-12 rounded-full bg-[#173A9B] p-2 text-white shadow-lg"><HiCamera size={14} /></div>
            <div className="absolute bottom-12 right-16 rounded-full bg-[#173A9B] p-2 text-white shadow-lg"><HiCamera size={14} /></div>

            {[
              ['Entrance', 'left-16 top-8'],
              ['Reception', 'left-32 top-36'],
              ['Parking', 'right-16 top-12'],
              ['Corridor', 'left-14 bottom-10'],
              ['Office', 'right-16 bottom-12'],
              ['Classroom', 'left-1/2 top-10'],
            ].map(([label, pos]) => (
              <div key={label} className={`absolute ${pos} rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm`}>
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="CCTV System Architecture"
          title="A Simple, Understandable Security Setup"
        />
        <div className="mx-auto mt-12 max-w-6xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-5">
            {['CCTV Cameras', 'PoE / Network Switch', 'NVR / Recording System', 'Monitor', 'Authorized Viewing Device'].map((node, index) => (
              <div key={node} className="relative flex items-center justify-center">
                <div className="w-full rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {node}
                </div>
                {index < 4 && <div className="absolute -right-2 hidden h-px w-4 bg-[#0879C9] md:block" />}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[20px] bg-[#f5f7fb] p-4 text-sm leading-6 text-slate-600">
            CCTV systems may include camera placement, power/data connectivity, recording and monitoring depending on the site and agreed solution.
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="A Network Built Around Your Operations"
          title="Illustrative Network Architecture"
          description="This is a conceptual example of how networking infrastructure can be organized to support users, systems and security devices."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-6">
            {['Internet', 'Router / Firewall', 'Core Network Switch', 'Office Computers', 'WiFi Access Points', 'CCTV'].map((node) => (
              <div key={node} className="rounded-[18px] border border-slate-200 bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {node}
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {['Printers', 'Servers', 'Other Devices'].map((node) => (
              <div key={node} className="rounded-[18px] border border-slate-200 bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {node}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From Cable Chaos to Organized Infrastructure"
          title="Before &amp; After"
          description="An illustrative concept showing the difference between a disorganized setup and a well-planned infrastructure layout."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[30px] border border-red-200 bg-red-50 p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#DC2626]">Before</div>
            <div className="mt-5 space-y-4">
              {['Tangled cables', 'Poorly organized equipment', 'Weak WiFi coverage', 'Disconnected devices', 'Difficult troubleshooting'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[18px] bg-white p-3 text-sm font-bold text-slate-700 shadow-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-green-200 bg-green-50 p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#16A34A]">After</div>
            <div className="mt-5 space-y-4">
              {['Organized network rack', 'Labeled cables', 'Proper access point placement', 'Connected devices', 'Structured infrastructure'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[18px] bg-white p-3 text-sm font-bold text-slate-700 shadow-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our Installation Process"
          title="From Needs to Support"
          description="A practical process helps ensure the network and CCTV design fit the environment and the organization’s requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-3">
          {[
            ['01', 'Understand', 'We learn about the organization’s needs and environment.'],
            ['02', 'Assess', 'We review the site, devices, connectivity and security requirements.'],
            ['03', 'Plan', 'We design the appropriate network or CCTV solution.'],
            ['04', 'Install', 'We install and configure the required equipment and infrastructure.'],
            ['05', 'Test', 'We test connectivity, devices, cameras and system functionality.'],
            ['06', 'Support', 'We provide maintenance and support according to the agreed scope.'],
          ].map(([step, title, text]) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-4xl font-black text-[#0879C9]/30">{step}</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="The Right Solution Starts With the Site"
          title="Site Assessment"
          description="Networking and CCTV requirements can vary depending on building size, users, device count, cable routes, building structure and future growth considerations."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-xl">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10"><HiMagnifyingGlass size={22} /></span>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Assessment</div>
                <div className="mt-2 text-2xl font-black">Site Review</div>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {siteAssessmentChecklist.map((item) => (
                <div key={item} className="rounded-xl border border-white/15 bg-white/10 p-3 text-xs font-black uppercase tracking-[0.12em]">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Building size and layout', 'The size and structure of the space can affect the number of access points, cable routes and camera placements.'],
                ['Users and devices', 'The number of users and connected devices can influence network capacity and design.'],
                ['Existing infrastructure', 'A review of current equipment and connectivity helps identify what can be improved or retained.'],
                ['Future growth', 'Planning for future expansion can help avoid rework or unnecessary changes later.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[20px] bg-white p-4 shadow-sm">
                  <h3 className="font-black text-[#173A9B]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0f2d6f]">
            Request a Site Assessment <HiArrowLongRight size={18} />
          </Link>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Network Equipment Showcase"
          title="Common Equipment Involved In Modern Infrastructure"
          description="Equipment may include a range of devices depending on the site, project scope and agreed quotation."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {Object.entries(equipment).map(([group, items]) => (
            <div key={group} className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">
                {group === 'network' ? 'Network Equipment' : group === 'cctv' ? 'CCTV Equipment' : 'Infrastructure'}
              </div>
              <div className="mt-5 space-y-3">
                {items.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-[16px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]">
                      {group === 'network' ? <HiServerStack size={14} /> : group === 'cctv' ? <HiCamera size={14} /> : <HiSquare3Stack3D size={14} />}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Technology Infrastructure for Schools"
          title="School Networking & CCTV"
          description="ILPHOTEX can help schools plan reliable connectivity and security infrastructure according to their operational needs."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#edf6ff,#ffffff)] p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {['Administration', 'Computer Lab', 'Classrooms', 'Staff Room', 'Reception', 'Library', 'WiFi', 'CCTV'].map((item) => (
                <div key={item} className="rounded-[18px] border border-slate-200 bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Reliable connectivity', 'Network planning can help support classrooms, offices and shared devices.'],
                ['Infrastructure visibility', 'CCTV and networking can be coordinated for a more organized environment.'],
                ['Support planning', 'The right setup can help reduce complexity and improve maintenance readiness.'],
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
          eyebrow="Keep Your Business Connected"
          title="Business Networking"
          description="Networking supports computers, printers, internet, WiFi, business systems, CCTV and shared operational resources."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-xl">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10"><HiBuildingOffice2 size={22} /></span>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Business</div>
                <div className="mt-2 text-2xl font-black">Connectivity</div>
              </div>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {['Computers', 'Printers', 'Internet', 'WiFi', 'Business Systems', 'CCTV', 'Shared Resources', 'Communication'].map((item) => (
                <div key={item} className="rounded-xl border border-white/15 bg-white/10 p-3 text-xs font-black uppercase tracking-[0.12em]">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Operational continuity', 'A dependable network supports daily operations and communications.'],
                ['Shared access', 'Network design can help connect staff, devices and business systems more efficiently.'],
                ['Security integration', 'CCTV and network systems can be planned as part of one infrastructure approach.'],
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
          eyebrow="Sample Network Health Dashboard"
          title="Interactive Network Health Demo"
          description="Sample Interface — Not a Live Network Monitoring Tool"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Network Status</div>
                <div className="mt-2 text-2xl font-black text-[#173A9B]">Online</div>
              </div>
              <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-xs font-black text-[#173A9B]">Healthy</div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ['Connected Devices', '18'],
                ['WiFi Access Points', '3'],
                ['CCTV Cameras', '8'],
                ['Alerts', '1'],
                ['Internet Status', 'Stable'],
                ['System Uptime', '99.2%'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[18px] bg-[#f5f7fb] p-4">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
                  <div className="mt-2 text-xl font-black text-[#173A9B]">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Network Status', 'Online'],
                ['WiFi Status', 'Good'],
                ['CCTV Status', 'Active'],
                ['Security Alerts', '1 pending review'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-[18px] bg-white p-4 shadow-sm">
                  <span className="text-sm font-black uppercase tracking-[0.12em] text-[#173A9B]">{label}</span>
                  <span className="text-sm font-bold text-slate-600">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Do You Need Help With?"
          title="Interactive Service Guide"
          description="This guide provides general guidance only. A technical assessment may be required to identify the actual cause."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {guideOptions.map(({ key }) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedGuide(key)}
                className={`w-full rounded-[18px] border px-4 py-3 text-left font-black transition ${selectedGuide === key ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {key}
              </button>
            ))}
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Recommended next step</div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{activeGuide.key}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[20px] bg-white p-4 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Possible area</div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{activeGuide.area}</p>
              </div>
              <div className="rounded-[20px] bg-[#edf6ff] p-4 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Recommended action</div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{activeGuide.next}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Keep Your Infrastructure Healthy"
          title="Maintenance"
          description="A regular maintenance review can help identify potential issues before they affect operations."
        />
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {maintenanceChecklist.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-[18px] border border-slate-200 bg-white p-4 shadow-sm">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]">
                <HiCheckCircle size={16} />
              </span>
              <span className="font-bold text-[#173A9B]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Security & Privacy"
          title="Responsible CCTV and Network Use"
          description="CCTV and networking decisions should account for security, privacy considerations and the operational needs of the environment."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-xl">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10"><HiLockClosed size={22} /></span>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Security</div>
                <div className="mt-2 text-2xl font-black">Best Practices</div>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Restrict access', 'Secure device configuration', 'Strong credentials', 'Authorized monitoring', 'Privacy-aware placement', 'Regular updates'].map((item) => (
                <div key={item} className="rounded-xl border border-white/15 bg-white/10 p-3 text-xs font-black uppercase tracking-[0.12em]">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Access control', 'Systems should be configured to limit unnecessary access and protect sensitive data.'],
                ['Responsible placement', 'Camera placement should consider the space, purpose and applicable policies or requirements.'],
                ['Data handling', 'Recorded footage and system information should be handled in a secure and authorized manner.'],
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
          eyebrow="Why Work With ILPHOTEX?"
          title="Practical, Clear and Scalable Infrastructure Support"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-5">
          {[
            ['Practical Solutions', 'Solutions designed around the customer’s actual environment.'],
            ['One Technology Partner', 'Networking and CCTV can be planned alongside other ICT services.'],
            ['Clear Communication', 'The proposed solution can be explained before implementation.'],
            ['Scalable Thinking', 'Future growth can be considered when planning infrastructure.'],
            ['Ongoing Support', 'Support can continue after installation according to the agreed scope.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Benefit</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Questions About Networking & CCTV" />
          <div className="mt-10 space-y-3">
            {faqItems.map(([question, answer], idx) => (
              <div key={question} className="rounded-xl border border-slate-200 bg-[#f5f7fb]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]"
                >
                  {question}
                  <HiChevronDown className={`shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} size={18} />
                </button>
                {openFaq === idx && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-white shadow-lg">
            <HiSignal size={24} />
          </div>
          <h2 className="mt-6 text-3xl font-black sm:text-5xl">Ready to Connect and Protect Your Infrastructure?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Tell us about your network, WiFi or CCTV requirements and we’ll help you identify the right next step.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a Quote <HiArrowLongRight size={19} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Contact ILPHOTEX <HiArrowLongRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[24px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-lg">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Request support</div>
            <h3 className="mt-4 text-2xl font-black">Need a tailored solution?</h3>
            <p className="mt-3 text-sm leading-6 text-blue-100">
              Share your connectivity or security requirements so we can review the suitable next step.
            </p>
            <div className="mt-6 grid gap-3">
              {['Full Name', 'Organization', 'Phone Number', 'Email', 'Service Needed', 'Location'].map((label) => (
                <div key={label} className="rounded-xl border border-white/15 bg-white/10 p-3 text-xs font-black uppercase tracking-[0.12em]">
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-black text-[#173A9B]">Full Name</label>
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Your name" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-black text-[#173A9B]">Organization</label>
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="School / Business / NGO" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-black text-[#173A9B]">Phone Number</label>
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Phone" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-black text-[#173A9B]">Email</label>
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Email address" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-[#173A9B]">Service Needed</label>
              <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]">
                <option>Network Setup</option>
                <option>CCTV Installation</option>
                <option>Structured Cabling</option>
                <option>WiFi</option>
                <option>Network Troubleshooting</option>
                <option>Network Security</option>
                <option>Maintenance</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-[#173A9B]">Location</label>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Town / Area" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-[#173A9B]">Number of Devices / Cameras</label>
              <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="e.g. 12 devices / 6 cameras" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-[#173A9B]">Description of Requirement</label>
              <textarea rows="4" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-[#0879C9]" placeholder="Tell us about your requirement" />
            </div>

            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0f2d6f]">
              Request a Quote <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
