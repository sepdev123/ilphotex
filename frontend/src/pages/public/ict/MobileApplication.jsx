import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiBolt,
  HiBuildingOffice2,
  HiChartBar,
  HiCheckCircle,
  HiChevronDown,
  HiCircleStack,
  HiCloud,
  HiCodeBracket,
  HiDevicePhoneMobile,
  HiGlobeAlt,
  HiLockClosed,
  HiMagnifyingGlass,
  HiPaintBrush,
  HiRocketLaunch,
  HiShieldCheck,
  HiShoppingCart,
  HiSparkles,
  HiUserGroup,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';

const appTypes = [
  {
    title: 'Business Apps',
    description: 'Custom mobile experiences for customer engagement, service delivery, and internal operations.',
    icon: HiBuildingOffice2,
    accent: 'bg-[#173A9B]',
  },
  {
    title: 'School & Campus Apps',
    description: 'Student portals, notices, scheduling, learning support and event communication.',
    icon: HiAcademicCap,
    accent: 'bg-[#0879C9]',
  },
  {
    title: 'E-commerce Apps',
    description: 'Create a seamless buying experience with product browsing, checkout and customer retention.',
    icon: HiShoppingCart,
    accent: 'bg-[#4917EC]',
  },
  {
    title: 'Community Apps',
    description: 'Apps for organizations and groups to share updates, services and important resources.',
    icon: HiUserGroup,
    accent: 'bg-[#173A9B]',
  },
  {
    title: 'Service Apps',
    description: 'Booking, communication, dashboards and automation for service-focused businesses.',
    icon: HiBolt,
    accent: 'bg-[#0879C9]',
  },
  {
    title: 'Custom Platforms',
    description: 'Tailored app experiences built around workflows, data and user behavior.',
    icon: HiCodeBracket,
    accent: 'bg-[#4917EC]',
  },
];

const features = [
  ['Responsive UI/UX', HiDevicePhoneMobile],
  ['User Authentication', HiLockClosed],
  ['Push Notifications', HiSparkles],
  ['Payment Integration', HiShoppingCart],
  ['Real-Time Updates', HiChartBar],
  ['Secure Data Storage', HiShieldCheck],
  ['Offline Access', HiCloud],
  ['Admin Dashboard', HiCircleStack],
  ['Analytics Tracking', HiMagnifyingGlass],
  ['Maintenance & Support', HiWrenchScrewdriver],
];

const processSteps = [
  ['01', 'Discover', 'We study your target users, goals, workflows and business opportunities.'],
  ['02', 'Design', 'We create a clear user journey and mobile-first interface direction.'],
  ['03', 'Develop', 'We build the app using a strong, scalable and performance-focused approach.'],
  ['04', 'Test', 'We validate functionality, usability, speed and security before launch.'],
  ['05', 'Launch', 'We deploy the app, help with setup and prepare for real-world use.'],
  ['06', 'Support', 'We provide updates, improvements and technical assistance as your app grows.'],
];

const platforms = [
  ['Android', HiDevicePhoneMobile],
  ['iOS', HiSparkles],
  ['Cross-platform', HiCodeBracket],
  ['Web App', HiGlobeAlt],
  ['Admin Panel', HiChartBar],
  ['API Integration', HiCircleStack],
];

const faqs = [
  ['What kind of mobile apps do you build?', 'We build business, school, e-commerce, service, and custom mobile solutions depending on your goals and users.'],
  ['Can you build apps for both Android and iPhone?', 'Yes. We can recommend a native or cross-platform approach based on your target audience, timeline and budget.'],
  ['Do you also build admin dashboards?', 'Yes. We can build dashboards for monitoring usage, managing content, handling orders and tracking performance.'],
  ['Can the app connect to an existing website or system?', 'Yes. We can integrate the app with APIs, databases, payment systems and other business platforms.'],
  ['Do you provide app maintenance?', 'Yes. We offer support, updates, improvements and bug fixes after launch.'],
  ['How much does a mobile app cost?', 'The cost depends on complexity, features, integrations, platforms and the required support model.'],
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

function PhoneMockup({ compact = false }) {
  return (
    <div className={`relative mx-auto w-[260px] rounded-[32px] border-[8px] border-[#173A9B] bg-[#f5f7ff] p-2 shadow-2xl ${compact ? 'scale-90' : ''}`}>
      <div className="rounded-[24px] bg-white p-3">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-slate-200" />
        <div className="rounded-2xl bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-4 text-white">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">App</span>
            <span className="rounded-full bg-white/15 px-2 py-1 text-[8px] font-bold">Live</span>
          </div>
          <div className="mt-6 text-2xl font-black">ILPHOTEX</div>
          <div className="mt-2 text-xs text-blue-100">Smart mobile experiences</div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {['Sales', 'Users', 'Orders'].map((item) => (
              <div key={item} className="rounded-xl bg-white/10 px-2 py-3 text-center">
                <div className="text-[10px] text-blue-100">{item}</div>
                <div className="mt-1 text-sm font-black">{item === 'Sales' ? '24k' : item === 'Users' ? '1.2k' : '480'}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-[#F5F7FB] p-2.5">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Today</div>
              <div className="mt-1 text-xs font-bold text-[#173A9B]">Task summary</div>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF5FF] text-[#173A9B]">
              <HiChartBar size={16} />
            </div>
          </div>

          <div className="space-y-2">
            {['Profile update', 'Order tracking', 'New message'].map((item, index) => (
              <div key={item} className="flex items-center gap-2 rounded-xl border border-slate-200 p-2">
                <span className={`h-2.5 w-2.5 rounded-full ${index === 0 ? 'bg-[#0879C9]' : index === 1 ? 'bg-[#173A9B]' : 'bg-[#4917EC]'}`} />
                <span className="text-[11px] font-semibold text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsRibbon() {
  return (
    <section className="border-b border-blue-100 bg-white px-6 py-6">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Mobile-first design', HiDevicePhoneMobile],
          ['Fast performance', HiRocketLaunch],
          ['Secure architecture', HiShieldCheck],
          ['Ongoing support', HiWrenchScrewdriver],
        ].map(([label, Icon]) => (
          <div key={label} className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-[#F5F7FB]">
            <Icon className="text-[#0879C9]" size={23} />
            <span className="font-bold text-[#173A9B]">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function MobileApplication() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate bg-[linear-gradient(125deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-blue-100">
              Mobile Application
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-black tracking-tight sm:text-6xl">
              Mobile Apps That Connect Your Business to Users
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              We design and build user-friendly mobile applications that help you reach customers,
              simplify service delivery, and turn ideas into engaging digital experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Request a Quote <HiArrowLongRight size={19} />
              </Link>
              <a
                href="#solutions"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/20"
              >
                Explore Solutions <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[30px] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-sm">
              <PhoneMockup />
            </div>
            <div className="absolute -left-3 top-10 rounded-xl bg-white px-4 py-3 text-xs font-black text-[#173A9B] shadow-xl sm:-left-8">
              <span className="block text-[#0879C9]">+32% Engagement</span>
              <span className="mt-1 block text-slate-400">Customer growth</span>
            </div>
            <div className="absolute -right-3 bottom-8 rounded-xl bg-white px-4 py-3 text-xs font-black text-[#173A9B] shadow-xl sm:-right-8">
              <span className="block text-green-600">Fast rollout</span>
              <span className="mt-1 block text-slate-400">Built for launch</span>
            </div>
          </div>
        </div>
      </section>

      <StatsRibbon />

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0879C9]">Built for real users</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#173A9B] sm:text-4xl">
              Mobile Experiences Designed Around Everyday Use
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              A good mobile app is more than beautiful screens. It is a practical tool that helps people
              interact with your business clearly, quickly and confidently.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              ILPHOTEX creates intuitive mobile interfaces, useful workflows, and smooth functionality for
              businesses, institutions, schools, and service-focused organizations.
            </p>
            <Link to="/quote" className="mt-7 inline-flex items-center gap-2 font-black text-[#173A9B] hover:text-[#0879C9]">
              Discuss your app <HiArrowLongRight size={19} />
            </Link>
          </div>

          <div className="flex justify-center">
            <PhoneMockup />
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="App solutions"
          title="What We Can Build for You"
          description="From a simple service app to a full customer or operational platform, we build around the needs of your users and business."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {appTypes.map(({ title, description, icon: Icon, accent }) => (
            <article
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >
              <div className={`grid h-12 w-12 place-items-center rounded-xl ${accent} text-white shadow-lg`}>
                <Icon size={23} />
              </div>
              <h3 className="mt-6 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">{description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#0879C9] transition group-hover:gap-3">
                Learn more <HiArrowLongRight size={17} />
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Core features"
          title="Everything Your App Needs to Perform"
          description="We combine clean design with strong functionality to help your app feel professional, reliable and ready for users."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([label, Icon]) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0879C9] hover:shadow-md"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]">
                <Icon size={20} />
              </span>
              <span className="font-bold text-[#173A9B]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#173A9B] px-6 py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-200">Why it matters</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">A Mobile App Should Feel Easy, Fast and Useful</h2>
            <p className="mt-5 leading-7 text-blue-100">
              Whether your application supports customers, students, clients, or employees, it needs to be
              clear, responsive and aligned with real user behavior.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {['Simple interface', 'Fast navigation', 'Secure access', 'Smart updates'].map((item) => (
                <span key={item} className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-white/10 p-7 shadow-2xl backdrop-blur-sm">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['Engagement', 'High'],
                ['Retention', 'Strong'],
                ['Reach', '24/7'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/15 bg-white/5 p-4 text-center">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">{label}</div>
                  <div className="mt-3 text-2xl font-black text-white">{value}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-white p-4 text-[#173A9B]">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Performance</span>
                <span className="text-xs font-black text-green-600">Healthy</span>
              </div>
              <div className="flex h-20 items-end gap-2">
                {[30, 55, 42, 70, 60, 88, 76].map((height, index) => (
                  <span key={index} className="flex-1 rounded-t bg-[#0879C9]" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our process"
          title="How We Build Your Mobile App"
          description="A thoughtful process keeps the app useful, testable and aligned with your business objectives."
        />
        <div className="mx-auto mt-14 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map(([number, title, description]) => (
            <div key={number} className="relative rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
              <span className="text-4xl font-black text-[#0879C9]/30">{number}</span>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Platforms"
          title="Built for the Devices and Systems You Use"
          description="We adapt the app to the target devices, business workflow, and technical environment your project needs."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map(([label, Icon]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-[#edf6ff] text-[#173A9B]">
                <Icon size={24} />
              </div>
              <p className="mt-4 text-sm font-black text-[#173A9B]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl rounded-[28px] bg-[linear-gradient(120deg,#edf6ff,#ffffff)] p-8 sm:p-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0879C9]">Why choose us</p>
              <h2 className="mt-3 text-3xl font-black text-[#173A9B] sm:text-4xl">
                Mobile Apps With Real Business Value
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                We focus on the user journey, workflow clarity, and the business goals behind the app so the
                final experience is useful, aligned and built to last.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                'User-centered design',
                'Scalable architecture',
                'Business-focused planning',
                'Secure by design',
                'App optimization',
                'Ongoing improvements',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
                  <HiCheckCircle className="shrink-0 text-green-600" size={21} />
                  <span className="font-bold text-[#173A9B]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" />
          <div className="mt-10 space-y-3">
            {faqs.map(([question, answer], index) => (
              <div key={question} className="rounded-xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B] focus:outline-none focus:ring-2 focus:ring-[#0879C9]"
                >
                  {question}
                  <HiChevronDown
                    className={`shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                    size={19}
                  />
                </button>
                {openFaq === index && (
                  <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiPaintBrush className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to Build Your Mobile App?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Share your idea, requirements and audience, and we will help you shape a mobile solution that fits your goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50"
            >
              Request a Quote <HiArrowLongRight size={19} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-black text-white hover:bg-white/10"
            >
              Contact ILPHOTEX <HiArrowLongRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
