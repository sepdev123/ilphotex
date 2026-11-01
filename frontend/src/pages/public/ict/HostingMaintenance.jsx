import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowLongRight,
  HiBellAlert,
  HiBolt,
  HiChartBar,
  HiCheckCircle,
  HiChevronDown,
  HiCloud,
  HiCpuChip,
  HiDocumentText,
  HiGlobeAlt,
  HiLockClosed,
  HiServer,
  HiServerStack,
  HiShieldCheck,
  HiSignal,
  HiSparkles,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';

const trustCards = [
  ['Reliable Hosting', 'Infrastructure selected according to project requirements.'],
  ['Secure', 'Security-conscious hosting and maintenance practices.'],
  ['Backups', 'Backup planning and configuration according to the agreed scope.'],
  ['Monitoring', 'Website and application health can be monitored where supported.'],
  ['Maintenance', 'Updates and technical maintenance help keep systems healthy.'],
];

const services = [
  {
    title: 'Reliable Cloud / Web Hosting',
    icon: HiCloud,
    description: 'Hosting options are selected according to the website or application’s technical requirements, including environment configuration, storage, bandwidth considerations and deployment support.',
    bullets: ['Website hosting', 'Application hosting', 'Environment setup', 'Deployment support'],
    accent: 'from-[#4917EC] to-[#173A9B]',
  },
  {
    title: 'SSL Certificates & Security',
    icon: HiLockClosed,
    description: 'SSL/TLS helps secure communication between a website and its visitors by enabling HTTPS, but website security also depends on configuration, updates and multi-layer protections.',
    bullets: ['HTTPS', 'Security configuration', 'TLS setup', 'Layered protection'],
    accent: 'from-[#173A9B] to-[#0879C9]',
  },
  {
    title: 'Backups & Recovery',
    icon: HiServer,
    description: 'Backup frequency and retention depend on the agreed hosting and maintenance scope. A reliable backup plan supports recovery when issues occur.',
    bullets: ['Backup planning', 'Recovery support', 'Retention review', 'Disaster preparedness'],
    accent: 'from-[#0879C9] to-[#4EA8FF]',
  },
  {
    title: 'Website Monitoring',
    icon: HiSignal,
    description: 'Monitoring can help flag issues such as downtime, technical faults, unusual activity or configuration concerns when supported by the system.',
    bullets: ['Health checks', 'Alerts', 'Response review', 'Technical monitoring'],
    accent: 'from-[#173A9B] to-[#4917EC]',
  },
  {
    title: 'Performance Optimization',
    icon: HiChartBar,
    description: 'Performance depends on hosting environment, code quality, images, scripts, database use and third-party services. Optimization focuses on what will improve speed and stability.',
    bullets: ['Caching review', 'Asset optimization', 'Technical review', 'Page speed analysis'],
    accent: 'from-[#0D7AD9] to-[#173A9B]',
  },
  {
    title: 'Routine Maintenance',
    icon: HiWrenchScrewdriver,
    description: 'Regular maintenance helps keep websites and applications healthy through updates, technical checks, backup reviews and issue investigation.',
    bullets: ['Updates', 'Security review', 'Backup review', 'Support'],
    accent: 'from-[#173A9B] to-[#0A55D4]',
  },
];

const maintenanceItems = [
  ['Updates', 'Software, plugins and dependencies can be checked where applicable.'],
  ['Security Review', 'Configurations and potential issues can be reviewed.'],
  ['Backup Review', 'Backup processes can be confirmed according to the agreed scope.'],
  ['Performance Review', 'Loading and technical performance issues can be identified.'],
  ['Error Review', 'Broken pages or technical problems can be investigated.'],
  ['Content Support', 'Agreed website content updates can be supported.'],
  ['Domain & SSL', 'Expiration and configuration can be monitored where applicable.'],
  ['Technical Support', 'Reported website and application issues can be reviewed.'],
];

const hostingTypes = [
  ['Business Websites', 'Company websites and corporate pages.'],
  ['School Websites', 'School websites, information portals and related systems.'],
  ['E-commerce Websites', 'Online stores and product platforms.'],
  ['Web Applications', 'Custom web-based systems where hosting requirements are supported.'],
  ['Landing Pages', 'Campaign and marketing pages.'],
  ['Management Systems', 'Web-based business or organizational systems.'],
];

const faqItems = [
  ['What is website hosting?', 'Website hosting provides the environment where website or application files and related data are stored and made accessible online.'],
  ['What is the difference between hosting and maintenance?', 'Hosting provides the environment where the website or application runs; maintenance includes ongoing technical work such as updates, checks, backups and issue resolution according to the agreed scope.'],
  ['Do you provide SSL certificates?', 'SSL/TLS configuration can be included depending on the hosting and service arrangement.'],
  ['Do you provide backups?', 'Backup configuration can be provided according to the agreed service scope and retention requirements.'],
  ['Can you host a school website?', 'Yes, school websites and related web platforms can be hosted based on their technical requirements.'],
  ['Can you migrate my existing website?', 'Existing websites can be assessed for migration requirements depending on the current environment and technical setup.'],
  ['Can you register a domain?', 'Domain registration and management services can be discussed depending on the domain extension and requirements.'],
  ['Will hosting make my website faster?', 'Hosting can affect performance, but website speed also depends on code, images, database, third-party services and other factors.'],
  ['Do you provide 24/7 monitoring?', 'Monitoring options depend on the hosting and maintenance arrangement.'],
  ['Is my website completely secure with SSL?', 'No. SSL protects information in transit, but website security requires multiple layers including configuration, updates, access control and monitoring.'],
];

const plans = [
  {
    title: 'Website Hosting',
    suitable: ['Business websites', 'School websites', 'Landing pages', 'Informational websites'],
    features: ['Hosting environment', 'SSL support', 'Backups according to scope', 'Basic maintenance options'],
  },
  {
    title: 'Business Hosting',
    suitable: ['Larger websites', 'E-commerce', 'Content-heavy websites', 'Growing organizations'],
    features: ['Stronger infrastructure requirements', 'Backup planning', 'Performance support', 'Maintenance'],
  },
  {
    title: 'Application Hosting',
    suitable: ['Web applications', 'Management systems', 'Custom platforms'],
    features: ['Application environment', 'Database support', 'Deployment', 'Monitoring options'],
  },
];

const needOptions = [
  'I Need Hosting for a New Website',
  'I Already Have a Website',
  'My Website Is Slow',
  'I Need SSL',
  'I Need Backups',
  'My Domain Is Expiring',
  'My Website Needs Regular Updates',
];

const needDetails = {
  'I Need Hosting for a New Website': 'Website hosting',
  'I Already Have a Website': 'Hosting assessment / migration / maintenance',
  'My Website Is Slow': 'Performance review',
  'I Need SSL': 'SSL / HTTPS configuration',
  'I Need Backups': 'Backup planning',
  'My Domain Is Expiring': 'Domain management',
  'My Website Needs Regular Updates': 'Maintenance support',
};

const maintenanceDashboard = {
  Overview: ['Updates: 3 Available', 'Backup: Recent', 'SSL: Active', 'Domain: Active', 'Performance: Good'],
  Updates: ['Core updates available', 'Plugin review', 'Dependency checks', 'Security patches'],
  Backups: ['Last backup: completed', 'Retention status: active', 'Storage: available', 'Recovery plan: reviewed'],
  Security: ['SSL status: active', 'Access review: pending', 'Firewall review: recommended', 'Security scan: scheduled'],
  Performance: ['Page speed: acceptable', 'Database review: good', 'Caching: available', 'Optimization: recommended'],
  Domain: ['Domain status: active', 'DNS status: healthy', 'Renewal date: check', 'Configuration review: needed'],
};

const architectureStages = [
  'Domain',
  'DNS',
  'Hosting Environment',
  'Website',
  'Application',
  'Database',
  'Media / Files',
  'Backup',
  'Security',
  'Monitoring',
  'Maintenance',
];

const deploymentFlow = [
  'Build',
  'Prepare',
  'Deploy',
  'Configure',
  'Test',
  'Maintain',
];

const processSteps = [
  ['Assess', 'Understand the website or application requirements.'],
  ['Recommend', 'Identify the appropriate hosting and maintenance approach.'],
  ['Configure', 'Set up hosting, domain, DNS and required security settings.'],
  ['Deploy', 'Move or deploy the website or application.'],
  ['Test', 'Check functionality, security configuration and performance.'],
  ['Maintain', 'Provide agreed updates, monitoring, backup and technical support.'],
];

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
    document.title = 'Website Hosting & Maintenance Services | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Reliable website and application hosting, SSL, backups, domain support, monitoring and ongoing maintenance services from ILPHOTEX LTD.'
      );
    }
  }, []);
}

export default function HostingMaintenance() {
  const [selectedNeed, setSelectedNeed] = useState(needOptions[0]);
  const [selectedTab, setSelectedTab] = useState('Overview');
  const [activeFaq, setActiveFaq] = useState(0);
  const [healthRunning, setHealthRunning] = useState(false);
  const [selectedChecklist, setSelectedChecklist] = useState('Updates');

  usePageMeta();

  useEffect(() => {
    if (!healthRunning) return undefined;
    const timer = setTimeout(() => setHealthRunning(false), 1400);
    return () => clearTimeout(timer);
  }, [healthRunning]);

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              Hosting &amp; Maintenance
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Keep Your Website Online, Secure and Performing.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Reliable hosting and ongoing maintenance services designed to keep websites and applications available, secure, updated and ready for your users.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Request a Hosting Quote <HiArrowLongRight size={19} />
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
            <div className="rounded-[30px] border border-white/15 bg-[linear-gradient(135deg,#0f1630,#142d73)] p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)]">
              <div className="rounded-[24px] border border-white/10 bg-[#f5f7fb] p-4 text-[#173A9B] shadow-inner">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Hosting Infrastructure</div>
                    <div className="mt-2 text-2xl font-black text-[#173A9B]">System Overview</div>
                  </div>
                  <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#173A9B]">Live Demo</div>
                </div>

                <div className="mt-6 grid gap-4">
                  <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Website / Application</div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-bold text-[#173A9B]">Customer Platform</span>
                      <span className="rounded-full bg-[#dff7e9] px-2 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#16A34A]">Online</span>
                    </div>
                  </div>

                  <div className="mx-auto h-6 w-px bg-slate-300" />
                  <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Hosting / Cloud Infrastructure</div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf6ff] text-[#173A9B]"><HiCloud size={20} /></div>
                      <div className="text-sm font-bold text-[#173A9B]">Server Zone</div>
                    </div>
                  </div>

                  <div className="mx-auto h-6 w-px bg-slate-300" />
                  <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Database</div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf6ff] text-[#173A9B]"><HiCpuChip size={20} /></div>
                      <div className="text-sm font-bold text-[#173A9B]">Application Data</div>
                    </div>
                  </div>

                  <div className="mx-auto h-6 w-px bg-slate-300" />
                  <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Backups + Security + Monitoring</div>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {['Website Status', 'SSL', 'Backup', 'Performance', 'Monitoring'].map((item) => (
                        <span key={item} className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#173A9B]">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mx-auto h-6 w-px bg-slate-300" />
                  <div className="rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Users</div>
                    <div className="mt-3 flex justify-between text-sm font-bold text-[#173A9B]">
                      <span>Visitors</span>
                      <span>Customers</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                  {[
                    ['Website Status', 'Online'],
                    ['SSL', 'Active'],
                    ['Backup', 'Protected'],
                    ['Performance', 'Good'],
                    ['Monitoring', 'Active'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-[18px] border border-slate-200 bg-white p-2.5 shadow-sm">
                      <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                      <div className="mt-1 text-sm font-black text-[#173A9B]">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-5">
          {trustCards.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Hosting Is More Than Putting a Website Online"
          title="Infrastructure Needs More Than a Domain"
          description="A digital platform depends on multiple layers working together, from the domain and DNS to hosting, application files, database, security layers, backups and monitoring."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-9">
            {[
              'Domain',
              'DNS',
              'Hosting / Server',
              'Website / Application',
              'Database',
              'Security',
              'Backup',
              'Monitoring',
              'Users',
            ].map((step, index) => (
              <div key={step} className="rounded-[20px] border border-slate-200 bg-white p-4 text-center shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{index + 1}</div>
                <div className="mt-3 text-sm font-black text-[#173A9B]">{step}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl">
            <p className="text-base leading-7 text-slate-600">
              ILPHOTEX can help manage the infrastructure and maintenance required to keep a website or application operational, secure and easier to maintain over time.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our Hosting &amp; Maintenance Services"
          title="Technical Support That Keeps Your Platform Healthy"
          description="Hosting and maintenance should be shaped around the website or application’s technical needs rather than a one-size-fits-all approach."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, description, icon: Icon, accent, bullets }) => (
            <article key={title} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div className={`bg-gradient-to-br ${accent} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                    <Icon size={22} />
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/80">Service</span>
                </div>
                <div className="mt-5 rounded-[22px] bg-white/10 p-4 text-white backdrop-blur-sm">
                  <div className="flex flex-wrap gap-2">
                    {bullets.map((item) => (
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
                  Learn more <HiArrowLongRight size={15} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="SSL Certificates &amp; Security"
          title="Protect the Connection Between Your Website and Its Visitors"
          description="SSL/TLS helps protect information transmitted between the browser and the website by enabling secure HTTPS communication."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="rounded-[24px] bg-[#f5f7fb] p-5">
              <div className="flex items-center gap-3 text-[#173A9B]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#edf6ff] text-[#173A9B]"><HiShieldCheck size={22} /></span>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Secure Connection</div>
                  <div className="text-xl font-black">HTTPS Enabled</div>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {['Visitor', 'HTTPS', 'Website'].map((step, index) => (
                  <div key={step} className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-[#173A9B] text-xs font-black text-white">{index + 1}</div>
                    <div className="flex-1 rounded-[16px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">{step}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            {[
              ['SSL/TLS', 'Protects data in transit between the browser and website.'],
              ['HTTPS', 'Displays the secure protocol used for web communication.'],
              ['Security Configuration', 'Requires the right setup to support a safer environment.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[20px] bg-white p-4 shadow-sm">
                <h3 className="font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
            <div className="rounded-[20px] bg-[#edf6ff] p-4 text-sm leading-6 text-slate-600">
              Website security is layered. SSL/TLS is important, but it is only one part of a stronger hosting and security setup.
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Backups &amp; Recovery"
          title="Your Website Data Should Not Depend on a Single Copy"
          description="A backup strategy helps protect important files and information when issues occur, while recovery planning supports restoration according to the agreed service scope."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {['Website / Application', 'Primary Data', 'Backup', 'Recovery'].map((step, index) => (
                <div key={step} className="flex items-center gap-4">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[#173A9B] text-xs font-black text-white">{index + 1}</div>
                  <div className="flex-1 rounded-[18px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">{step}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Backup Dashboard</div>
            <div className="mt-5 space-y-3">
              {[
                ['Last Backup', 'Completed'],
                ['Backup Status', 'Healthy'],
                ['Storage', 'Available'],
              ].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B]">
                  <span>{label}</span>
                  <span>{val}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-[18px] bg-[#edf6ff] p-4 text-sm leading-6 text-slate-600">
              Backup frequency and retention depend on the agreed hosting or maintenance scope, and recovery expectations should be reviewed with the technical setup.
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Website Monitoring"
          title="Know When Something Needs Attention"
          description="Monitoring can help identify outages, issues or unusual activity, but demo values are illustrative and should not be treated as live website data."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Website Monitoring Dashboard</div>
            <div className="mt-5 space-y-3">
              {[
                ['Website Status', 'Online'],
                ['SSL', 'Valid'],
                ['Server', 'Healthy'],
                ['Response Time', 'Good'],
                ['Backup', 'Recent'],
                ['Domain', 'Active'],
                ['Alerts', '0'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B]">
                  <span>{label}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Website Status', 'Online'],
                ['SSL', 'Active'],
                ['Server', 'Healthy'],
                ['Response Time', 'Good'],
                ['Backup', 'Recent'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[18px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
                  <div className="mt-2 text-lg font-black text-[#173A9B]">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Performance Optimization"
          title="Performance Matters"
          description="A strong technical setup helps support better website speed and stability, but performance depends on hosting, architecture, content, scripts, images and overall system design."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[20px] bg-white p-4 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#DC2626]">Before</div>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• Large / unoptimized assets</li>
                  <li>• Outdated software</li>
                  <li>• Unnecessary scripts</li>
                  <li>• Poor caching</li>
                  <li>• Slow page loading</li>
                </ul>
              </div>
              <div className="rounded-[20px] bg-white p-4 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#16A34A]">After</div>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• Optimized assets</li>
                  <li>• Efficient configuration</li>
                  <li>• Updated software</li>
                  <li>• Caching where appropriate</li>
                  <li>• Better technical structure</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Performance Audit</div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                ['Performance', 'Good'],
                ['SEO', 'Review'],
                ['Accessibility', 'Strong'],
                ['Best Practices', 'Improving'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[18px] bg-[#f5f7fb] p-4 shadow-sm">
                  <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                  <div className="mt-2 text-lg font-black text-[#173A9B]">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Regular Maintenance"
          title="A Website Needs Maintenance After Launch"
          description="Ongoing technical care can help websites remain functional, safer and easier to manage over time."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            {maintenanceItems.map(([title, desc]) => (
              <button
                key={title}
                type="button"
                onClick={() => setSelectedChecklist(title)}
                className={`w-full rounded-[20px] border px-4 py-3 text-left transition ${selectedChecklist === title
                    ? 'border-[#173A9B] bg-[#173A9B] text-white shadow-lg'
                    : 'border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-black">{title}</span>
                  <HiChevronDown size={18} className={selectedChecklist === title ? 'rotate-180' : ''} />
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Selected Item</div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{selectedChecklist}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {maintenanceItems.find(([title]) => title === selectedChecklist)?.[1] || 'Technical maintenance supports the safe and stable operation of a website or application.'}
            </p>
            <div className="mt-6 rounded-[20px] bg-white p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Maintenance Focus</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Updates', 'Security', 'Backups', 'Performance', 'Website Support'].map((item) => (
                  <span key={item} className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#173A9B]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Domain Registration Services"
          title="Your Website Starts With the Right Domain"
          description="A domain name is part of the website identity and may also need to be connected correctly to a hosting setup and DNS configuration."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Domain Search Demo</div>
            <div className="mt-5 rounded-[22px] bg-white p-4 shadow-sm">
              <div className="text-sm font-bold text-[#173A9B]">yourbusiness.rw</div>
              <div className="mt-3 flex items-center justify-between rounded-[14px] bg-[#edf6ff] px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">
                <span>Domain Available</span>
                <HiGlobeAlt size={16} />
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            {[
              ['Domain registration', 'Domain registration and renewal services can be discussed.'],
              ['DNS configuration', 'DNS records may need to be configured for website connectivity.'],
              ['Domain connection', 'The domain can be connected to the selected hosting environment.'],
              ['Domain management', 'Ongoing management and renewal support can be coordinated as needed.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
                <h3 className="font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Website Health Check Demo"
          title="Sample Website Health Check"
          description="Demo interface only — not a live scanner unless a real scanning backend is connected."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Demo Interface — Not a Live Website Scanner</div>
            <button
              type="button"
              onClick={() => setHealthRunning(true)}
              className="rounded-xl bg-[#173A9B] px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-white shadow-lg"
            >
              Run Sample Check
            </button>
          </div>

          <div className={`mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 transition-all ${healthRunning ? 'scale-[1.01]' : ''}`}>
            {[
              ['Availability', 'Online'],
              ['Security', 'Review'],
              ['SSL', 'Active'],
              ['Performance', 'Good'],
              ['Backup', 'Recent'],
              ['Domain', 'Active'],
              ['Updates', 'Available'],
              ['Database', 'Healthy'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
                <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                <div className="mt-2 text-lg font-black text-[#173A9B]">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Hosting Architecture"
          title="Illustrative Hosting Architecture"
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-11">
            {architectureStages.map((stage) => (
              <div key={stage} className="rounded-[18px] border border-slate-200 bg-white p-3 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {stage}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Website Deployment Flow"
          title="From Development to Production"
          description="A practical hosting workflow helps keep a web project organized from build through deployment and ongoing maintenance."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-3 xl:grid-cols-6">
          {deploymentFlow.map((step, index) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">0{index + 1}</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Types of Projects We Can Host / Support"
          title="Support for Different Digital Needs"
          description="Hosting requirements depend on the technology and infrastructure of the project."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {hostingTypes.map(([title, text]) => (
            <div key={title} className="rounded-[26px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Project Type</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Reliable Digital Infrastructure for Schools"
          title="School Hosting &amp; Maintenance"
          description="School websites and portals often need stable hosting, backup planning, security configuration and routine technical support."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#edf6ff,#ffffff)] p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {['School Website', 'School Portal', 'Domain Support', 'SSL Configuration', 'Website Updates', 'Technical Maintenance'].map((item) => (
                <div key={item} className="rounded-[18px] border border-slate-200 bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['School Website', 'Hosting support for school websites and information pages.'],
                ['Portal Hosting', 'Support for school portals and related online systems.'],
                ['Technical Maintenance', 'Website updates, backups and security checks can be coordinated according to scope.'],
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
          eyebrow="Keep Your Business Website Ready for Customers"
          title="Business Hosting"
          description="Hosting and maintenance support can help businesses keep their online presence available, technically maintained and better prepared for customer traffic."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {['Customer', 'Website', 'Hosting', 'Database', 'Email / Forms / Applications'].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Business-ready hosting', 'A hosting environment should align with how the business site is used and the expected online activity.'],
                ['Maintenance support', 'Updates, checks and technical review can help reduce avoidable problems.'],
                ['Ongoing support', 'Hosting and maintenance planning can be reviewed as business requirements change.'],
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
          eyebrow="Hosting Plan Concepts"
          title="Example Service Structure"
          description="Example service structure — final hosting configuration depends on technical requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {plans.map(({ title, suitable, features }) => (
            <div key={title} className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Plan</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <div className="mt-5">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Suitable for</div>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {suitable.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 border-t border-slate-200 pt-4">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Possible features</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {features.map((feature) => (
                    <span key={feature} className="rounded-full bg-white px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Security Layers"
          title="A Stronger Website Needs More Than One Protection"
          description="Website security is a layered process. Hosting and SSL are important components, but they do not eliminate every risk."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-3">
          {[
            ['Layer 1', 'SSL / HTTPS'],
            ['Layer 2', 'Secure configuration'],
            ['Layer 3', 'Software updates'],
            ['Layer 4', 'Access control'],
            ['Layer 5', 'Backups'],
            ['Layer 6', 'Monitoring / alerts'],
          ].map(([layer, title]) => (
            <div key={layer} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{layer}</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Maintenance Dashboard"
          title="Website Maintenance Center"
          description="Sample Maintenance Dashboard — Demo Data"
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(maintenanceDashboard).map((tab) => (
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
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {maintenanceDashboard[selectedTab].map((item) => (
                <div key={item} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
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
          eyebrow="From Neglected to Maintained"
          title="Before / After Maintenance"
          description="Illustrative scenario only."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#DC2626]">Before</div>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>• Outdated software</li>
              <li>• Expired or unclear configurations</li>
              <li>• Backup uncertainty</li>
              <li>• Performance issues</li>
              <li>• Broken links</li>
              <li>• Technical warnings</li>
            </ul>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#16A34A]">After</div>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>• Updated components</li>
              <li>• Reviewed configuration</li>
              <li>• Backup process checked</li>
              <li>• Performance reviewed</li>
              <li>• Broken issues addressed</li>
              <li>• Maintenance status documented</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Hosting &amp; Maintenance for Different Digital Needs"
          title="Who We Serve"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            ['Businesses', 'Websites and business platforms.'],
            ['Schools', 'School websites and portals.'],
            ['NGOs &amp; Organizations', 'Information and communication websites.'],
            ['E-commerce', 'Online stores and product platforms.'],
            ['Startups', 'Growing digital products.'],
            ['Professionals', 'Personal and professional websites.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Client Type</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Moving an Existing Website?"
          title="Migration Support"
          description="Migration steps and downtime, if any, depend on the website, hosting environment and migration requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {['Existing Hosting', 'Assessment', 'Backup', 'Migration', 'Configuration', 'Testing', 'New Hosting'].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            {[
              ['Hosting migration', 'Website files and related platform settings can be assessed for migration support.'],
              ['Domain and DNS', 'DNS configuration and domain connection can be reviewed.'],
              ['Database', 'Data migration requirements depend on the application and hosting arrangement.'],
              ['Testing', 'Functionality, forms and security settings can be checked after migration.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
                <h3 className="font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Hosting &amp; Maintenance Process"
          title="A Clear Path From Setup to Ongoing Support"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-3">
          {processSteps.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Step</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Kind of Hosting Support Do You Need?"
          title="Interactive Hosting Needs Selector"
          description="This guide provides general guidance. Final hosting requirements depend on the website or application’s technology and expected usage."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.82fr_1.18fr]">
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
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Possible Next Step</div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{selectedNeed}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{needDetails[selectedNeed]}</p>
            <Link to="/quote" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0f2d6f]">
              Discuss Your Requirements <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Why Manage Hosting With ILPHOTEX?"
          title="A Practical Technology Partner"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-5">
          {[
            ['One Technology Partner', 'Hosting can work alongside website development, software and IT services.'],
            ['Maintenance Mindset', 'Support continues beyond launch according to the agreed scope.'],
            ['Clear Communication', 'Hosting requirements and technical needs can be discussed before setup.'],
            ['Scalable Thinking', 'Infrastructure can be reviewed as the project grows.'],
            ['Practical Support', 'Technical issues can be investigated and addressed according to the service agreement.'],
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
          <SectionHeading eyebrow="FAQ" title="Questions About Hosting &amp; Maintenance" />
          <div className="mt-10 space-y-3">
            {faqItems.map(([question, answer], index) => (
              <div key={question} className="rounded-xl border border-slate-200 bg-[#f5f7fb]">
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]"
                >
                  {question}
                  <HiChevronDown className={`shrink-0 transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} size={18} />
                </button>
                {activeFaq === index && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
          <SectionHeading eyebrow="Request Form" title="Request a Hosting Quote" description="Share your hosting or maintenance needs and we can review the best technical approach for your website or system." />
          <form className="mt-8 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Full Name</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Your name" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Organization</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Organization name" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Phone</label>
              <input type="tel" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Phone number" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Email</label>
              <input type="email" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Email address" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Website / Domain</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Website or domain" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Current Hosting Provider</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Current provider" />
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Service Needed</label>
              <select className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]">
                <option>New Hosting</option>
                <option>Website Migration</option>
                <option>Domain</option>
                <option>SSL</option>
                <option>Backup</option>
                <option>Maintenance</option>
                <option>Performance</option>
                <option>Monitoring</option>
                <option>Application Hosting</option>
                <option>Other</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Technical Requirements</label>
              <textarea rows={4} className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Tell us about your hosting, platform, technical requirements or goals." />
            </div>
            <div className="md:col-span-2 flex justify-center pt-4">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0f2d6f]">
                Request a Quote <HiArrowLongRight size={18} />
              </Link>
            </div>
          </form>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiServerStack className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Keep Your Digital Presence Running.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Whether you need hosting for a new website, migration support or ongoing maintenance, ILPHOTEX can help you plan the right technical setup.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a Hosting Quote <HiArrowLongRight size={19} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Contact ILPHOTEX <HiArrowLongRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
