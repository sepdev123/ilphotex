import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiArrowPath,
  HiBriefcase,
  HiBuildingOffice2,
  HiCalendarDays,
  HiChartBar,
  HiCheckCircle,
  HiCursorArrowRipple,
  HiDocumentText,
  HiEnvelope,
  HiGlobeAlt,
  HiLightBulb,
  HiMegaphone,
  HiPresentationChartLine,
  HiShoppingBag,
  HiSparkles,
  HiArrowTrendingUp,
  HiUsers,
} from 'react-icons/hi2';

const heroTabs = [
  {
    key: 'Campaign',
    title: 'Campaign objective',
    detail: 'Promote a school admissions drive with a clear digital story and consistent call to action.',
    metric: 'Sample Data',
    value: '4 priority goals',
  },
  {
    key: 'Audience',
    title: 'Audience segments',
    detail: 'Parents, students, alumni, local community and education partners aligned by interest and intent.',
    metric: 'Demo Dashboard',
    value: '3 audience clusters',
  },
  {
    key: 'Content',
    title: 'Content activity',
    detail: 'Educational posts, event updates, short-form video concepts and campaign graphics across channels.',
    metric: 'Sample Data',
    value: '18 content ideas',
  },
  {
    key: 'Channels',
    title: 'Channel mix',
    detail: 'Website, social media, email, community communications and paid campaign concepts.',
    metric: 'Demo Dashboard',
    value: '5 active channels',
  },
  {
    key: 'Analytics',
    title: 'Performance monitoring',
    detail: 'Reach, engagement, clicks and media quality are reviewed as part of a broader campaign plan.',
    metric: 'Sample Data',
    value: 'Weekly review cycle',
  },
];

const systemStages = [
  {
    title: 'Audience',
    description: 'Understand who the communication is intended for.',
    icon: HiUsers,
  },
  {
    title: 'Message',
    description: 'Define what the audience needs to understand.',
    icon: HiLightBulb,
  },
  {
    title: 'Content',
    description: 'Create useful and relevant communication.',
    icon: HiDocumentText,
  },
  {
    title: 'Channel',
    description: 'Choose where the audience can be reached.',
    icon: HiGlobeAlt,
  },
  {
    title: 'Engagement',
    description: 'Encourage interaction and interest.',
    icon: HiCursorArrowRipple,
  },
  {
    title: 'Action',
    description: 'Guide people toward an appropriate next step.',
    icon: HiArrowTrendingUp,
  },
  {
    title: 'Measurement',
    description: 'Review available performance information.',
    icon: HiChartBar,
  },
  {
    title: 'Improvement',
    description: 'Use observations to refine future campaigns.',
    icon: HiArrowPath,
  },
];

const objectives = [
  'Build Brand Awareness',
  'Promote a Product',
  'Promote a Service',
  'Generate Leads',
  'Drive Website Traffic',
  'Promote a School',
  'Promote an Event',
  'Launch a New Business',
  'Reach Existing Customers',
  'Improve Digital Presence',
  'Create a Content Strategy',
  'Custom Marketing Need',
];

const objectiveDirections = {
  'Build Brand Awareness': 'Brand story → Social reach → Message consistency → Audience connection → Monitoring',
  'Promote a Product': 'Product value → Product visuals → Audience targeting → Landing page support → Campaign review',
  'Promote a Service': 'Service clarity → Audience needs → Offer framing → Website communication → Lead follow-up',
  'Generate Leads': 'Audience intent → Lead capture → Offer value → Follow-up communication → Measurement',
  'Drive Website Traffic': 'Clear message → Search relevance → Content support → Channel promotion → Traffic review',
  'Promote a School': 'Website → Social Content → Parent Communication → Admissions Information → Campaign Measurement',
  'Promote an Event': 'Event purpose → Audience → Reminder content → Registration information → Post-event follow-up',
  'Launch a New Business': 'Brand positioning → Launch message → Website presence → Local visibility → Audience response',
  'Reach Existing Customers': 'Customer communication → Value updates → Reminder content → Retention touchpoints → Performance review',
  'Improve Digital Presence': 'Website clarity → Social consistency → Content refresh → Search visibility → Channel review',
  'Create a Content Strategy': 'Audience needs → Content themes → Publishing rhythm → Channel alignment → Review cycle',
  'Custom Marketing Need': 'Goal definition → Audience review → Channel selection → Content plan → Ongoing adjustment',
};

const coreServices = [
  {
    title: 'Social Media Marketing',
    description: 'Strategy, content planning, audience communication, campaign concepts, and social media management support.',
    tag: 'Available Service',
    visual: ['Post', 'Short video', 'Campaign story'],
  },
  {
    title: 'Online Advertising (PPC)',
    description: 'Campaign planning and paid advertising support across appropriate digital advertising platforms.',
    tag: 'Sample Interface',
    visual: ['Campaign objective', 'Audience', 'Creative', 'Budget field'],
  },
  {
    title: 'Email Marketing Campaigns',
    description: 'Design structured email communication for announcements, promotions, customer engagement, school communication, and campaigns.',
    tag: 'Possible Future Integration',
    visual: ['Campaign', 'Audience', 'Email', 'CTA'],
  },
  {
    title: 'Content Creation & Marketing',
    description: 'Create content concepts for social media, websites, blogs, promotional campaigns, school communication and product promotion.',
    tag: 'Sample Content',
    visual: ['Post', 'Banner', 'Article', 'Video concept'],
  },
  {
    title: 'SEO & Search Marketing',
    description: 'Improve your website’s search visibility through structured SEO practices, relevant content and stronger site experience.',
    tag: 'Available Service',
    visual: ['Technical foundation', 'Content', 'Search relevance'],
  },
];

const channels = [
  {
    name: 'Website',
    purpose: 'A digital base for information, trust and conversion opportunities.',
    audience: 'Visitors who need clear details about the offer or organization.',
    cta: 'Explore services or request more information.',
    example: 'Landing page concept for a school or service launch.',
  },
  {
    name: 'Social Media',
    purpose: 'Share content, build awareness and support conversation around the brand.',
    audience: 'People who follow, engage and respond to relevant updates.',
    cta: 'Follow, like, comment or visit the website.',
    example: 'Educational post with story-driven campaign messaging.',
  },
  {
    name: 'Search',
    purpose: 'Help people find the organization or offering through relevant discovery.',
    audience: 'Users searching by key topic, service or need.',
    cta: 'Learn more by visiting the service or website page.',
    example: 'Website page structured around school, service or business topic.',
  },
  {
    name: 'Email',
    purpose: 'Share direct announcements, updates and campaign messages.',
    audience: 'Subscribers, customers, partners and interested audiences.',
    cta: 'Open, read and act on the communication.',
    example: 'Newsletter or campaign update with action link.',
  },
  {
    name: 'Paid Advertising',
    purpose: 'Create visibility around a focused message, offer or campaign objective.',
    audience: 'People matched to the campaign objective and relevant categories.',
    cta: 'Click through to learn more or request contact.',
    example: 'Ad campaign concept for a new product, event or service.',
  },
  {
    name: 'Content',
    purpose: 'Support trust, education and clear communication through useful material.',
    audience: 'People seeking information, updates or relevant insight.',
    cta: 'Read, explore and engage with the resource.',
    example: 'Blog article, infographic or campaign feature.',
  },
  {
    name: 'Messaging',
    purpose: 'Encourage direct responses and customer conversations.',
    audience: 'People ready to ask questions or respond quickly.',
    cta: 'Contact, ask, confirm or inquire.',
    example: 'WhatsApp, chat or follow-up message flow.',
  },
  {
    name: 'Events',
    purpose: 'Promote gatherings, launches, school engagement and activity-based communication.',
    audience: 'Attendees, supporters, families, partners and interested community members.',
    cta: 'Register, attend, share or learn more.',
    example: 'Event announcement with schedule and action prompt.',
  },
];

const funnelStages = [
  { stage: 'Awareness', detail: 'People discover the brand.' },
  { stage: 'Interest', detail: 'People explore the message or offering.' },
  { stage: 'Consideration', detail: 'People compare, investigate, or ask questions.' },
  { stage: 'Action', detail: 'People take an intended next step.' },
  { stage: 'Relationship', detail: 'The organization continues communication and engagement.' },
];

const calendarTabs = ['Week', 'Month', 'Campaign'];

const contentCalendar = {
  Week: [
    ['Monday', 'Educational Post'],
    ['Tuesday', 'Product/Service Highlight'],
    ['Wednesday', 'Customer Information'],
    ['Thursday', 'Short Video Concept'],
    ['Friday', 'Promotional Message'],
    ['Saturday', 'Community/School/Event Content'],
    ['Sunday', 'Planning/Review'],
  ],
  Month: [
    ['Week 1', 'Brand & visibility update'],
    ['Week 2', 'Service promotion content'],
    ['Week 3', 'Audience engagement content'],
    ['Week 4', 'Campaign review and refinement'],
  ],
  Campaign: [
    ['Launch', 'Campaign announcement'],
    ['Reach', 'Audience-focused content'],
    ['Engage', 'Interactive conversation'],
    ['Retarget', 'Follow-up content'],
    ['Review', 'Performance and next steps'],
  ],
};

const plannerSteps = [
  'Objective',
  'Audience',
  'Offer',
  'Channels',
  'Content',
  'CTA',
  'Measurement',
];

const planningData = {
  Objective: 'Promotional campaign for a school, business or service launch.',
  Audience: 'Target audience based on need, interest and local relevance.',
  Offer: 'Key message, value proposition or product/service highlight.',
  Channels: 'Website, social media, email, search visibility and community information.',
  Content: 'Posts, visuals, email copy, website content and campaign graphics.',
  CTA: 'Visit website, inquire, register, contact or request more information.',
  Measurement: 'Review reach, engagement, clicks and available campaign feedback.',
};

const schoolMarketing = [
  'School admissions promotion',
  'School event promotion',
  'Social media content',
  'School website content',
  'Prospectus promotion',
  'Graduation/event communication',
  'School branding campaigns',
  'Educational content',
  'Parent information campaigns',
];

const businessMarketing = [
  'New business launch',
  'Product promotion',
  'Service promotion',
  'Digital presence',
  'Content campaigns',
  'Website traffic',
  'Customer communication',
  'Event promotion',
  'Brand visibility',
];

const analyticsSummary = [
  { label: 'Reach', value: '18.4K', trend: '+12%' },
  { label: 'Engagement', value: '4.6%', trend: '+0.8%' },
  { label: 'Website Visits', value: '6.2K', trend: '+9%' },
  { label: 'Leads', value: '214', trend: '+14%' },
  { label: 'Content Activity', value: '42 assets', trend: 'Active' },
  { label: 'Campaign Status', value: 'Tracking', trend: 'Review' },
];

const faqs = [
  {
    q: 'What marketing services does ILPHOTEX provide?',
    a: 'ILPHOTEX can support marketing arrangements across social media marketing, online advertising planning, email communication, content creation, SEO support and broader digital campaign direction.',
  },
  {
    q: 'Can you create social media content?',
    a: 'Yes. Content planning and content creation can be part of the service arrangement depending on the scope, audience and campaign objective.',
  },
  {
    q: 'Do you provide paid advertising support?',
    a: 'Paid advertising planning and support can be included where relevant to the campaign need, platform choice and agreed scope.',
  },
  {
    q: 'Can ILPHOTEX help schools with marketing?',
    a: 'Yes. School-oriented marketing support can cover website communication, admissions information, event promotion, social content, parent communication and school branding direction.',
  },
  {
    q: 'Do you provide SEO?',
    a: 'SEO and search marketing support can help improve a website’s structure, content relevance and discoverability through practical, ongoing optimization practices, without guaranteeing rankings.',
  },
  {
    q: 'Can you create a complete marketing strategy?',
    a: 'Yes. Strategy work can be planned around the customer’s goals, audience, channels, content needs and resources to create a coherent direction.',
  },
  {
    q: 'Can I request a custom marketing package?',
    a: 'Yes. Customers can request a tailored quotation based on their requirements, preferred channels and intended campaign scope.',
  },
];

const supportLinks = [
  { label: 'Website Development', path: '/ict/website-development' },
  { label: 'Graphic Design & Branding', path: '/ict/graphic-design' },
  { label: 'Social Media', path: '/ict/digital-marketing' },
  { label: 'SEO', path: '/ict/digital-marketing' },
  { label: 'School Website', path: '/education/school-website' },
  { label: 'School Branding', path: '/education/school-branding' },
  { label: 'Printing', path: '/education/printing-materials' },
  { label: 'Event Services', path: '/services' },
];

const assetGallery = [
  { title: 'Social media concept', tag: 'Sample Content', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80' },
  { title: 'Digital poster layout', tag: 'Concept', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80' },
  { title: 'Campaign banner', tag: 'Example Campaign', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80' },
  { title: 'Email campaign concept', tag: 'Sample Interface', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80' },
  { title: 'Infographic idea', tag: 'Concept', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80' },
  { title: 'Event promotion', tag: 'Illustrative Strategy', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80' },
];

function SectionHeading({ eyebrow, title, description, centered = true, light = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className={light ? 'mb-3 text-xs font-black uppercase tracking-[0.24em] text-blue-100' : 'mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#0879C9]'}>
        {eyebrow}
      </p>
      <h2 className={light ? 'text-3xl font-black text-white md:text-4xl' : 'text-3xl font-black text-[#12004A] md:text-4xl'}>
        {title}
      </h2>
      {description ? (
        <p className={light ? 'mt-4 text-base leading-7 text-blue-100/80' : 'mt-4 text-base leading-7 text-slate-600'}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function MarketingPromotion() {
  const [activeHeroTab, setActiveHeroTab] = useState('Campaign');
  const [selectedObjective, setSelectedObjective] = useState('Promote a School');
  const [selectedChannel, setSelectedChannel] = useState('Website');
  const [activeChannel, setActiveChannel] = useState(channels[0]);
  const [activeFunnel, setActiveFunnel] = useState('Awareness');
  const [selectedCalendar, setSelectedCalendar] = useState('Week');
  const [selectedPlannerStep, setSelectedPlannerStep] = useState('Objective');
  const [checklist, setChecklist] = useState({
    organization: true,
    objective: true,
    audience: false,
    products: false,
    brand: false,
    website: true,
    content: false,
    timeline: false,
    location: false,
    channels: true,
    materials: false,
  });
  const [serviceOpen, setServiceOpen] = useState(0);

  useEffect(() => {
    document.title = 'ILPHOTEX Marketing Growth Studio | Marketing & Promotion';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Explore ILPHOTEX marketing services for schools, businesses and organizations in Rwanda. Strategy, digital marketing, content, SEO and campaign planning support.'
      );
    }
  }, []);

  const selectedHero = heroTabs.find((item) => item.key === activeHeroTab) || heroTabs[0];

  const toggleChecklist = (key) => {
    setChecklist((current) => ({ ...current, [key]: !current[key] }));
  };

  const onSelectChannel = (channel) => {
    setSelectedChannel(channel.name);
    setActiveChannel(channel);
  };

  return (
    <div className="bg-[#F5F7FB] text-slate-800">
      <style>{`
        .marketing-scroll-smooth { scroll-behavior: smooth; }
        .dashboard-glow {
          box-shadow: 0 24px 60px rgba(73, 23, 236, 0.12);
        }
        .premium-card {
          background: linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(245,247,251,0.96) 100%);
        }
        .soft-grid {
          background-image: linear-gradient(rgba(82, 99, 138, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(82, 99, 138, 0.06) 1px, transparent 1px);
          background-size: 22px 22px;
        }
      `}</style>

      <div className="marketing-scroll-smooth">
        <section className="relative overflow-hidden bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(8,121,201,0.18),transparent_28%),radial-gradient(circle_at_left,_rgba(73,23,236,0.24),transparent_35%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-blue-100">
                <HiMegaphone className="text-[#7dd3fc]" size={16} />
                ILPHOTEX Marketing Growth Studio
              </div>
              <h1 className="max-w-xl text-4xl font-black tracking-tight text-white md:text-5xl xl:text-6xl">
                Turn Attention Into Meaningful Business Growth.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
                Strategic marketing and promotion solutions designed to help your brand reach the right audience, communicate clearly, and build stronger digital visibility.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#0879C9] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#0879C9]/25 transition hover:-translate-y-0.5 hover:bg-[#0a8fe5]">
                  Plan Your Marketing <HiArrowLongRight size={18} />
                </Link>
                <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
                  Request a Quote
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Strategy</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Content</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Campaign planning</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Measurement</span>
              </div>
            </div>

            <div className="dashboard-glow relative rounded-[30px] border border-white/10 bg-white/6 p-4 backdrop-blur-xl">
              <div className="soft-grid rounded-[24px] border border-slate-200/70 bg-[#F5F7FB] p-4">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Demo Dashboard</p>
                    <h3 className="mt-1 text-xl font-black text-[#12004A]">Marketing Command Center</h3>
                  </div>
                  <div className="rounded-full border border-[#16A34A]/30 bg-[#16A34A]/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#166534]">
                    Sample Data
                  </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-2">
                  {heroTabs.map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveHeroTab(tab.key)}
                      className={
                        activeHeroTab === tab.key
                          ? 'rounded-full bg-[#173A9B] px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-white'
                          : 'rounded-full bg-white px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
                      }
                    >
                      {tab.key}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">{selectedHero.metric}</p>
                      <h4 className="mt-1 text-lg font-black text-[#12004A]">{selectedHero.title}</h4>
                    </div>
                    <span className="rounded-full bg-[#F5F7FB] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                      {selectedHero.value}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{selectedHero.detail}</p>

                  {activeHeroTab === 'Campaign' && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl bg-[#edf6ff] p-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Objective</p>
                        <p className="mt-2 text-sm font-bold text-[#12004A]">School admissions program</p>
                      </div>
                      <div className="rounded-xl bg-[#ecfdf5] p-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#166534]">CTA</p>
                        <p className="mt-2 text-sm font-bold text-[#0f172a]">Request more information</p>
                      </div>
                      <div className="rounded-xl bg-[#fff7ed] p-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#9a5800]">Audience</p>
                        <p className="mt-2 text-sm font-bold text-[#12004A]">Parents & students</p>
                      </div>
                      <div className="rounded-xl bg-[#f5f3ff] p-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#4c1d95]">Channel mix</p>
                        <p className="mt-2 text-sm font-bold text-[#12004A]">Web + social + email</p>
                      </div>
                    </div>
                  )}

                  {activeHeroTab === 'Audience' && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {['Parents', 'Students', 'Community'].map((item) => (
                        <div key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#173A9B] text-xs font-black text-white">{item.slice(0, 1)}</div>
                          <p className="text-sm font-bold text-[#12004A]">{item}</p>
                          <p className="mt-1 text-[11px] text-slate-500">Interest segment</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeHeroTab === 'Content' && (
                    <div className="mt-5 space-y-3">
                      {['Educational post', 'Promo banner', 'Video concept', 'Parent update'].map((content, index) => (
                        <div key={content} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                          <div className="flex items-center gap-3">
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0879C9] text-[10px] font-black text-white">{index + 1}</span>
                            <span className="text-sm font-semibold text-[#12004A]">{content}</span>
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#16A34A]">Sample</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeHeroTab === 'Channels' && (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {['Website', 'Social Media', 'Email', 'Paid Ads'].map((channel) => (
                        <div key={channel} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Channel</p>
                          <p className="mt-2 text-sm font-bold text-[#12004A]">{channel}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeHeroTab === 'Analytics' && (
                    <div className="mt-5">
                      <div className="flex h-28 items-end gap-2 rounded-xl bg-[#F5F7FB] p-3">
                        {[32, 42, 36, 54, 70, 64, 84].map((height, index) => (
                          <div key={height} className="flex-1 rounded-t-lg bg-gradient-to-t from-[#173A9B] via-[#0879C9] to-[#67e8f9]" style={{ height: `${height}%`, opacity: 0.7 + index * 0.06 }} />
                        ))}
                      </div>
                      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                        {['Reach', 'Engagement', 'Leads'].map((label) => (
                          <div key={label} className="rounded-xl bg-slate-50 p-2">
                            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">{label}</p>
                            <p className="mt-1 text-sm font-black text-[#12004A]">{label === 'Reach' ? '12.4K' : label === 'Engagement' ? '3.8%' : '118'}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing is a system"
              title="Marketing Is More Than Posting Content."
              description="A strong marketing approach connects the audience, message, content, channel, engagement and measurement into a coherent communication system."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {systemStages.map(({ title, description, icon: Icon }) => (
                <div key={title} className="premium-card group rounded-[26px] border border-slate-200 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf6ff] text-[#173A9B] ring-1 ring-[#dce9ff] group-hover:bg-[#173A9B] group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-black text-[#12004A]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing objective selector"
              title="What Are You Trying to Achieve?"
              description="This guidance tool helps shape the direction of a campaign without forcing a single formula. Select a goal to see an illustrative strategy."
            />
            <div className="mt-10 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
              <div className="grid gap-3">
                {objectives.map((objective) => (
                  <button
                    key={objective}
                    type="button"
                    onClick={() => setSelectedObjective(objective)}
                    className={
                      selectedObjective === objective
                        ? 'rounded-2xl border border-[#173A9B] bg-[#173A9B] p-4 text-left text-white shadow-lg shadow-[#173A9B]/15'
                        : 'rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 text-left text-[#12004A] transition hover:border-[#0879C9] hover:bg-white'
                    }
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-sm font-black">{objective}</span>
                      <HiArrowLongRight size={16} />
                    </span>
                  </button>
                ))}
              </div>

              <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] via-white to-[#edf6ff] p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
                <span className="inline-flex rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">
                  Illustrative Strategy
                </span>
                <h3 className="mt-4 text-2xl font-black text-[#12004A]">{selectedObjective}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {objectiveDirections[selectedObjective]}
                </p>
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap gap-2">
                    {objectiveDirections[selectedObjective].split('→').map((item) => (
                      <span key={item} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                        {item.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Core marketing services"
              title="A Complete Growth Studio for Promotion and Visibility"
              description="The best marketing plan depends on the goal, audience, message, channels and communications flow. ILPHOTEX can help structure the work around those needs."
            />

            <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
              {coreServices.map((service, index) => (
                <article
                  key={service.title}
                  className={
                    serviceOpen === index
                      ? 'rounded-[28px] border border-[#173A9B] bg-gradient-to-br from-[#edf6ff] to-white p-5 shadow-[0_20px_50px_rgba(23,58,155,0.08)]'
                      : 'rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl'
                  }
                >
                  <button type="button" onClick={() => setServiceOpen(serviceOpen === index ? -1 : index)} className="w-full text-left">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173A9B] text-white">
                        {index === 0 ? <HiUsers size={22} /> : index === 1 ? <HiArrowTrendingUp size={22} /> : index === 2 ? <HiEnvelope size={22} /> : index === 3 ? <HiDocumentText size={22} /> : <HiGlobeAlt size={22} />}
                      </div>
                      <span className="rounded-full bg-[#F5F7FB] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black text-[#12004A]">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                  </button>

                  <div className="mt-5 rounded-2xl bg-[#F5F7FB] p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Visual concept</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.visual.map((value) => (
                        <span key={value} className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                          {value}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing channel explorer"
              title="Marketing Channel Guide"
              description="Marketing is not one-size-fits-all. Different organizations need different combinations of website communication, content, social channels, search visibility and direct customer outreach."
            />

            <div className="mt-10 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
              <div className="grid gap-3">
                {channels.map((channel) => (
                  <button
                    key={channel.name}
                    type="button"
                    onClick={() => onSelectChannel(channel)}
                    className={
                      selectedChannel === channel.name
                        ? 'rounded-2xl border border-[#173A9B] bg-[#173A9B] p-4 text-left text-white shadow-lg shadow-[#173A9B]/15'
                        : 'rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 text-left text-[#12004A] transition hover:border-[#0879C9] hover:bg-white'
                    }
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-base font-black">{channel.name}</span>
                      <HiArrowLongRight size={16} />
                    </span>
                  </button>
                ))}
              </div>

              <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] to-white p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#0879C9]">Marketing Channel Guide</p>
                <h3 className="mt-3 text-2xl font-black text-[#12004A]">{activeChannel.name}</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Typical purpose</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{activeChannel.purpose}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Suitable audience</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{activeChannel.audience}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 sm:col-span-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Example campaign</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{activeChannel.example}</p>
                  </div>
                  <div className="rounded-2xl bg-[#edf6ff] p-4 ring-1 ring-[#dce9ff] sm:col-span-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Possible CTA</p>
                    <p className="mt-2 text-sm font-bold text-[#12004A]">{activeChannel.cta}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing funnel"
              title="From Discovery to Relationship"
              description="The customer journey is rarely a straight line. A practical funnel helps organize how awareness, interest, consideration, action and ongoing engagement can fit together."
            />

            <div className="mt-10">
              <div className="grid gap-4 md:grid-cols-5">
                {funnelStages.map(({ stage, detail }) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setActiveFunnel(stage)}
                    className={
                      activeFunnel === stage
                        ? 'rounded-[24px] border border-[#173A9B] bg-[#173A9B] p-5 text-left text-white shadow-lg shadow-[#173A9B]/15'
                        : 'rounded-[24px] border border-slate-200 bg-white p-5 text-left text-[#12004A] transition hover:-translate-y-1 hover:shadow-lg'
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">{stage}</span>
                      <HiArrowLongRight size={16} />
                    </div>
                    <p className={activeFunnel === stage ? 'mt-4 text-sm leading-6 text-blue-50' : 'mt-4 text-sm leading-6 text-slate-600'}>{detail}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Content calendar experience"
              title="Sample Content Calendar"
              description="A content plan can help keep communication consistent, relevant and aligned to campaign needs."
              light
            />

            <div className="mt-8 flex flex-wrap gap-2">
              {calendarTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCalendar(tab)}
                  className={
                    selectedCalendar === tab
                      ? 'rounded-full bg-white px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#12004A]'
                      : 'rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-blue-100'
                  }
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {contentCalendar[selectedCalendar].map(([day, value]) => (
                <div key={`${selectedCalendar}-${day}`} className="rounded-[24px] border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:bg-white/8">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">{day}</p>
                    <span className="rounded-full bg-[#F5F7FB] px-2 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample</span>
                  </div>
                  <h3 className="mt-3 text-lg font-black text-white">{value}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Campaign planner"
              title="Campaign Planner"
              description="This is a planning interface. It helps map the communication idea before a campaign is developed or launched."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="space-y-3">
                {plannerSteps.map((step) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setSelectedPlannerStep(step)}
                    className={
                      selectedPlannerStep === step
                        ? 'flex w-full items-center justify-between rounded-2xl border border-[#173A9B] bg-[#173A9B] p-4 text-left text-white shadow-lg shadow-[#173A9B]/15'
                        : 'flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 text-left text-[#12004A] transition hover:border-[#0879C9] hover:bg-white'
                    }
                  >
                    <span className="text-sm font-black">{step}</span>
                    <span className="text-xs font-bold">{plannerSteps.indexOf(step) + 1}</span>
                  </button>
                ))}
              </div>

              <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] to-white p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Campaign summary</p>
                <h3 className="mt-3 text-2xl font-black text-[#12004A]">{selectedPlannerStep}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{planningData[selectedPlannerStep]}</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Campaign name</p>
                    <p className="mt-2 text-sm font-bold text-[#12004A]">Launch Visibility Plan</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">CTA</p>
                    <p className="mt-2 text-sm font-bold text-[#12004A]">Request more information</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F5F7FB] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Sample campaign workspace"
              title="Campaign Workspace — Sample"
              description="Conceptual interface for planning campaign priorities, actions and measurement checkpoints."
            />

            <div className="mt-10 rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_24px_50px_rgba(18,0,74,0.08)] sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-[#0879C9]">Demo Interface</p>
                  <h3 className="mt-2 text-2xl font-black text-[#12004A]">School Admissions Visibility Campaign</h3>
                </div>
                <span className="rounded-full bg-[#F5F7FB] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">
                  DEMO INTERFACE
                </span>
              </div>

              <div className="grid gap-4 lg:grid-cols-4">
                {[
                  ['Campaign Name', 'Admissions Campaign'],
                  ['Objective', 'Increase awareness'],
                  ['Audience', 'Parents & students'],
                  ['Channels', 'Website + Social + Email'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">{label}</p>
                    <p className="mt-2 text-sm font-black text-[#12004A]">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-[24px] bg-[#edf6ff] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">Content status</p>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#16A34A]">In progress</span>
                  </div>
                  <div className="mt-5 space-y-3">
                    {['Landing page draft', 'Social post set', 'Ad creative concept', 'Email announcement'].map((item) => (
                      <div key={item} className="flex items-center justify-between rounded-xl bg-white px-3 py-2">
                        <span className="text-sm font-semibold text-[#12004A]">{item}</span>
                        <HiCheckCircle className="text-[#16A34A]" size={18} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-[#F5F7FB] p-5">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">Timeline</p>
                  <div className="mt-4 space-y-3">
                    {['Week 1: Research', 'Week 2: Content creation', 'Week 3: Launch', 'Week 4: Review'].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-xl bg-white p-3">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#173A9B] text-[10px] font-black text-white">•</span>
                        <span className="text-sm font-semibold text-[#12004A]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <SectionHeading
                  eyebrow="Marketing support for schools"
                  title="Marketing Support for Schools"
                  description="School communication works best when website information, social messaging, admissions communication and event promotion are connected around a consistent strategy."
                />
                <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {schoolMarketing.map((item) => (
                      <div key={item} className="rounded-2xl bg-[#F5F7FB] p-3 text-sm font-semibold text-[#12004A]">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <SectionHeading
                  eyebrow="Marketing support for businesses & organizations"
                  title="Marketing Support for Businesses & Organizations"
                  description="Businesses and organizations often need a clearer mix of visibility, communication, conversion opportunities and campaign consistency."
                />
                <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {businessMarketing.map((item) => (
                      <div key={item} className="rounded-2xl bg-[#edf6ff] p-3 text-sm font-semibold text-[#12004A]">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing analytics dashboard"
              title="Illustrative Analytics — Not Live Data"
              description="A sample dashboard can help communicate how information may be monitored without implying live campaign results or real ILPHOTEX performance."
            />

            <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 shadow-sm">
                <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {analyticsSummary.map(({ label, value, trend }) => (
                    <div key={label} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
                      <p className="mt-2 text-xl font-black text-[#12004A]">{value}</p>
                      <p className="mt-1 text-[11px] font-bold text-[#16A34A]">{trend}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Reach trend</p>
                  <div className="mt-4 flex h-44 items-end gap-2">
                    {[22, 30, 35, 46, 58, 64, 82, 76, 88].map((height, index) => (
                      <div key={height} className="flex-1 rounded-t-xl bg-gradient-to-t from-[#173A9B] via-[#0879C9] to-[#7dd3fc]" style={{ height: `${height}%`, opacity: 0.66 + index * 0.04 }} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Channel breakdown</p>
                  <div className="mt-5 space-y-3">
                    {['Website', 'Social', 'Email', 'Search', 'Paid media'].map((type, index) => (
                      <div key={type}>
                        <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-600">
                          <span>{type}</span>
                          <span>{[38, 29, 17, 11, 5][index]}%</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-2.5 rounded-full bg-gradient-to-r from-[#173A9B] to-[#0879C9]" style={{ width: `${[38, 29, 17, 11, 5][index]}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Campaign timeline</p>
                  <div className="mt-5 space-y-3">
                    {['Discover', 'Plan', 'Create', 'Launch', 'Measure'].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#edf6ff] text-[10px] font-black text-[#173A9B]">{item.slice(0, 1)}</span>
                        <span className="text-sm font-semibold text-[#12004A]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="From idea to campaign"
              title="Discover → Plan → Create → Launch → Measure → Improve"
              description="A practical marketing process gives direction without creating unnecessary complexity."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
              {[
                ['Discover', 'Understand the objective'],
                ['Plan', 'Define audience, message, channels'],
                ['Create', 'Develop campaign materials'],
                ['Launch', 'Publish or activate the campaign'],
                ['Measure', 'Review available data'],
                ['Improve', 'Refine future communication'],
              ].map(([title, description]) => (
                <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#173A9B] text-xs font-black text-white">{title.slice(0, 1)}</div>
                  <h3 className="text-lg font-black text-[#12004A]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing strategy builder"
              title="Build a Marketing Direction"
              description="Strategy can be shaped around the type of organization, real objective and main channel."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5">
                <div className="grid gap-4">
                  <label className="block">
                    <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Business/Organization Type</span>
                    <select value={selectedObjective.includes('School') ? 'School' : 'Business'} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none ring-0">
                      <option>School</option>
                      <option>Shop</option>
                      <option>Company</option>
                      <option>NGO</option>
                      <option>Institution</option>
                      <option>Personal Brand</option>
                      <option>Event</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Primary Goal</span>
                    <select value={selectedObjective} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none ring-0">
                      {objectives.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Main Channel</span>
                    <select value={selectedChannel} onChange={(event) => setSelectedChannel(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none ring-0">
                      {channels.map((channel) => (
                        <option key={channel.name}>{channel.name}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-[#edf6ff] to-white p-6 shadow-sm">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#173A9B]">Illustrative Marketing Direction</p>
                <h3 className="mt-3 text-2xl font-black text-[#12004A]">{selectedObjective}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {objectiveDirections[selectedObjective].split('→').map((item) => (
                    <span key={item} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200">
                      {item.trim()}
                    </span>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Suggested central channel</p>
                  <p className="mt-2 text-lg font-black text-[#12004A]">{selectedChannel}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Illustrative campaign concepts"
              title="What a Campaign Can Look Like"
              description="These are concept examples designed to show creative direction, not guaranteed performance or results."
            />

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {[
                ['Example 01 — School Admissions Campaign', 'Website + Social Media + Content + Parent Communication', 'School campaign with updated website, admissions information and parent-ready communication'],
                ['Example 02 — New Product Campaign', 'Product Page + Social Content + Paid Advertising Concept + CTA', 'Launch positioning supported by product visual storytelling and channel guidance'],
                ['Example 03 — Event Promotion', 'Event Page + Social Media + Digital Poster + Reminder Communication', 'Event awareness built through clear dates, visuals and reminder messaging'],
              ].map(([title, meta, text]) => (
                <div key={title} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="inline-flex rounded-full bg-[#edf6ff] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                    Illustrative Campaign Concept
                  </span>
                  <h3 className="mt-4 text-xl font-black text-[#12004A]">{title}</h3>
                  <p className="mt-3 text-sm font-bold text-[#173A9B]">{meta}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing asset gallery"
              title="Campaign Visual Examples"
              description="A few visual mockups to demonstrate different creative directions and communication formats."
              light
            />

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {assetGallery.map((item) => (
                <div key={item.title} className="overflow-hidden rounded-[26px] border border-white/10 bg-white/5">
                  <img src={item.image} alt={item.title} className="h-64 w-full object-cover" />
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div>
                      <p className="text-lg font-black text-white">{item.title}</p>
                    </div>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-blue-100">
                      {item.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing service comparison"
              title="Choosing the Right Marketing Mix"
              description="The right combination depends on the customer’s objective, audience, channels, timeline and available resources."
            />

            <div className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="bg-[#F5F7FB] text-[#173A9B]">
                    <tr>
                      <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Service</th>
                      <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Main Purpose</th>
                      <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Typical Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Social Media Marketing', 'Audience communication', 'Brand/content campaigns'],
                      ['PPC', 'Paid visibility', 'Promotional campaigns'],
                      ['Email Marketing', 'Direct communication', 'Customer campaigns'],
                      ['Content Marketing', 'Valuable communication', 'Education/engagement'],
                      ['SEO', 'Search visibility', 'Website discovery'],
                    ].map(([service, purpose, use]) => (
                      <tr key={service} className="border-t border-slate-200">
                        <td className="px-5 py-4 text-sm font-black text-[#12004A]">{service}</td>
                        <td className="px-5 py-4 text-sm text-slate-600">{purpose}</td>
                        <td className="px-5 py-4 text-sm text-slate-600">{use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Before starting your campaign"
              title="Before Starting Your Campaign"
              description="A short checklist can help organize the information needed before building the campaign direction."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[
                ['organization', 'Business/organization information'],
                ['objective', 'Marketing objective'],
                ['audience', 'Target audience'],
                ['products', 'Product/service information'],
                ['brand', 'Existing brand assets'],
                ['website', 'Website/social accounts'],
                ['content', 'Content requirements'],
                ['timeline', 'Campaign timeline'],
                ['location', 'Geographic audience'],
                ['channels', 'Preferred communication channels'],
                ['materials', 'Existing marketing materials'],
              ].map(([key, label]) => (
                <label key={key} className="flex cursor-pointer items-start gap-3 rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-4">
                  <input type="checkbox" checked={checklist[key]} onChange={() => toggleChecklist(key)} className="mt-1 h-4 w-4 rounded border-slate-300 text-[#173A9B] focus:ring-[#173A9B]" />
                  <span className="text-sm font-medium text-[#12004A]">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#12004A] via-[#173A9B] to-[#0879C9] p-8 text-white shadow-[0_30px_80px_rgba(23,58,155,0.25)] sm:p-10">
            <SectionHeading
              eyebrow="Request marketing support"
              title="Ready to Build a Clearer Marketing Direction?"
              description="Tell us what you want to promote, who you want to reach, and what you want your audience to do next."
              light
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#173A9B] transition hover:-translate-y-0.5 hover:bg-[#edf6ff]">
                Request a Quote <HiArrowLongRight size={18} />
              </Link>
              <a href="mailto:ilphotechltd@gmail.com?subject=Marketing%20Support%20Request" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
                Talk to ILPHOTEX
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[#F5F7FB] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(18,0,74,0.06)] sm:p-8">
            <SectionHeading
              eyebrow="Marketing requirements form"
              title="Tell Us About Your Marketing Need"
              description="Share the basics and we can discuss how a marketing plan could be structured around your objective, audience and available channels."
            />

            <form className="mt-8 grid gap-4 md:grid-cols-2">
              {[
                ['Name', 'text'],
                ['Organization/Business', 'text'],
                ['Email', 'email'],
                ['Phone', 'tel'],
                ['Organization Type', 'text'],
                ['Marketing Objective', 'text'],
              ].map(([label, type]) => (
                <label key={label} className="block">
                  <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</span>
                  <input type={type} className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
                </label>
              ))}

              <label className="block md:col-span-2">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Target Audience</span>
                <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Services Needed</span>
                <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Preferred Channels</span>
                <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Campaign Timeline</span>
                <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Additional Requirements</span>
                <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
              </label>

              <div className="md:col-span-2 mt-2 flex justify-end">
                <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 text-sm font-black text-white transition hover:bg-[#12004A]">
                  Send Request <HiArrowLongRight size={18} />
                </Link>
              </div>
            </form>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions About Marketing Support"
              description="Helpful answers for customers thinking about digital visibility, communication and campaign direction."
            />

            <div className="mt-10 space-y-3">
              {faqs.map(({ q, a }) => (
                <details key={q} className="group rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm open:bg-[#F5F7FB]">
                  <summary className="cursor-pointer list-none text-left text-lg font-black text-[#12004A]">
                    {q}
                  </summary>
                  <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Marketing works better when your digital presence is connected"
              title="Marketing Works Better When Your Digital Presence Is Connected."
              description="Marketing can function more effectively when it is aligned with the broader digital and business system supporting the organization."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {supportLinks.map((link) => (
                <Link key={link.label} to={link.path} className="rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-4 text-sm font-black text-[#12004A] transition hover:-translate-y-1 hover:border-[#173A9B] hover:bg-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Why ILPHOTEX"
              title="One Team Across Digital and Business Services"
              description="Marketing can connect naturally with ILPHOTEX’s wider services in website development, branding, digital systems, school communication and practical business support."
            />

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {[
                ['Practical, Customer-Focused Planning', 'Marketing activities can be structured around the customer’s specific needs and communication goals.'],
                ['Digital + Creative Capabilities', 'Marketing can connect with websites, graphic design, content planning and digital tools.'],
                ['Flexible Service Scope', 'Customers can request individual services or a broader marketing arrangement.'],
                ['A Stronger Digital Presence', 'Marketing becomes more effective when paired with clear messaging and stronger digital channels.'],
              ].map(([title, description]) => (
                <div key={title} className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf6ff] text-[#173A9B]">
                    {title.includes('Practical') ? <HiBriefcase size={22} /> : title.includes('Digital') ? <HiSparkles size={22} /> : title.includes('Flexible') ? <HiPresentationChartLine size={22} /> : <HiBuildingOffice2 size={22} />}
                  </div>
                  <h3 className="text-lg font-black text-[#12004A]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0B0F1A] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0ea5e9] p-7 text-white sm:p-10">
            <SectionHeading
              eyebrow="Final CTA"
              title="Let’s Plan Your Next Campaign."
              description="Whether you are promoting a school, launching a product, growing a business, promoting an event, or strengthening your digital presence, ILPHOTEX can help you structure the marketing work around your goals."
              light
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#173A9B] transition hover:-translate-y-0.5 hover:bg-[#edf6ff]">
                Request a Quote <HiArrowLongRight size={18} />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
                Explore Our Services
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
