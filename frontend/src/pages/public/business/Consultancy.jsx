import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiArrowTrendingUp,
  HiBolt,
  HiBriefcase,
  HiBuildingOffice2,
  HiCalendarDays,
  HiChartBar,
  HiCheckCircle,
  HiClipboardDocumentList,
  HiCog6Tooth,
  HiCurrencyDollar,
  HiDocumentText,
  HiExclamationTriangle,
  HiFlag,
  HiGlobeAlt,
  HiLightBulb,
  HiMagnifyingGlass,
  HiMap,
  HiPresentationChartLine,
  HiSparkles,
  HiUsers,
} from 'react-icons/hi2';

const challengeMap = {
  'Starting a Business': {
    title: 'Illustrative Advisory Direction',
    steps: ['Idea review', 'Customer definition', 'Business model', 'Launch planning', 'Operating model'],
    description: 'A new venture benefits from business model clarity, customer definition, and a realistic launch plan before expansion begins.',
  },
  'Business Strategy': {
    title: 'Illustrative Advisory Direction',
    steps: ['Current state', 'Direction', 'Priorities', 'Action plan', 'Review'],
    description: 'The business can be reviewed against its goals, market position, and operational realities to improve strategic clarity.',
  },
  'Financial Planning': {
    title: 'Illustrative Advisory Direction',
    steps: ['Revenue review', 'Cost structure', 'Cash-flow planning', 'Budget', 'Scenario planning'],
    description: 'A practical financial planning review can help separate revenue drivers, costs, and planning assumptions before actions are taken.',
  },
  'Market Research': {
    title: 'Illustrative Advisory Direction',
    steps: ['Customer review', 'Competitor scan', 'Need analysis', 'Positioning', 'Opportunity review'],
    description: 'Market understanding helps clarify customers, product fit, real demand, and where the business may need deeper validation.',
  },
  'Low Sales': {
    title: 'Illustrative Advisory Direction',
    steps: ['Customer review', 'Offer clarity', 'Sales process', 'Channel review', 'Conversion review'],
    description: 'A sales review can focus on demand, customer experience, conversion friction, and how the offer is being presented to the market.',
  },
  'Operational Challenges': {
    title: 'Illustrative Advisory Direction',
    steps: ['Current process', 'Identify bottlenecks', 'Review resources', 'Improve workflow', 'Define measures'],
    description: 'Operational improvement depends on identifying bottlenecks, clarifying roles, and reviewing how work moves through the business.',
  },
  'Cost Management': {
    title: 'Illustrative Advisory Direction',
    steps: ['Cost review', 'Priority analysis', 'Resource mapping', 'Efficiency check', 'Action review'],
    description: 'Cost management work often starts with understanding where spending is happening and which costs link most directly to value delivery.',
  },
  'Digital Transformation': {
    title: 'Illustrative Advisory Direction',
    steps: ['Process review', 'System needs', 'Automation fit', 'Implementation path', 'Monitoring'],
    description: 'Digital transformation is often best guided by process review, system requirements, and a realistic roadmap for change.',
  },
  'Business Expansion': {
    title: 'Illustrative Advisory Direction',
    steps: ['Current capacity', 'Growth opportunity', 'People and systems', 'Finance check', 'Roadmap'],
    description: 'Expansion planning needs to balance demand, operational capacity, resources, and likely pressure points before scaling begins.',
  },
  'School Management Challenges': {
    title: 'Illustrative Advisory Direction',
    steps: ['Operations review', 'Resource planning', 'Procurement review', 'Communication', 'Reporting'],
    description: 'School management support can cover resource planning, communication, operational flow, and practical systems for smoother administration.',
  },
  'Business Process Improvement': {
    title: 'Illustrative Advisory Direction',
    steps: ['Process map', 'Observe gaps', 'Simplify workflow', 'Measure changes', 'Review'],
    description: 'Process improvement can help reduce delays, clarify roles, and strengthen the consistency of operational delivery.',
  },
  'Growth Planning': {
    title: 'Illustrative Advisory Direction',
    steps: ['Assess current state', 'Set growth priorities', 'Review resources', 'Plan actions', 'Track progress'],
    description: 'A growth plan helps businesses assess timing, capacity, people, systems, and the next practical steps for expansion.',
  },
  Other: {
    title: 'Illustrative Advisory Direction',
    steps: ['Business context', 'Specific concern', 'Priorities', 'Action path', 'Review'],
    description: 'A focused engagement can start with one challenge, one department, or one strategic question and grow from there based on need.',
  },
};

const businessFramework = [
  {
    key: 'Business Model',
    question: 'How does the business create and deliver value?',
    detail: 'Creates clarity around value proposition, operating model, and business logic.',
  },
  {
    key: 'Market',
    question: 'Who are the customers and what alternatives exist?',
    detail: 'Helps review audience segments, customer needs, and competitive context.',
  },
  {
    key: 'Customers',
    question: 'What do customers value, what do they need, and how do they experience the offer?',
    detail: 'Explores service quality, demand, and customer interaction points.',
  },
  {
    key: 'Finance',
    question: 'What are the major costs, revenue drivers, and cash-flow considerations?',
    detail: 'Useful for budget review, pricing logic, cost structure, and planning assumptions.',
  },
  {
    key: 'Operations',
    question: 'Where are delays, duplication, or inefficiencies?',
    detail: 'Reviews workflow, process ownership, and operational complexity.',
  },
  {
    key: 'People',
    question: 'Who is responsible for what, and which capabilities are needed?',
    detail: 'Focuses on roles, responsibilities, capacity, and staffing considerations.',
  },
  {
    key: 'Technology',
    question: 'Which digital tools could improve systems, visibility, or decision-making?',
    detail: 'Surfaces where software, automation, and digital support may be relevant.',
  },
  {
    key: 'Growth',
    question: 'What resources and systems are needed for expansion?',
    detail: 'Supports planning around scale, readiness, and management discipline.',
  },
];

const serviceCards = [
  {
    title: 'Business Strategy Consulting',
    tag: 'Available Service',
    description: 'Support around business direction, priorities, and practical decision-making.',
    focus: ['Business model review', 'Strategic planning', 'Objectives', 'Competitive positioning', 'Decision frameworks'],
    icon: HiPresentationChartLine,
    accent: 'from-[#173A9B] to-[#0879C9]',
  },
  {
    title: 'Financial Advisory Services',
    tag: 'Business Financial Planning Support',
    description: 'Structured support for planning, cost review, cash flow planning, and business financial organization.',
    focus: ['Budget planning', 'Cost structure review', 'Cash-flow planning', 'Pricing analysis', 'Scenario planning'],
    icon: HiCurrencyDollar,
    accent: 'from-[#16A34A] to-[#0879C9]',
  },
  {
    title: 'Market Analysis & Research',
    tag: 'Sample Dashboard',
    description: 'A practical market lens for reviewing customers, demand, competition, and growth options.',
    focus: ['Customer research', 'Competitor analysis', 'Market segmentation', 'Opportunity identification', 'Pricing research'],
    icon: HiMagnifyingGlass,
    accent: 'from-[#F59E0B] to-[#EAB308]',
  },
  {
    title: 'Operational Efficiency Review',
    tag: 'Illustrative Framework',
    description: 'Support for reviewing workflows, bottlenecks, and opportunities to streamline day-to-day work.',
    focus: ['Process mapping', 'Bottleneck review', 'Documentation', 'Workflow design', 'Monitoring'],
    icon: HiCog6Tooth,
    accent: 'from-[#4917EC] to-[#173A9B]',
  },
  {
    title: 'Growth Planning & Scaling',
    tag: 'Concept',
    description: 'Planning support that helps prepare resources, systems, and decision paths before growth creates pressure.',
    focus: ['People', 'Finance', 'Technology', 'Customers', 'Operations', 'Supply'],
    icon: HiArrowTrendingUp,
    accent: 'from-[#0F172A] to-[#173A9B]',
  },
];

const diagnosticStatuses = [
  { label: 'Strategy', status: 'Review' },
  { label: 'Finance', status: 'Defined' },
  { label: 'Market', status: 'Needs Attention' },
  { label: 'Operations', status: 'Priority' },
  { label: 'People', status: 'Review' },
  { label: 'Technology', status: 'Defined' },
  { label: 'Customer Experience', status: 'Priority' },
];

const canvasSections = [
  { title: 'Customer Segments', text: 'Who is being served and which groups matter most?' },
  { title: 'Value Proposition', text: 'What problem is being solved or value being delivered?' },
  { title: 'Channels', text: 'How do customers discover, buy, and interact?' },
  { title: 'Customer Relationships', text: 'How are customers supported before and after purchase?' },
  { title: 'Revenue Streams', text: 'Where does the business earn from and what shapes that value?' },
  { title: 'Key Resources', text: 'What tools, people, spaces, and assets support the model?' },
  { title: 'Key Activities', text: 'Which core work drives value and delivery?' },
  { title: 'Key Partners', text: 'Who supports operations, supply, or network strength?' },
  { title: 'Cost Structure', text: 'What are the essential costs that define the operating model?' },
];

const growthStages = [
  { title: 'Understand', description: 'Review current business situation and operational context.' },
  { title: 'Prioritize', description: 'Identify core challenges, opportunities, and most relevant decisions.' },
  { title: 'Plan', description: 'Define practical actions, owners, and timeframes.' },
  { title: 'Implement', description: 'Carry agreed changes into daily activity and workflows.' },
  { title: 'Measure', description: 'Review available information, progress, and gaps.' },
  { title: 'Improve', description: 'Adjust based on evidence and what has been learned.' },
];

const actionPlan = [
  { objective: 'Improve customer response time', action: 'Review inquiry flow and communication handoff', owner: 'Operations lead', priority: 'High', timeline: '2 weeks', status: 'In Progress' },
  { objective: 'Strengthen sales visibility', action: 'Create a basic sales funnel review and target tracking', owner: 'Sales team', priority: 'High', timeline: '3 weeks', status: 'Planned' },
  { objective: 'Clarify operational roles', action: 'Map responsibilities and decision points', owner: 'Management', priority: 'Medium', timeline: '1 month', status: 'Review' },
  { objective: 'Prepare for growth decisions', action: 'Review staffing, technology, and service capacity', owner: 'Business owner', priority: 'Medium', timeline: '1 month', status: 'Not Started' },
];

const opportunityAreas = [
  { label: 'New Customers', type: 'Explore' },
  { label: 'New Products', type: 'Validate' },
  { label: 'New Services', type: 'Prioritize' },
  { label: 'New Markets', type: 'Explore' },
  { label: 'Digital Channels', type: 'Validate' },
  { label: 'Partnerships', type: 'Prioritize' },
  { label: 'Operational Improvements', type: 'Explore' },
  { label: 'Technology', type: 'Validate' },
];

const riskMatrix = [
  { label: 'Financial', impact: 'Medium', likelihood: 'Medium' },
  { label: 'Operational', impact: 'High', likelihood: 'Medium' },
  { label: 'Market', impact: 'Medium', likelihood: 'High' },
  { label: 'Technology', impact: 'Medium', likelihood: 'Medium' },
  { label: 'Customer', impact: 'High', likelihood: 'Medium' },
  { label: 'Supply', impact: 'Medium', likelihood: 'Low' },
  { label: 'People', impact: 'High', likelihood: 'Medium' },
  { label: 'Regulatory', impact: 'Medium', likelihood: 'Low' },
];

const faqData = [
  {
    q: 'What does business consultancy involve?',
    a: 'It can involve structured review, analysis, planning, recommendations, and implementation support depending on the engagement and the business challenge being addressed.',
  },
  {
    q: 'Can you help a new business?',
    a: 'Yes. Support can include business model structuring, market research, financial planning, business planning, and digital strategy depending on the needs of the business.',
  },
  {
    q: 'Can you help an existing business?',
    a: 'Yes. Consultancy can focus on strategy, operations, market analysis, financial planning, growth planning, or digital transformation where relevant.',
  },
  {
    q: 'Do you provide financial advice?',
    a: 'ILPHOTEX can support business financial planning and analysis, while regulated financial, investment, tax, audit, or legal matters may require appropriately qualified professionals.',
  },
  {
    q: 'Can you help schools?',
    a: 'Yes. ILPHOTEX can provide business and management-oriented support for schools depending on curriculum, operations, management, and digital needs.',
  },
  {
    q: 'Can consultancy lead to software development?',
    a: 'Where a business process would benefit from technology, consultancy findings can help define possible software, automation, or digital solutions.',
  },
  {
    q: 'Can I request support for only one problem?',
    a: 'Yes. Customers can request focused support around a specific challenge, a department, or a single business problem.',
  },
  {
    q: 'How do I start?',
    a: 'Customers can contact ILPHOTEX to describe their business, challenge, and desired outcome so the discussion can be structured around the right support.',
  },
];

const scenarioCards = [
  {
    title: 'Scenario 01 — Growing Small Business',
    challenge: 'Processes becoming harder to manage.',
    direction: 'Process Review → Workflow Improvement → Digital Tools → Staff Training',
  },
  {
    title: 'Scenario 02 — New Business',
    challenge: 'Structuring a new business idea.',
    direction: 'Business Model → Market Research → Financial Planning → Brand → Digital Presence',
  },
  {
    title: 'Scenario 03 — School',
    challenge: 'Managing growing school operations.',
    direction: 'Operations → Procurement → Communication → Technology → Reporting',
  },
];

const visualGallery = [
  { title: 'Strategy map', tag: 'Sample Dashboard', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80' },
  { title: 'Business model canvas', tag: 'Illustrative Framework', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80' },
  { title: 'Financial planning dashboard', tag: 'Demo Data', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80' },
  { title: 'Market research dashboard', tag: 'Sample Analysis', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80' },
  { title: 'Process mapping', tag: 'Example Workflow', image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80' },
  { title: 'Growth roadmap', tag: 'Concept', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80' },
];

const supportChecklist = [
  'Business description',
  'Current challenges',
  'Business objectives',
  'Products/services',
  'Target customers',
  'Existing financial information',
  'Current processes',
  'Existing technology',
  'Competitor information',
  'Growth plans',
  'Important constraints',
  'Questions you want answered',
];

const planningOptions = {
  Startup: 'Business model structure, customer definition, and early planning support.',
  'Small Business': 'Operational review, growth planning, and practical process improvement.',
  'Established Business': 'Strategy review, financial planning support, and improvement roadmap.',
  School: 'Operational planning, budgeting, management reporting, and digital support.',
  NGO: 'Program planning, resource review, and process structure support.',
  Institution: 'Management support, systems planning, and operational coordination.',
  Shop: 'Sales review, customer flow, and process simplification support.',
  'Professional Service': 'Service review, customer experience, and strategic positioning.',
  Other: 'Focused problem-solving based on the current business need.',
};

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className={light ? 'mb-3 text-[11px] font-black uppercase tracking-[0.24em] text-blue-100' : 'mb-3 text-[11px] font-black uppercase tracking-[0.24em] text-[#0879C9]'}>
        {eyebrow}
      </p>
      <h2 className={light ? 'text-3xl font-black text-white md:text-4xl' : 'text-3xl font-black text-[#12004A] md:text-4xl'}>
        {title}
      </h2>
      {description ? <p className={light ? 'mt-4 text-base leading-7 text-blue-100/80' : 'mt-4 text-base leading-7 text-slate-600'}>{description}</p> : null}
    </div>
  );
}

export default function Consultancy() {
  const [selectedChallenge, setSelectedChallenge] = useState('Operational Challenges');
  const [selectedFramework, setSelectedFramework] = useState('Business Model');
  const [selectedCanvas, setSelectedCanvas] = useState('Customer Segments');
  const [selectedScenario, setSelectedScenario] = useState('Base Scenario');
  const [selectedPath, setSelectedPath] = useState('Business Model');
  const [selectedBusinessType, setSelectedBusinessType] = useState('Small Business');
  const [selectedNeed, setSelectedNeed] = useState('Operations');
  const [checklist, setChecklist] = useState({
    description: true,
    challenges: true,
    objectives: true,
    products: false,
    customers: false,
    financial: true,
    processes: true,
    tech: false,
    competitors: false,
    growth: false,
    constraints: true,
    questions: false,
  });

  useEffect(() => {
    document.title = 'ILPHOTEX Business Advisory Studio | Business Consultancy Rwanda';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Explore ILPHOTEX Business Advisory Studio for business consultancy, strategy consulting, financial planning support, market research, operational reviews, and business growth planning in Rwanda.'
      );
    }
  }, []);

  const activeChallenge = challengeMap[selectedChallenge];
  const activeFramework = businessFramework.find((item) => item.key === selectedFramework) || businessFramework[0];
  const activeCanvas = canvasSections.find((item) => item.title === selectedCanvas) || canvasSections[0];

  const toggleChecklist = (key) => {
    setChecklist((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <div className="bg-[#F5F7FB] text-slate-800">
      <style>{`
        .soft-panel { box-shadow: 0 30px 80px rgba(23, 58, 155, 0.10); }
        .brand-card { background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(245,247,251,0.96)); }
        .soft-grid { background-image: linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px); background-size: 18px 18px; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }
      `}</style>

      <section className="relative overflow-hidden bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(8,121,201,0.18),transparent_26%),radial-gradient(circle_at_left,_rgba(73,23,236,0.18),transparent_32%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-blue-100">
              <HiChartBar className="text-[#7dd3fc]" size={15} />
              ILPHOTEX Business Advisory Studio
            </div>
            <h1 className="max-w-xl text-4xl font-black tracking-tight text-white md:text-5xl xl:text-6xl">
              Turn Business Challenges Into Clearer Decisions.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Practical business consultancy designed to help you understand challenges, evaluate opportunities, improve operations, and build structured plans for sustainable growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl bg-[#0879C9] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#0879C9]/25 transition hover:-translate-y-0.5 hover:bg-[#0a8fe5]">
                Discuss Your Business <HiArrowLongRight size={18} />
              </Link>
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
                Request a Quote
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Strategy</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Operations</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Finance</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Growth</span>
            </div>
          </div>

          <div className="soft-panel relative rounded-[30px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
            <div className="soft-grid rounded-[24px] border border-slate-200/70 bg-[#F5F7FB] p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Business Advisory Workspace</p>
                  <h3 className="mt-1 text-xl font-black text-[#12004A]">Demo Dashboard</h3>
                </div>
                <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['Business Overview', 'Strong demand, moderate growth pressure', HiBuildingOffice2],
                  ['Key Challenges', 'Operations and cash-flow visibility', HiExclamationTriangle],
                  ['Opportunities', 'Service expansion and digital support', HiSparkles],
                  ['Financial Planning', 'Budget review and scenario checks', HiCurrencyDollar],
                  ['Market Insights', 'Customer demand and competition review', HiGlobeAlt],
                  ['Operations', 'Workflow and process review', HiCog6Tooth],
                  ['Growth Plan', 'Capacity and resource readiness', HiArrowTrendingUp],
                  ['Action Items', 'Owner, timing, and next steps', HiClipboardDocumentList],
                ].map(([label, text, Icon]) => (
                  <div key={label} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</p>
                      <Icon size={16} className="text-[#173A9B]" />
                    </div>
                    <p className="text-sm leading-5 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Business diagnosis"
            title="Understand the Business Before Changing the Business."
            description="A clear consulting approach begins with a practical review of the business model, market, customers, operations, technology, and growth context."
          />

          <div className="mt-10">
            <div className="flex flex-wrap justify-center gap-3">
              {businessFramework.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedFramework(item.key)}
                  className={
                    selectedFramework === item.key
                      ? 'rounded-full bg-[#173A9B] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white'
                      : 'rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-slate-600 hover:border-[#0879C9] hover:bg-[#edf6ff]'
                  }
                >
                  {item.key}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {businessFramework.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedFramework(item.key)}
                  className={
                    selectedFramework === item.key
                      ? 'rounded-[26px] border border-[#173A9B] bg-gradient-to-br from-[#edf6ff] to-white p-5 text-left shadow-[0_18px_45px_rgba(23,58,155,0.08)]'
                      : 'rounded-[26px] border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg'
                  }
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#173A9B] text-white">
                    {item.key === 'Business Model' ? <HiBriefcase size={18} /> : item.key === 'Market' ? <HiGlobeAlt size={18} /> : item.key === 'Customers' ? <HiUsers size={18} /> : item.key === 'Finance' ? <HiCurrencyDollar size={18} /> : item.key === 'Operations' ? <HiCog6Tooth size={18} /> : item.key === 'People' ? <HiUsers size={18} /> : item.key === 'Technology' ? <HiLightBulb size={18} /> : <HiArrowTrendingUp size={18} />}
                  </div>
                  <h3 className="text-xl font-black text-[#12004A]">{item.key}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.question}</p>
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-[30px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] to-white p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Selected framework</p>
              <h3 className="mt-2 text-2xl font-black text-[#12004A]">{activeFramework.key}</h3>
              <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{activeFramework.question}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Business Model', 'Market', 'Customers', 'Finance', 'Operations', 'People', 'Technology', 'Growth'].map((item) => (
                  <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Interactive challenge selector"
            title="What Business Challenge Are You Facing?"
            description="A practical consultancy discussion often begins with the most immediate challenge, then expands into the broader business context."
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
            <div className="grid gap-3">
              {Object.keys(challengeMap).map((challenge) => (
                <button
                  key={challenge}
                  type="button"
                  onClick={() => setSelectedChallenge(challenge)}
                  className={
                    selectedChallenge === challenge
                      ? 'rounded-2xl border border-[#173A9B] bg-[#173A9B] p-4 text-left text-white shadow-lg shadow-[#173A9B]/15'
                      : 'rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 text-left text-[#12004A] hover:border-[#0879C9] hover:bg-white'
                  }
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-sm font-black">{challenge}</span>
                    <HiArrowLongRight size={16} />
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] via-white to-[#edf6ff] p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">{activeChallenge.title}</p>
              <h3 className="mt-3 text-2xl font-black text-[#12004A]">{selectedChallenge}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">{activeChallenge.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {activeChallenge.steps.map((step) => (
                  <span key={step} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 ring-1 ring-slate-200">{step}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Specialized service explorer"
            title="Consultancy Service Explorer"
            description="These advisory areas help structure business analysis, opportunities, planning, and operational support without making unsupported claims about specific outcomes."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {serviceCards.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-white`}>
                    <Icon size={22} />
                  </div>
                  <span className="inline-flex rounded-full bg-[#F5F7FB] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{service.tag}</span>
                  <h3 className="mt-4 text-2xl font-black text-[#12004A]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                  <div className="mt-5 rounded-2xl bg-[#F5F7FB] p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Coverage</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.focus.map((item) => (
                        <span key={item} className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Business health review — demo"
            title="Business Health Review — Demo"
            description="A conceptual business diagnostic that shows how a consultation can review strategy, finance, market, operations, people, technology, and customer experience."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-7">
            {diagnosticStatuses.map((item) => (
              <div key={item.label} className="rounded-[24px] border border-slate-200 bg-[#F5F7FB] p-4">
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{item.label}</p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className={item.status === 'Priority' ? 'rounded-full bg-[#fef2f2] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#991b1b]' : item.status === 'Needs Attention' ? 'rounded-full bg-[#fff7ed] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#9a5800]' : item.status === 'Defined' ? 'rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#166534]' : 'rounded-full bg-[#edf6ff] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#173A9B]'}>
                    {item.status}
                  </span>
                  <HiCheckCircle size={18} className={item.status === 'Priority' ? 'text-[#DC2626]' : 'text-[#173A9B]'} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Business model canvas"
            title="Business Planning Framework"
            description="A business model canvas is a practical planning tool used to explore the main parts of a venture or operating model."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {canvasSections.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelectedCanvas(item.title)}
                className={
                  selectedCanvas === item.title
                    ? 'rounded-[26px] border border-[#173A9B] bg-[#173A9B] p-5 text-left text-white shadow-lg shadow-[#173A9B]/10'
                    : 'rounded-[26px] border border-slate-200 bg-white p-5 text-left shadow-sm hover:-translate-y-1 hover:shadow-lg'
                }
              >
                <p className="text-[10px] font-black uppercase tracking-[0.18em] opacity-80">Business Planning Framework</p>
                <h3 className="mt-3 text-xl font-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 opacity-80">{item.text}</p>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[30px] border border-slate-200 bg-[#F5F7FB] p-6">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Selected canvas section</p>
            <h3 className="mt-2 text-2xl font-black text-[#12004A]">{activeCanvas.title}</h3>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{activeCanvas.text}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Decision support"
            title="From Information to Decision."
            description="Consultancy support can help structure information, compare options, and turn decisions into practical action without replacing the customer’s responsibility for final business decisions."
            light
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-8">
            {['Question', 'Information', 'Analysis', 'Options', 'Trade-offs', 'Decision', 'Action', 'Review'].map((step) => (
              <div key={step} className="rounded-[24px] border border-white/10 bg-white/5 p-4 text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xs font-black text-white">{step.slice(0, 1)}</div>
                <p className="text-sm font-black text-white">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Market research workspace"
            title="Market Research Workspace — Demo"
            description="A conceptual market research interface showing how customer, competitor, and opportunity information can be organized in a decision-support context."
          />

          <div className="mt-10 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[30px] border border-slate-200 bg-[#F5F7FB] p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">Demo tabs</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Customers', 'Competitors', 'Market', 'Opportunities'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-slate-600"
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="mt-5 space-y-3">
                {[
                  ['Target Customer', 'Who is the intended customer?'],
                  ['Market Need', 'What problem or demand is being explored?'],
                  ['Competitors', 'What alternatives already exist?'],
                  ['Differentiation', 'What could make the offer distinct?'],
                  ['Market Opportunity', 'What information still needs validation?'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Demo Data</p>
                  <h3 className="mt-2 text-2xl font-black text-[#12004A]">Market Overview</h3>
                </div>
                <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  ['Customer Need', 'High interest'],
                  ['Competition', 'Moderate'],
                  ['Opportunity', 'Requires validation'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-[#F5F7FB] p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</p>
                    <p className="mt-2 text-sm font-bold text-[#12004A]">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-[#F5F7FB] p-4 ring-1 ring-slate-200">
                <div className="space-y-3">
                  {['Market demand signal', 'Customer behavior', 'Competitive alternatives', 'Service differentiation'].map((item, index) => (
                    <div key={item}>
                      <div className="mb-1 flex justify-between gap-4 text-[11px] font-black uppercase tracking-[0.16em] text-slate-500">
                        <span>{item}</span>
                        <span>{[65, 74, 51, 78][index]}%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full rounded-full bg-gradient-to-r from-[#173A9B] to-[#0879C9]" style={{ width: `${[65, 74, 51, 78][index]}%` }} />
                      </div>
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
            eyebrow="Financial planning workspace"
            title="Financial Planning Workspace — Sample"
            description="Illustrative example — not financial advice. Business financial planning support can focus on budgets, costs, cash flow, pricing, and scenario planning in a structured way."
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[30px] border border-slate-200 bg-[#F5F7FB] p-5">
              <div className="mb-4 flex flex-wrap gap-2">
                {['Base Scenario', 'Higher Cost Scenario', 'Lower Sales Scenario'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedScenario(tab)}
                    className={
                      selectedScenario === tab
                        ? 'rounded-full bg-[#173A9B] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-white'
                        : 'rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-slate-600'
                    }
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="space-y-3">
                {['Revenue Planning', 'Cost Structure', 'Cash Flow', 'Budget', 'Pricing', 'Scenario Planning'].map((item) => (
                  <div key={item} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{item}</p>
                    <p className="mt-2 text-sm font-semibold text-[#12004A]">Illustrative planning support area</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] to-white p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">{selectedScenario}</p>
              <h3 className="mt-2 text-2xl font-black text-[#12004A]">Illustrative Financial Planning Dashboard</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ['Revenue', 'RWF 1.8M'],
                  ['Costs', 'RWF 1.2M'],
                  ['Cash Flow', 'RWF 0.6M'],
                  ['Budget', 'Within plan'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</p>
                    <p className="mt-2 text-lg font-black text-[#12004A]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Business process mapping"
            title="Example Business Process"
            description="A consultancy review can map current processes and identify where delays, manual work, or digital improvements may exist."
          />

          <div className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-7">
            {['Customer Inquiry', 'Quotation', 'Order', 'Payment', 'Fulfillment', 'Delivery', 'Follow-up'].map((step, index) => (
              <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-4 text-center shadow-sm">
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#edf6ff] text-xs font-black text-[#173A9B]">{index + 1}</div>
                <p className="mt-3 text-sm font-black text-[#12004A]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Technology and business connection"
            title="Consulting Can Reveal Where Technology Fits."
            description="When there are process issues, planning gaps, or resource constraints, a business review may point to digital support, automation, and system design opportunities."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-6">
            {[
              ['Business Challenge', HiBriefcase],
              ['Process Review', HiCog6Tooth],
              ['Automation Opportunity', HiBolt],
              ['System Design', HiDocumentText],
              ['Implementation', HiCheckCircle],
              ['Monitoring', HiChartBar],
            ].map(([label, Icon]) => (
              <div key={label} className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#edf6ff] text-[#173A9B]">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-black text-[#12004A]">{label}</h3>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">Possible connection to ILPHOTEX services</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Software & System Development', 'Automation Systems', 'AI Assistant', 'Website Development', 'Mobile Applications', 'School Management Systems'].map((item) => (
                <span key={item} className="rounded-full bg-[#F5F7FB] px-3 py-1.5 text-xs font-bold text-slate-600 ring-1 ring-slate-200">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="School business consultancy"
            title="Business & Management Support for Schools."
            description="Schools can benefit from structured support around operations, planning, communication, procurement, technology, and management reporting."
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[30px] border border-slate-200 bg-[#F5F7FB] p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">Possible areas</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {['School business planning', 'Budget planning', 'Procurement processes', 'Operational workflows', 'Parent communication', 'School technology planning', 'Admissions planning', 'Resource planning', 'Management reporting', 'Digital transformation'].map((item) => (
                  <span key={item} className="rounded-2xl bg-white p-3 text-sm font-semibold text-[#12004A] ring-1 ring-slate-200">{item}</span>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample School Advisory Interface</p>
              <h3 className="mt-2 text-2xl font-black text-[#12004A]">School Management Advisory Dashboard</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {['Enrollment planning', 'Operations', 'Finance', 'Staff', 'Procurement', 'Communication', 'Technology', 'Reporting'].map((item) => (
                  <div key={item} className="rounded-2xl bg-[#F5F7FB] p-3 text-sm font-semibold text-[#12004A] ring-1 ring-slate-200">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Entrepreneur and startup support"
            title="For Entrepreneurs Building the Next Stage."
            description="Support for new ventures can focus on structure, business model, market fit, planning, and early operational design without making success promises."
          />

          <div className="mt-10 rounded-[30px] border border-slate-200 bg-[#F5F7FB] p-5 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-7">
              {['Idea', 'Validate', 'Plan', 'Launch', 'Operate', 'Improve', 'Grow'].map((step, index) => (
                <div key={step} className="rounded-[24px] bg-white p-4 text-center ring-1 ring-slate-200">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#173A9B] text-xs font-black text-white">{index + 1}</div>
                  <p className="mt-3 text-sm font-black text-[#12004A]">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Business growth roadmap"
            title="Business Growth Roadmap"
            description="Growth planning often moves through stages of understanding, prioritizing, planning, implementing, measuring, and improving."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {growthStages.map((stage, index) => (
              <div key={stage.title} className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#173A9B] text-sm font-black text-white">{index + 1}</div>
                <h3 className="text-xl font-black text-[#12004A]">{stage.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Consulting workspace"
            title="Consulting Workspace — Demo"
            description="Example interface showing a structured business planning workspace used to organize current status, priorities, and next actions."
          />

          <div className="mt-10 rounded-[30px] border border-slate-200 bg-[#F5F7FB] p-5 shadow-[0_20px_50px_rgba(18,0,74,0.06)]">
            <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
              {[
                ['Business Overview', 'Sample business profile'],
                ['Objectives', 'Example strategic objectives'],
                ['Issues', 'Sample challenge list'],
                ['Analysis', 'Example findings'],
                ['Actions', 'Action items'],
                ['Owner', 'Responsible role'],
                ['Timeline', 'Planning timeline'],
                ['Status', 'Not Started / In Progress / Review / Complete'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[22px] border border-slate-200 bg-white p-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Action plan builder"
            title="Turn Ideas Into an Action Plan."
            description="Action plans can help convert business questions into practical steps with owners, timelines, and review points."
          />

          <div className="mt-10 grid gap-4">
            {actionPlan.map((item) => (
              <div key={item.objective} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Objective</p>
                    <h3 className="mt-2 text-xl font-black text-[#12004A]">{item.objective}</h3>
                  </div>
                  <span className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{item.status}</span>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
                  <div className="rounded-2xl bg-[#F5F7FB] p-3"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Action</p><p className="mt-2 text-sm text-slate-600">{item.action}</p></div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-3"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Owner</p><p className="mt-2 text-sm text-slate-600">{item.owner}</p></div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-3"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Priority</p><p className="mt-2 text-sm text-slate-600">{item.priority}</p></div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-3"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Timeline</p><p className="mt-2 text-sm text-slate-600">{item.timeline}</p></div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-3"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Status</p><p className="mt-2 text-sm text-slate-600">{item.status}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Opportunity mapping"
            title="Explore Business Opportunities"
            description="A consultancy lens helps identify areas where the business may be able to improve value, reach, process, or delivery without promising specific gains."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {opportunityAreas.map((area) => (
              <div key={area.label} className="rounded-[26px] border border-slate-200 bg-[#F5F7FB] p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{area.type}</p>
                  <HiArrowTrendingUp size={18} className="text-[#173A9B]" />
                </div>
                <h3 className="text-xl font-black text-[#12004A]">{area.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Risk and decision review"
            title="Look at the Risks Before the Next Move."
            description="A careful business review includes risk awareness, priority discussion, and sensible planning before actions are agreed or implemented."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {riskMatrix.map((risk) => (
              <div key={risk.label} className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{risk.label}</p>
                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl bg-[#F5F7FB] p-3"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">Impact</p><p className="mt-2 font-black text-[#12004A]">{risk.impact}</p></div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-3"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">Likelihood</p><p className="mt-2 font-black text-[#12004A]">{risk.likelihood}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Consulting process"
            title="A Simple Advisory Journey"
            description="Consultancy can help structure discovery, diagnosis, analysis, recommendations, planning, and continuous review."
            light
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            {[
              ['Discover', 'Understand the business and challenge.'],
              ['Diagnose', 'Review available information and context.'],
              ['Analyze', 'Explore causes, options, and opportunities.'],
              ['Recommend', 'Develop practical options and priorities.'],
              ['Plan', 'Translate decisions into actions.'],
              ['Review', 'Evaluate progress and adjust as needed.'],
            ].map(([title, text], index) => (
              <div key={title} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xs font-black text-white">{index + 1}</div>
                <h3 className="text-lg font-black text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Consultancy requirements checklist"
            title="Prepare for a Business Consultation"
            description="A few details can help shape a useful discussion and focus the next steps around the real business challenge."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {supportChecklist.map((item, index) => (
              <label key={item} className="flex cursor-pointer items-start gap-3 rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-4">
                <input type="checkbox" checked={Object.values(checklist)[index]} onChange={() => toggleChecklist(Object.keys(checklist)[index])} className="mt-1 h-4 w-4 rounded border-slate-300 text-[#173A9B] focus:ring-[#173A9B]" />
                <span className="text-sm font-medium text-[#12004A]">{item}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Support planner"
            title="What Type of Support Do You Need?"
            description="Different businesses can need different combinations of strategy, finance, market research, operations, or digital transformation support."
          />

          <div className="mt-10 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[30px] border border-slate-200 bg-[#F5F7FB] p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Business Type</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {Object.keys(planningOptions).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedBusinessType(type)}
                    className={
                      selectedBusinessType === type
                        ? 'rounded-2xl bg-[#173A9B] px-3 py-2 text-left text-sm font-black text-white'
                        : 'rounded-2xl border border-slate-200 bg-white px-3 py-2 text-left text-sm font-semibold text-[#12004A]'
                    }
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] via-white to-[#edf6ff] p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Illustrative Advisory Direction</p>
              <h3 className="mt-2 text-2xl font-black text-[#12004A]">{selectedBusinessType}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">{planningOptions[selectedBusinessType]}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Strategy', 'Finance Planning', 'Market Research', 'Operations', 'Growth', 'Digital Transformation', 'Business Planning'].map((item) => (
                  <span key={item} className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600 ring-1 ring-slate-200">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Neutral service comparison"
            title="Consulting Service Comparison"
            description="Business support can be tailored to different needs without ranking the services against each other."
          />

          <div className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="bg-[#F5F7FB] text-[#173A9B]">
                  <tr>
                    <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Service</th>
                    <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Main Focus</th>
                    <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Typical Areas</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Strategy Consulting', 'Direction & priorities', 'Business model, goals, planning'],
                    ['Financial Planning Support', 'Business financial organization', 'Budget, costs, cash flow'],
                    ['Market Analysis', 'Market understanding', 'Customers, competitors, opportunities'],
                    ['Operational Review', 'Process improvement', 'Workflow, efficiency, systems'],
                    ['Growth Planning', 'Expansion readiness', 'People, finance, operations, technology'],
                  ].map(([service, focus, areas]) => (
                    <tr key={service} className="border-t border-slate-200">
                      <td className="px-5 py-4 text-sm font-black text-[#12004A]">{service}</td>
                      <td className="px-5 py-4 text-sm text-slate-600">{focus}</td>
                      <td className="px-5 py-4 text-sm text-slate-600">{areas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Consultancy + ILPHOTEX ecosystem"
            title="Advice Can Connect to Implementation."
            description="Consultancy can connect with service areas such as branding, marketing, websites, software, automation, AI, education, and training where there is a business need."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            {['Strategy', 'Branding', 'Marketing', 'Website', 'Software', 'Automation', 'AI', 'Training', 'Operational Support'].map((item) => (
              <div key={item} className="rounded-[24px] border border-slate-200 bg-white p-4 text-center text-sm font-black text-[#12004A] shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Visual case scenarios"
            title="Illustrative Business Scenarios"
            description="The following examples are purposely labelled as illustrative scenarios and not real ILPHOTEX client stories."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {scenarioCards.map((item) => (
              <div key={item.title} className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">Illustrative Scenario</p>
                <h3 className="mt-3 text-xl font-black text-[#12004A]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600"><span className="font-bold">Challenge:</span> {item.challenge}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600"><span className="font-bold">Illustrative direction:</span> {item.direction}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Business planning visuals"
            title="Business Planning Visuals"
            description="A visual process helps communicate how business analysis, planning, and strategic review can look across different advisory areas."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visualGallery.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
                <img src={item.image} alt={item.title} className="h-64 w-full object-cover" />
                <div className="flex items-center justify-between gap-3 p-4">
                  <span className="text-lg font-black text-[#12004A]">{item.title}</span>
                  <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{item.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why ILPHOTEX"
            title="Technology + Business Perspective"
            description="Business advice can connect naturally with technology, digital systems, automation, and training in ways that support practical improvement."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Practical Planning', 'The emphasis stays on meaningful analysis, priorities, and actionable next steps.'],
              ['Flexible Scope', 'Support can be focused on a single challenge or a broader business review.'],
              ['Connected Services', 'Consultancy can connect to branding, marketing, websites, software, and operational support.'],
              ['Clearer Decisions', 'The goal is to create stronger understanding, direction, and planning confidence.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf6ff] text-[#173A9B]">
                  {title === 'Practical Planning' ? <HiLightBulb size={20} /> : title === 'Flexible Scope' ? <HiArrowTrendingUp size={20} /> : title === 'Connected Services' ? <HiGlobeAlt size={20} /> : <HiCheckCircle size={20} />}
                </div>
                <h3 className="text-lg font-black text-[#12004A]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#12004A] via-[#173A9B] to-[#0879C9] p-8 text-white shadow-[0_30px_80px_rgba(23,58,155,0.25)] sm:p-10">
          <SectionHeading
            eyebrow="Request business consultancy"
            title="Have a Business Challenge You Need to Work Through?"
            description="Tell us what you are trying to solve, improve, or build. We can help structure the discussion around your business needs."
            light
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#173A9B] transition hover:-translate-y-0.5 hover:bg-[#edf6ff]">
              Request a Consultation <HiArrowLongRight size={18} />
            </Link>
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(18,0,74,0.06)] sm:p-8">
          <SectionHeading
            eyebrow="Consultancy request form"
            title="Tell Us About Your Business Challenge"
            description="This form helps organize the business issue, context, and support requested before a consultation begins."
          />

          <form className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              ['Name', 'text'],
              ['Business/Organization', 'text'],
              ['Email', 'email'],
              ['Phone', 'tel'],
              ['Business Type', 'text'],
              ['Main Challenge', 'text'],
              ['Business Objective', 'text'],
              ['Current Situation', 'text'],
            ].map(([label, type]) => (
              <label key={label} className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</span>
                <input type={type} className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
              </label>
            ))}

            <label className="block md:col-span-2">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Support Needed</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Preferred Consultation Format</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Timeline</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Additional Information</span>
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
            title="Questions About Business Consulting Support"
            description="Useful answers for organizations exploring business advice, planning support, and strategic decision support."
          />

          <div className="mt-10 space-y-3">
            {faqData.map(({ q, a }) => (
              <details key={q} className="group rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm open:bg-[#F5F7FB]">
                <summary className="cursor-pointer list-none text-left text-lg font-black text-[#12004A]">{q}</summary>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0B0F1A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0ea5e9] p-7 text-white sm:p-10">
          <SectionHeading
            eyebrow="Final message"
            title="Good business decisions begin with a clear understanding of the situation, the available options, and the actions required to move forward."
            light
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#173A9B] transition hover:-translate-y-0.5 hover:bg-[#edf6ff]">
              Request a Quote <HiArrowLongRight size={18} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
              Talk to ILPHOTEX
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
