import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowLongRight,
  HiBolt,
  HiChartBar,
  HiCheckCircle,
  HiChevronDown,
  HiCog6Tooth,
  HiCursorArrowRays,
  HiEnvelope,
  HiGlobeAlt,
  HiMegaphone,
  HiPresentationChartLine,
  HiSpeakerWave,
  HiSparkles,
  HiUsers,
} from 'react-icons/hi2';

const valueCards = [
  ['Reach', 'Get your brand in front of relevant audiences.'],
  ['Engage', 'Create content that encourages people to interact.'],
  ['Convert', 'Turn attention and interest into meaningful actions.'],
  ['Measure', 'Use performance data to understand what is working.'],
];

const services = [
  {
    title: 'Search Engine Optimization (SEO)',
    description: 'Improve your website visibility in search engines through structured, relevant and sustainable SEO practices.',
    icon: HiGlobeAlt,
    accent: 'from-[#4917EC] to-[#173A9B]',
    bullets: ['Keyword research', 'On-page SEO', 'Technical SEO', 'Search monitoring'],
  },
  {
    title: 'Social Media Marketing',
    description: 'Build more consistent visibility across the right social channels through content and engagement planning.',
    icon: HiSpeakerWave,
    accent: 'from-[#173A9B] to-[#0879C9]',
    bullets: ['Content strategy', 'Posting plans', 'Engagement', 'Channel growth'],
  },
  {
    title: 'Email Marketing',
    description: 'Keep audiences informed with campaigns designed around communication goals, newsletters and customer updates.',
    icon: HiEnvelope,
    accent: 'from-[#0879C9] to-[#4fb4ff]',
    bullets: ['Campaign planning', 'Audience lists', 'Newsletters', 'Performance tracking'],
  },
  {
    title: 'Online Advertising / PPC',
    description: 'Reach relevant audiences with clearer campaign targeting, landing pages and performance-focused messaging.',
    icon: HiBolt,
    accent: 'from-[#0f5db5] to-[#4917EC]',
    bullets: ['Campaign strategy', 'Audience targeting', 'Ads creative', 'Conversion review'],
  },
  {
    title: 'Content Marketing',
    description: 'Build trust and awareness through useful, branded, informative and engaging content across digital channels.',
    icon: HiSparkles,
    accent: 'from-[#173A9B] to-[#4917EC]',
    bullets: ['Educational content', 'Promotional pieces', 'Brand story', 'Visual content'],
  },
  {
    title: 'Performance Reporting',
    description: 'Use marketing data to review what is working, what needs improvement and what to test next.',
    icon: HiChartBar,
    accent: 'from-[#0d7ad9] to-[#173A9B]',
    bullets: ['Traffic', 'Leads', 'Engagement', 'Optimization'],
  },
];

const funnelStages = [
  {
    title: 'Awareness',
    text: 'People discover your brand.',
    channels: ['SEO', 'Social', 'Advertising'],
  },
  {
    title: 'Interest',
    text: 'They explore your content or services.',
    channels: ['Website', 'Content', 'Video'],
  },
  {
    title: 'Consideration',
    text: 'They compare options and learn more.',
    channels: ['Landing Page', 'Email', 'Brand content'],
  },
  {
    title: 'Action',
    text: 'They contact, purchase, register or request information.',
    channels: ['Quote', 'Contact', 'Purchase'],
  },
  {
    title: 'Retention',
    text: 'You continue engaging with existing customers.',
    channels: ['Email', 'Social', 'Customer communication'],
  },
];

const dashboardTabs = {
  Overview: ['Website Traffic', 'Leads', 'Engagement', 'Conversions'],
  SEO: ['Search Visibility', 'Organic Traffic', 'Top Pages', 'Keyword Performance'],
  Social: ['Reach', 'Engagement', 'Followers', 'Content Performance'],
  Content: ['Blog Views', 'Downloads', 'Shares', 'Time on Page'],
  Advertising: ['Impressions', 'Clicks', 'CTR', 'Leads'],
  Email: ['Sent', 'Open Rate', 'Clicks', 'Conversions'],
};

const planningSteps = [
  ['Goal', 'What are we trying to achieve?'],
  ['Audience', 'Who are we trying to reach?'],
  ['Message', 'What should they understand?'],
  ['Channel', 'Where should we reach them?'],
  ['Content', 'What should we publish?'],
  ['Budget', 'What resources are available?'],
  ['Measurement', 'How will performance be evaluated?'],
];

const targetAudienceCards = [
  ['Businesses', 'Build visibility and generate customer interest.'],
  ['Schools', 'Promote programs, admissions, events and school activities.'],
  ['NGOs & Organizations', 'Communicate initiatives and reach relevant audiences.'],
  ['Shops & Retail', 'Promote products and offers.'],
  ['Startups', 'Build awareness and communicate their value proposition.'],
  ['Professional Services', 'Build credibility and generate inquiries.'],
];

const faqItems = [
  ['What digital marketing services does ILPHOTEX provide?', 'ILPHOTEX can support digital marketing services such as SEO, social media marketing, email marketing, online advertising and content marketing depending on the agreed scope.'],
  ['Can you manage our social media?', 'Social media strategy, content development and management can be discussed depending on the client’s goals and scope.'],
  ['Can you help promote a school?', 'Yes. Website promotion, admissions campaigns, social media content and digital communication can be planned around school objectives.'],
  ['Do you guarantee Google rankings?', 'No. Search performance depends on many factors, and no ethical provider can guarantee specific rankings.'],
  ['Do you guarantee sales from advertising?', 'No. Advertising performance depends on targeting, offer, creative, budget, competition, landing page quality and other market factors.'],
  ['Can you create social media graphics?', 'Yes. Graphic design and branding services can support digital campaigns and creative delivery.'],
  ['Can you build a website and market it?', 'Yes. Website development and digital marketing can work together as part of a larger digital strategy.'],
  ['Do you provide monthly marketing services?', 'Ongoing services can be discussed according to organisational needs and the agreed scope.'],
  ['How do you measure marketing performance?', 'Relevant metrics may include traffic, engagement, leads, clicks, conversions and other indicators depending on the campaign objective.'],
];

const socialTabs = {
  Content: ['Educational post', 'Promotional post', 'Brand update', 'Campaign teaser'],
  Engagement: ['Community response', 'Comments', 'Audience interaction', 'Replies'],
  Growth: ['Reach', 'Followers', 'Website visits', 'Shareability'],
  Analytics: ['Post insights', 'Traffic sources', 'Engagement rate', 'Best-performing content'],
};

const contentBlocks = [
  ['Educational', 'Tips, guides and explanations that help the audience understand a topic.'],
  ['Promotional', 'Products, services, launches, offers and value-focused messaging.'],
  ['Brand', 'Story, identity, values and the reason behind the business.'],
  ['Informational', 'News, updates, announcements and relevant communication.'],
  ['Visual', 'Graphics, videos and infographics to support sharing and retention.'],
];

const goalOptions = [
  { key: 'I want more people to discover my business', areas: ['SEO', 'Social Media', 'Content Marketing', 'Advertising'] },
  { key: 'I want more inquiries', areas: ['Landing Pages', 'Advertising', 'Content', 'Conversion Strategy'] },
  { key: 'I want to grow my social presence', areas: ['Social Media', 'Content', 'Community engagement'] },
  { key: 'I want to promote a product', areas: ['Social', 'Advertising', 'Content', 'Landing Page'] },
  { key: 'I want more website visitors', areas: ['SEO', 'Content', 'Advertising'] },
  { key: 'I want to communicate with existing customers', areas: ['Email', 'Social', 'Content'] },
];

const marketingPackages = [
  ['Starter Digital Presence', ['Social media setup/strategy', 'Basic content planning', 'Digital presence review']],
  ['Growth Marketing', ['SEO', 'Social media', 'Content marketing', 'Campaign management', 'Analytics']],
  ['Campaign Marketing', ['Campaign strategy', 'Advertising', 'Landing page support', 'Content', 'Performance reporting']],
];

const sampleCampaigns = [
  'School Admissions Campaign',
  'Small Business Awareness Campaign',
  'Product Promotion Campaign',
  'Service Launch Campaign',
  'Social Media Awareness Campaign',
  'Website Traffic Campaign',
];

const contentCalendar = {
  Education: ['SEO tips', 'Customer education', 'How-to content', 'Insights'],
  Business: ['Service highlight', 'Brand value', 'Case insights', 'Offer spotlight'],
  Promotion: ['Limited offer', 'Service launch', 'Product push', 'Campaign message'],
  Brand: ['Vision', 'Values', 'Behind the brand', 'Storytelling'],
  Engagement: ['Polls', 'Questions', 'Community stories', 'Audience Q&A'],
};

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

function usePageMeta() {
  useEffect(() => {
    document.title = 'Digital Marketing Services | SEO, Social Media & Online Advertising | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Digital marketing services including SEO, social media marketing, content marketing, email campaigns and online advertising for businesses, schools and organizations.'
      );
    }
  }, []);
}

export default function DigitalMarketing() {
  const [selectedTab, setSelectedTab] = useState('Overview');
  const [selectedSocialTab, setSelectedSocialTab] = useState('Content');
  const [selectedGoal, setSelectedGoal] = useState(goalOptions[0].key);
  const [activeFaq, setActiveFaq] = useState(0);
  const [selectedCalendar, setSelectedCalendar] = useState('Education');

  usePageMeta();

  const activeGoal = goalOptions.find((item) => item.key === selectedGoal) || goalOptions[0];

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              Digital Marketing
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Turn Your Online Presence Into Business Growth
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Strategic digital marketing solutions that help businesses, schools and organizations reach the right audience, build visibility, generate interest and measure their digital performance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Request a Marketing Quote <HiArrowLongRight size={19} />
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
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Marketing Dashboard</div>
                    <div className="mt-2 text-2xl font-black text-[#173A9B]">Performance Overview</div>
                  </div>
                  <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#173A9B]">Demo Data</div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    ['Website Visitors', '+24%'],
                    ['Social Engagement', '+18%'],
                    ['Leads', '128'],
                    ['Campaign Reach', '24.8K'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-[18px] border border-slate-200 bg-white p-3 shadow-sm">
                      <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
                      <div className="mt-2 text-xl font-black text-[#173A9B]">{value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-[20px] bg-[#f5f7fb] p-4">
                    <div className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Traffic Growth</div>
                    <div className="flex h-24 items-end gap-2">
                      {[20, 35, 28, 46, 62, 58, 80].map((height, index) => (
                        <span key={index} className="flex-1 rounded-t bg-[#173A9B]" style={{ height: `${height}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[20px] bg-[#edf6ff] p-4">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Campaign Mix</div>
                    <div className="mt-4 space-y-3">
                      {['SEO 41%', 'Social 28%', 'Ads 22%', 'Email 9%'].map((label) => (
                        <div key={label} className="flex items-center justify-between text-sm font-bold text-[#173A9B]">
                          <span>{label.split(' ')[0]}</span>
                          <div className="h-2 w-20 rounded-full bg-white">
                            <div className="h-2 rounded-full bg-[#0879C9]" style={{ width: label.split(' ')[1] }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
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
          eyebrow="Digital Marketing Built Around Your Goals"
          title="Strategy Before Activity"
          description="Digital marketing should not simply mean posting content without direction. A stronger approach connects business objectives, target audience and channel strategy to meaningful actions."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="grid gap-4">
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Business Goal</div>
              <div className="mx-auto h-8 w-px bg-slate-300" />
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Target Audience</div>
              <div className="mx-auto h-8 w-px bg-slate-300" />
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Marketing Strategy</div>
              <div className="mx-auto h-8 w-px bg-slate-300" />
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Content &amp; Campaigns</div>
              <div className="mx-auto h-8 w-px bg-slate-300" />
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Leads / Actions</div>
              <div className="mx-auto h-8 w-px bg-slate-300" />
              <div className="rounded-[20px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.2em] text-[#173A9B]">Measurement &amp; Optimization</div>
            </div>
          </div>

          <div className="space-y-4">
            {[
              ['Clearer direction', 'Marketing activities make more sense when built around the actual goal.'],
              ['Better audience targeting', 'Strategy can align content and channels to relevant audiences.'],
              ['Measurable improvement', 'Performance review helps identify what is working and what needs adjustment.'],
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
          eyebrow="Our Digital Marketing Services"
          title="A Practical Mix of Growth, Visibility and Conversion"
          description="The best digital marketing approach depends on the goal, audience, channels available and how the customer wants to attract attention and action."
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
                  Explore <HiArrowLongRight size={15} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Search Engine Optimization"
          title="SEO"
          description="Improve your website visibility in search engines through structured, relevant and sustainable SEO practices."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Search Result</div>
            <div className="mt-5 rounded-[22px] bg-[#f5f7fb] p-5">
              <div className="text-sm font-bold text-[#173A9B]">ILPHOTEX</div>
              <div className="mt-2 text-lg font-black text-[#0879C9]">Digital Solutions for Businesses &amp; Schools</div>
              <p className="mt-2 text-sm text-slate-600">Website, ICT, branding and digital support for organizations and institutions.</p>
            </div>
          </div>
          <div className="space-y-4 rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            {[
              ['Keyword research', 'Topics and search intent can guide what content is worth creating.'],
              ['On-page SEO', 'Page structure, metadata and content clarity can improve discoverability.'],
              ['Technical SEO', 'Site health, crawlability and technical organization support sustainable visibility.'],
              ['Performance review', 'Search results can be reviewed and adjusted over time.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[20px] bg-white p-4 shadow-sm">
                <h3 className="font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Build a Consistent Social Media Presence"
          title="Social Media Marketing"
          description="A stronger social presence can help reach audiences through content, engagement and consistent communication."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(socialTabs).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedSocialTab(tab)}
                className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${selectedSocialTab === tab ? 'bg-[#173A9B] text-white shadow-lg' : 'border border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['Promotional post', 'Campaign promotion'],
                ['Educational post', 'Value-based content'],
                ['Product/service post', 'Offer highlight'],
                ['Announcement', 'Updates and news'],
                ['Video concept', 'Short-form content'],
                ['Brand story', 'Identity and relevance'],
              ].map(([title, caption]) => (
                <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-4 shadow-sm">
                  <div className="mb-3 h-24 rounded-[18px] bg-[linear-gradient(135deg,#173A9B,#0879C9)]" />
                  <div className="text-sm font-black text-[#173A9B]">{title}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.12em] text-slate-500">{caption}</div>
                </div>
              ))}
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{selectedSocialTab}</div>
              <div className="mt-5 space-y-3">
                {socialTabs[selectedSocialTab].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-[18px] bg-white p-3 shadow-sm">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]">
                      <HiUsers size={16} />
                    </span>
                    <span className="text-sm font-bold text-[#173A9B]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Content That Gives People a Reason to Pay Attention"
          title="Content Marketing"
          description="Content can support SEO, social media, email communication and customer education when connected to a clear goal and audience."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-5">
          {contentBlocks.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Stay Connected With Your Audience"
          title="Email Marketing"
          description="Illustrative demo data only — email marketing can support communication, engagement and follow-up when aligned to the objective."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Sample Email Campaign</div>
            <div className="mt-5 space-y-3">
              <div className="rounded-[18px] bg-white/10 p-3">Campaign Name: Monthly Update</div>
              <div className="rounded-[18px] bg-white/10 p-3">Audience: Subscribers</div>
              <div className="rounded-[18px] bg-white/10 p-3">Subject Line: New updates and opportunities</div>
              <div className="rounded-[18px] bg-white/10 p-3">Open Rate: 34%</div>
              <div className="rounded-[18px] bg-white/10 p-3">Click Rate: 7.8%</div>
            </div>
          </div>

          <div className="space-y-4 rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            {[
              ['Campaign planning', 'Audience, timing and message can shape the campaign structure.'],
              ['Newsletter design', 'Email design should support readability and clarity.'],
              ['Promotional emails', 'Offers and updates can be used to encourage action.'],
              ['Performance review', 'Open and click data can help improve future email communication.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[20px] bg-white p-4 shadow-sm">
                <h3 className="font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Put Your Message in Front of the Right Audience"
          title="Online Advertising / PPC"
          description="Advertising performance depends on targeting, offer, creative, landing pages, budget and competitive conditions."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Advertising Dashboard</div>
            <div className="mt-5 space-y-4">
              {[
                ['Campaign', 'Website Awareness'],
                ['Audience', 'Local businesses'],
                ['Budget', '$500'],
                ['Impressions', '24.8K'],
                ['Clicks', '1,420'],
                ['Leads', '64'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B]">
                  <span>{label}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Campaign Funnel</div>
            <div className="mt-5 grid gap-3">
              {['Ad Impression', 'Click', 'Landing Page', 'Action', 'Lead / Customer'].map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[#173A9B] text-sm font-black text-white">{index + 1}</div>
                  <div className="flex-1 rounded-[18px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">{step}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From Awareness to Action"
          title="Digital Marketing Funnel"
          description="A stronger marketing funnel helps connect discovery to interest, consideration and action."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 lg:grid-cols-5">
          {funnelStages.map(({ title, text, channels }) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {channels.map((channel) => (
                  <span key={channel} className="rounded-full bg-white px-2 py-1 text-[8px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                    {channel}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Measure What Matters"
          title="Sample Analytics Dashboard"
          description="Sample analytics interface — demo data only."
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
            <div className="mb-5 text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Analytics Interface — Demo Data</div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {dashboardTabs[selectedTab].map((metric) => (
                <div key={metric} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{metric}</div>
                  <div className="mt-3 text-2xl font-black text-[#173A9B]">{metric.includes('Traffic') ? '18.4K' : metric.includes('Leads') ? '128' : metric.includes('Engagement') ? '7.8%' : metric.includes('Conversions') ? '42' : metric.includes('Organic') ? '14.2K' : metric.includes('Reach') ? '24.8K' : metric.includes('Clicks') ? '1.4K' : metric.includes('Open') ? '34%' : metric.includes('Content') ? '96' : '—'}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Every Campaign Starts With a Plan"
          title="Campaign Planning"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-7">
          {planningSteps.map(([label, description]) => (
            <div key={label} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Your Website Is the Center of Your Digital Presence"
          title="Website + Digital Marketing Connection"
          description="Digital channels are more effective when they generate attention, interest and action toward a clear destination such as a website, landing page or contact point."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {['Social Media', 'Advertising', 'SEO', 'Email', 'Content'].map((channel) => (
                <div key={channel} className="rounded-[18px] bg-white p-3 text-center text-xs font-black uppercase tracking-[0.14em] text-[#173A9B] shadow-sm">
                  {channel}
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-[#173A9B] text-white">↓</div>
            </div>
            <div className="mt-5 rounded-[18px] bg-[#173A9B] p-4 text-center text-xs font-black uppercase tracking-[0.14em] text-white shadow-lg">
              YOUR WEBSITE
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {['Contact', 'Quote', 'Purchase', 'Registration', 'Inquiry'].map((item) => (
                <div key={item} className="rounded-[18px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.14em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Turn Clicks Into Meaningful Actions"
          title="Sample Landing Page Concept"
          description="This is a concept example only. The right CTA depends on the customer goal and campaign objective."
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="rounded-[24px] bg-white p-5 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Landing Page</div>
            <h3 className="mt-4 text-3xl font-black text-[#173A9B]">Grow Your Digital Reach</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">A practical digital marketing approach focused on visibility, communication and conversion opportunities.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {['Request a Quote', 'Contact Us', 'Learn More'].map((cta) => (
                <button key={cta} type="button" className="rounded-xl bg-[#173A9B] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-white">
                  {cta}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our Digital Marketing Process"
          title="A Clear Path From Strategy to Improvement"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-7">
          {['Discover', 'Research', 'Strategize', 'Create', 'Launch', 'Measure', 'Optimize'].map((step, index) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">0{index + 1}</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Digital Marketing for Different Types of Organizations"
          title="Who We Serve"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {targetAudienceCards.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Audience</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Help Your School Be Found and Remembered"
          title="School Digital Marketing"
          description="Digital marketing can help schools communicate important information, promote programs and create stronger awareness."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#edf6ff,#ffffff)] p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {['School Website', 'Social Media', 'Admissions Campaign', 'Parent Communication', 'School Events', 'Educational Content'].map((item) => (
                <div key={item} className="rounded-[18px] border border-slate-200 bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Admissions campaigns', 'Support awareness and information sharing for prospective families and learners.'],
                ['School website promotion', 'Improve visibility for the school’s programs, services and updates.'],
                ['Parent communication', 'Create a more consistent and informative flow of updates and information.'],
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
          eyebrow="Sample Content Calendar"
          title="Monthly Content Planning Demo"
          description="Sample content calendar — not a fixed strategy for every client."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(contentCalendar).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedCalendar(tab)}
                className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${selectedCalendar === tab ? 'bg-[#173A9B] text-white shadow-lg' : 'border border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contentCalendar[selectedCalendar].map((item) => (
              <div key={item} className="rounded-[20px] border border-slate-200 bg-[#f5f7fb] p-4 text-center text-sm font-bold text-[#173A9B] shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample Campaign Concepts"
          title="Campaign Showcase"
          description="These are sample campaign concepts, not real client projects or results."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {sampleCampaigns.map((campaign) => (
            <div key={campaign} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Campaign Concept</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{campaign}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">A concept focused on clarity, audience fit and relevant digital delivery.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Possible Service Scope"
          title="Marketing Package Concepts"
          description="Final package depends on business requirements and the agreed scope."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {marketingPackages.map(([title, items]) => (
            <div key={title} className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Package</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <div className="mt-5 space-y-3">
                {items.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-[16px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]">
                      <HiCheckCircle size={14} />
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
          eyebrow="Understand What Your Marketing Is Doing"
          title="Sample Marketing Report"
          description="Illustrative reporting concept only."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['Traffic', 'Where visitors came from.'],
                ['Engagement', 'How people interacted.'],
                ['Leads', 'Meaningful inquiries generated.'],
                ['Conversions', 'Completed actions.'],
                ['Content', 'Which content performed better.'],
                ['Recommendations', 'What could be improved next.'],
              ].map(([label, text]) => (
                <div key={label} className="rounded-[20px] bg-[#f5f7fb] p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Traffic Overview</div>
            <div className="mt-5 flex h-40 items-end gap-2">
              {[25, 40, 30, 55, 60, 78, 90].map((height, index) => (
                <span key={index} className="flex-1 rounded-t bg-[#173A9B]" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Is Your Main Marketing Goal?"
          title="Interactive Goal Selector"
          description="This is a general guidance tool and not an automated marketing consultation."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {goalOptions.map(({ key }) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedGoal(key)}
                className={`w-full rounded-[18px] border px-4 py-3 text-left font-black transition ${selectedGoal === key ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {key}
              </button>
            ))}
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Possible Marketing Areas</div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{activeGoal.key}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {activeGoal.areas.map((area) => (
                <span key={area} className="rounded-full bg-white px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {area}
                </span>
              ))}
            </div>
            <Link to="/quote" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0f2d6f]">
              Discuss Your Requirements <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Why Choose ILPHOTEX?"
          title="Clear Strategy, Connected Services and Practical Growth Support"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-5">
          {[
            ['Strategy Before Activity', 'Marketing starts with objectives rather than random content.'],
            ['Connected Digital Services', 'Marketing can work with websites, branding and ICT services.'],
            ['Clear Communication', 'Goals and deliverables can be discussed before implementation.'],
            ['Data-Informed Improvement', 'Performance information can help identify areas for improvement.'],
            ['Flexible Solutions', 'Activities can be adapted to the organization’s needs.'],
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
          <SectionHeading eyebrow="FAQ" title="Questions About Digital Marketing" />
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

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiMegaphone className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to Grow Your Digital Presence?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Tell us what you want to achieve online, and let’s build a practical digital marketing strategy around your goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a Marketing Quote <HiArrowLongRight size={19} />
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
