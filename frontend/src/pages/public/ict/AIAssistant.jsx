import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowLongRight,
  HiArrowPath,
  HiBolt,
  HiChartBar,
  HiCheckCircle,
  HiChevronDown,
  HiCodeBracketSquare,
  HiCpuChip,
  HiDocumentText,
  HiGlobeAlt,
  HiLightBulb,
  HiMagnifyingGlass,
  HiMiniChartBar,
  HiShieldCheck,
  HiSparkles,
  HiUserGroup,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';

const valueCards = [
  ['Intelligent', 'AI-powered functionality designed around real use cases.'],
  ['Automated', 'Reduce repetitive manual tasks through intelligent workflows.'],
  ['Connected', 'Integrate AI with websites, applications, databases and business systems.'],
  ['Actionable', 'Turn information into useful responses, insights and next steps.'],
];

const capabilities = [
  {
    title: 'AI Chatbot Development',
    description: 'Conversational AI interfaces for websites, applications and internal systems that can guide users and answer common questions.',
    icon: HiChatBubble,
    accent: 'from-[#4917EC] to-[#173A9B]',
    useCases: ['Customer questions', 'School FAQ', 'Support guidance', 'Lead collection'],
  },
  {
    title: 'Machine Learning Solutions',
    description: 'Data-driven solutions that can support classification, pattern detection, recommendations and analysis where relevant data exists.',
    icon: HiCpuChip,
    accent: 'from-[#173A9B] to-[#0879C9]',
    useCases: ['Classification', 'Pattern detection', 'Forecasting support', 'Recommendation systems'],
  },
  {
    title: 'Natural Language Processing',
    description: 'Systems designed to work with human language, including text analysis, search, summarization and information extraction.',
    icon: HiDocumentText,
    accent: 'from-[#0879C9] to-[#4EA8FF]',
    useCases: ['Search', 'Summary', 'Document analysis', 'Classification'],
  },
  {
    title: 'Predictive Analytics',
    description: 'Use historical data and trend analysis to support planning, forecasting and decision-making with clear human review.',
    icon: HiChartBar,
    accent: 'from-[#0F5DB5] to-[#173A9B]',
    useCases: ['Trend analysis', 'Forecasting', 'Demand patterns', 'Risk indicators'],
  },
  {
    title: 'Process Automation with AI',
    description: 'AI-assisted workflows that can route tasks, extract information, summarize updates and reduce repetitive work.',
    icon: HiBolt,
    accent: 'from-[#173A9B] to-[#4917EC]',
    useCases: ['Inquiry triage', 'Task routing', 'Report generation', 'Workflow support'],
  },
  {
    title: 'Knowledge Assistant Systems',
    description: 'AI interfaces designed to help users access approved information from websites, policies and business knowledge sources.',
    icon: HiGlobeAlt,
    accent: 'from-[#0d7ad9] to-[#173A9B]',
    useCases: ['Internal knowledge', 'School information', 'Service guidance', 'Document search'],
  },
];

const useCases = [
  ['AI Customer Assistant', 'Answers common questions and guides users through service options.'],
  ['School AI Assistant', 'Helps staff, students and parents access approved school information.'],
  ['Business Knowledge Assistant', 'Helps employees search internal documents and business knowledge.'],
  ['AI Document Assistant', 'Extracts and summarizes content from documents and records.'],
  ['AI Reporting Assistant', 'Turns structured data into clearer explanations and summaries.'],
  ['AI Workflow Assistant', 'Supports repetitive operational tasks and service workflows.'],
  ['AI Recommendation Systems', 'Helps users discover relevant information, products or services.'],
  ['AI Analytics Assistant', 'Lets users ask natural-language questions about data patterns.'],
];

const schoolFlow = ['Students', 'Parents', 'Teachers', 'School Owner', 'Administration'];
const schoolNeural = ['School System', 'Student Data', 'Finance', 'Attendance', 'Academics', 'Communication', 'Reports'];
const businessFlow = ['Customer', 'Website / App', 'AI Assistant', 'CRM / Database', 'Workflow', 'Report / Action'];
const integrationArc = ['Website', 'Mobile App', 'Admin Dashboard', 'Custom Software', 'School System', 'Business System'];
const automationSteps = [
  ['Trigger', 'New customer inquiry'],
  ['AI', 'Understand the inquiry'],
  ['AI', 'Classify request'],
  ['System', 'Create task'],
  ['System', 'Notify responsible staff'],
  ['AI', 'Generate response suggestion'],
  ['Human', 'Review and approve'],
];

const analyticsTabs = {
  Overview: ['Customer Requests', 'Trend', 'Detected Pattern', 'Forecast', 'Priority Alert', 'Recommended Action'],
  Trends: ['Service demand', 'Response time', 'Question volume', 'Behavior patterns'],
  Predictions: ['Likely peak periods', 'Potential bottlenecks', 'Demand forecast', 'Priority alerts'],
  Insights: ['Top repeated questions', 'Frequenty discussed topics', 'Workflow hotspots', 'Opportunity areas'],
  Alerts: ['Urgent request', 'Unusual pattern', 'Follow-up needed', 'Needs review'],
  Reports: ['Summary report', 'Insights memo', 'Operational update', 'Staff briefing'],
};

const faqItems = [
  ['What is an AI solution?', 'An AI solution is a system designed to help people work with information, respond to questions, automate repetitive tasks or analyze patterns using defined logic and data.'],
  ['Can ILPHOTEX build a custom AI assistant?', 'Yes. Solutions can be designed around your project needs, available data, information sources and user workflows.'],
  ['Can AI connect to an existing system?', 'Yes, depending on the system architecture, APIs and access available. AI can often be designed as a layer around current systems rather than a full replacement.'],
  ['Can AI work with school systems?', 'AI can support school workflows such as information access, FAQs, administrative assistance and reporting, while keeping sensitive information protected and reviewed by appropriate people.'],
  ['Does AI replace employees?', 'AI can assist with repetitive or data-heavy work, but human review and control remain important, especially for important decisions.'],
  ['Do I need a lot of data to use AI?', 'It depends on the use case. Some assistants work from approved knowledge sources, while machine-learning systems typically need relevant datasets and clear objectives.'],
  ['Can AI predict future results?', 'Predictive systems can analyze patterns from historical data and estimate likely outcomes, but predictions are not guarantees.'],
  ['How much does an AI solution cost?', 'Cost depends on scope, data, integrations, interfaces, infrastructure, testing and maintenance requirements.'],
  ['Can ILPHOTEX maintain an AI system?', 'Ongoing support and maintenance can be discussed as part of the project scope.'],
];

const solutionCategories = {
  Schools: ['School assistants', 'Information systems', 'Analytics', 'Workflow support'],
  Businesses: ['Customer support', 'Automation', 'Analytics', 'Knowledge assistants'],
  Organizations: ['Document workflows', 'Information access', 'Reporting', 'Operational support'],
  Startups: ['AI-powered product features', 'Smart onboarding', 'Assistive tools', 'Recommendations'],
  'Service Providers': ['Customer information', 'Service guidance', 'Automation', 'Operational assistance'],
};

const demoQuestions = [
  'What services does ILPHOTEX provide?',
  'How can AI help a school?',
  'What information can an AI assistant analyze?',
  'How does AI automation work?',
];

const responseMap = {
  'What services does ILPHOTEX provide?': 'ILPHOTEX can support digital services such as websites, systems, AI solutions, branding, ICT support and digital operations depending on the project scope.',
  'How can AI help a school?': 'AI can support school information queries, communication, internal knowledge access and workflow assistance while keeping school data protected and appropriately reviewed.',
  'What information can an AI assistant analyze?': 'An AI assistant may analyze approved documents, FAQs, website content, structured data and internal knowledge depending on the configured system and access permissions.',
  'How does AI automation work?': 'AI automation usually combines a trigger, classification, data extraction or logic, system actions, notifications and human review when needed.',
};

const workflowDemoSteps = [
  'Trigger: New customer inquiry',
  'AI: Understand the inquiry',
  'AI: Classify request',
  'System: Create task',
  'System: Notify responsible staff',
  'AI: Generate response suggestion',
  'Human: Review and approve',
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

function HiChatBubble(props) {
  return <HiLightBulb {...props} />;
}

function usePageMeta() {
  useEffect(() => {
    document.title = 'AI Solutions & Intelligent Automation | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Explore ILPHOTEX AI solutions including AI assistants, machine learning, natural language processing, predictive analytics and intelligent workflow automation for businesses, schools and organizations.'
      );
    }
  }, []);
}

export default function AIAssistant() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedCategory, setSelectedCategory] = useState('Schools');
  const [selectedFlowStep, setSelectedFlowStep] = useState(0);
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [chatInput, setChatInput] = useState('');
  const [demoMessage, setDemoMessage] = useState('What services does ILPHOTEX provide?');
  const [demoResponse, setDemoResponse] = useState(responseMap['What services does ILPHOTEX provide?']);
  const [selectedNeed, setSelectedNeed] = useState('Answer customer questions');

  usePageMeta();

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.02fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              AI Solutions
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              AI Solutions That Turn Data and Tasks Into Intelligent Action
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Build intelligent assistants, automation tools, analytics systems and AI-powered experiences designed around the way your organization works.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#capabilities" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Explore AI Solutions <HiArrowLongRight size={19} />
              </a>
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Request an AI Consultation <HiArrowLongRight size={19} />
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-[0.12em] text-blue-100">
              {['Businesses', 'Schools', 'Organizations', 'Startups', 'Institutions'].map((item) => (
                <span key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-2">{item}</span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[30px] border border-white/15 bg-[linear-gradient(135deg,#0f1630,#122d73)] p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)]">
              <div className="rounded-[24px] border border-white/10 bg-[#f5f7fb] p-4 text-[#173A9B] shadow-inner">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">AI Assistant</div>
                    <div className="mt-2 text-lg font-black text-[#173A9B]">Knowledge + Action</div>
                  </div>
                  <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#173A9B]">Demo</div>
                </div>

                <div className="mt-5 rounded-[18px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0879C9]">User Request</div>
                  <div className="mt-2 text-sm font-bold text-[#173A9B]">"How can I request a school quotation?"</div>
                </div>

                <div className="mt-4 rounded-[18px] bg-[#edf6ff] p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0879C9]">AI Response</div>
                    <div className="rounded-full bg-[#dfeeff] px-2 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#173A9B]">Online</div>
                  </div>
                  <div className="mt-3 text-sm leading-6 text-[#173A9B]">Follow the quotation flow, review requirements and contact ILPHOTEX for a tailored discussion.</div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ['Knowledge Search', 'Approved source'],
                    ['Data Analysis', 'Pattern review'],
                    ['Task Automation', 'Workflow support'],
                    ['Reports', 'Summary ready'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-[16px] bg-white p-3 shadow-sm">
                      <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                      <div className="mt-1 text-xs font-black text-[#173A9B]">{value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {['New Request', 'Document Analyzed', 'Task Completed', 'Insight Generated', 'Report Ready', 'Workflow Updated'].map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-white px-2 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#173A9B]">
                      {item}
                    </span>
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
          eyebrow="From Data and Repetitive Tasks to Intelligent Systems"
          title="AI That Fits Into Real Workflows"
          description="AI works best when it is connected to the real tasks, information and workflows an organization already uses. Instead of acting as a disconnected chatbot, it can support how people work every day."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Before</div>
              <div className="mt-5 space-y-3">
                {['Manual Questions', 'Manual Searching', 'Manual Data Processing', 'Manual Reports', 'Manual Follow-up'].map((item) => (
                  <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">With AI</div>
              <div className="mt-5 space-y-3">
                {['User Request', 'AI Assistant', 'Knowledge / Data', 'Analysis', 'Recommended Action', 'Human Review / Workflow Action'].map((item) => (
                  <div key={item} className="rounded-[18px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Main AI Capabilities"
          title="AI Services Designed Around Business and Organizational Needs"
          description="These examples show the kinds of AI-powered systems that can be developed to support information access, automation and decision support."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {capabilities.map(({ title, description, icon: Icon, accent, useCases }) => (
            <article key={title} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div className={`bg-gradient-to-br ${accent} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                    <Icon size={22} />
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/80">AI</span>
                </div>
                <div className="mt-5 rounded-[22px] bg-white/10 p-4 text-white backdrop-blur-sm">
                  <div className="flex flex-wrap gap-2">
                    {useCases.slice(0, 3).map((item) => (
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
          eyebrow="What Can AI Do For Your Organization?"
          title="Examples of Possible AI Solutions"
          description="These are example categories of possible AI solutions. The final scope depends on your requirements, available data and workflow needs."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {useCases.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Solution</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="AI for Smarter School Operations"
          title="AI for Schools"
          description="School-focused AI systems can support teachers, administrators, parents and students with approved information, communication and operational assistance."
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
              AI Assistant
            </div>
            <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
            <div className="grid gap-3 sm:grid-cols-3">
              {schoolNeural.map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Parent information assistant', 'Helps answer common questions using approved school information.'],
                ['School FAQ assistant', 'Supports common student and parent inquiries.'],
                ['Administrative reporting assistance', 'Can assist with summarizing information from school records and reports.'],
                ['Staff knowledge assistant', 'Helps staff locate approved policies, procedures and common information.'],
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
          eyebrow="AI That Fits Into Your Business Workflow"
          title="AI for Businesses"
          description="AI can work alongside an organization’s websites, apps, databases and internal processes to support customer experience and operational efficiency."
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
                ['Customer support', 'Answer common questions and guide users to the right next step.'],
                ['Lead qualification', 'Review inquiry context and route it appropriately.'],
                ['Document processing', 'Extract and summarize commonly repeated information.'],
                ['Reporting', 'Summarize operational information or usage patterns.'],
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
          eyebrow="Interactive Demo"
          title="Experience a Sample AI Assistant"
          description="Interactive Demo — Sample Responses"
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[32px] border border-slate-200 bg-[#f5f7fb] p-4 shadow-xl sm:p-6">
          <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">AI Assistant Demo</div>
              <button type="button" onClick={() => { setDemoMessage(''); setDemoResponse(''); setChatInput(''); }} className="rounded-full border border-slate-200 bg-[#f5f7fb] px-3 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#173A9B]">
                Clear chat
              </button>
            </div>

            <div className="space-y-3">
              <div className="ml-auto max-w-[85%] rounded-[18px] bg-[#173A9B] p-3 text-sm font-medium text-white">
                {demoMessage || 'Ask a question...'}
              </div>
              <div className="max-w-[85%] rounded-[18px] bg-[#edf6ff] p-3 text-sm leading-6 text-[#173A9B]">
                {demoResponse || 'AI response will appear here in this front-end demo.'}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {demoQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setDemoMessage(q);
                    setDemoResponse(responseMap[q]);
                  }}
                  className="rounded-full border border-slate-200 bg-white px-3 py-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#173A9B] transition hover:border-[#0879C9]"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="mt-5 flex gap-3">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type a demo question..."
                className="flex-1 rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 text-sm text-[#173A9B] outline-none focus:border-[#0879C9]"
              />
              <button
                type="button"
                onClick={() => {
                  const trimmed = chatInput.trim();
                  if (!trimmed) return;
                  setDemoMessage(trimmed);
                  setDemoResponse(responseMap[trimmed] || 'This is a sample demonstration response. The final system would depend on the configured data sources, permissions and workflow design.');
                  setChatInput('');
                }}
                className="rounded-xl bg-[#173A9B] px-5 py-3 text-sm font-black text-white"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="AI Knowledge Assistant"
          title="AI That Works With Approved Information"
          description="An AI assistant can be designed to retrieve information from approved sources such as documents, policies, website content and structured data depending on the project architecture."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-5 md:grid-cols-7">
            {['Documents', 'Website', 'Policies', 'Product Information', 'FAQ', 'Database', 'Knowledge Layer'].map((item, index) => (
              <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {item}
                {index < 6 && <div className="mt-3 text-lg font-black text-[#0879C9]">↓</div>}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[18px] bg-[#173A9B] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-white shadow-sm">
            AI Assistant
          </div>
          <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
          <div className="rounded-[18px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
            User
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="AI + Existing Systems"
          title="AI That Connects With Your Existing Tools"
          description="AI does not always need to replace your current software. It can be designed as an intelligent layer that works alongside the systems your team already uses."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
            {integrationArc.map((item) => (
              <div key={item} className="rounded-[18px] bg-white p-3 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
          <div className="rounded-[18px] bg-[#173A9B] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-white shadow-sm">
            API / Integration Layer
          </div>
          <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
          <div className="rounded-[18px] bg-[#edf6ff] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
            AI Services
          </div>
          <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
          <div className="rounded-[18px] bg-white p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
            Database / Knowledge Sources
          </div>
          <div className="mt-6 text-center text-2xl font-black text-[#173A9B]">↓</div>
          <div className="rounded-[18px] bg-[#f0fdf4] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-[#16A34A] shadow-sm">
            Reports / Automation / User Experience
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="AI Workflow Automation Demo"
          title="Sample Workflow"
          description="This is a demonstration of a typical AI-assisted process flow."
        />
        <div className="mx-auto mt-12 max-w-6xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="flex flex-wrap gap-3">
            {workflowDemoSteps.map((step, index) => (
              <button
                key={step}
                type="button"
                onClick={() => setSelectedFlowStep(index)}
                className={`rounded-full px-3 py-2 text-[9px] font-black uppercase tracking-[0.12em] transition ${selectedFlowStep === index ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-[#f5f7fb] text-[#173A9B]'
                  }`}
              >
                {step.split(':')[0]}
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-6">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Current Step</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{workflowDemoSteps[selectedFlowStep][0]}</h3>
            <p className="mt-3 text-base leading-7 text-slate-600">{workflowDemoSteps[selectedFlowStep][1]}</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="AI Analytics Dashboard"
          title="Sample AI Analytics Interface"
          description="Sample AI analytics interface — demonstration data only."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(analyticsTabs).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${activeTab === tab ? 'bg-[#173A9B] text-white shadow-lg' : 'border border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {analyticsTabs[activeTab].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-4 shadow-sm">
                  <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Metric</div>
                  <div className="mt-2 text-sm font-black text-[#173A9B]">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Human + AI"
          title="AI Supports People. People Stay in Control."
          description="AI can help find information, process data, identify patterns and draft responses, but organizations still define where human oversight, approval and business rules apply."
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-white p-8 shadow-xl">
          <div className="grid gap-4 md:grid-cols-3">
            {['Human', 'AI', 'Business Rules'].map((item) => (
              <div key={item} className="rounded-[20px] bg-[#f5f7fb] p-5 text-center text-sm font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 text-center text-3xl font-black text-[#173A9B]">+</div>
          <div className="mt-4 rounded-[18px] bg-[#edf6ff] p-4 text-center text-sm font-black uppercase tracking-[0.12em] text-[#173A9B]">
            Controlled Workflow
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="AI Development Process"
          title="A Practical Development Journey"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-7">
          {[
            ['01', 'Understand the problem'],
            ['02', 'Assess data & information'],
            ['03', 'Design the AI solution'],
            ['04', 'Build'],
            ['05', 'Test'],
            ['06', 'Deploy'],
            ['07', 'Monitor & improve'],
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
          eyebrow="Security, Privacy and Responsible AI"
          title="Responsible AI Principles"
          description="Responsible AI requires clear design decisions around security, privacy, permissions, review and safe handling of organizational information."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Access Control', 'Restrict who can use or view sensitive information.'],
            ['Data Minimization', 'Work with only the information needed for the workflow.'],
            ['Secure Integration', 'Use safe and appropriate integration patterns.'],
            ['Human Review', 'Keep key decisions within defined review processes.'],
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
          eyebrow="AI Solution Categories"
          title="Choose the Right Solution Area"
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(solutionCategories).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${selectedCategory === category ? 'bg-[#173A9B] text-white shadow-lg' : 'border border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{selectedCategory}</div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {solutionCategories[selectedCategory].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-4 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Guidance Tool"
          title="What Would You Like AI to Help With?"
          description="Guidance Tool — Final solution depends on your requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {[
              'Answer customer questions',
              'Analyze information',
              'Automate repetitive tasks',
              'Search documents',
              'Generate reports',
              'Understand text',
              'Predict trends',
              'Build an intelligent application',
              'Something else',
            ].map((option) => (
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
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Possible AI Solution</div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{selectedNeed}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {selectedNeed === 'Answer customer questions' && 'A conversational assistant or knowledge-based chatbot could help users find information quickly and consistently.'}
              {selectedNeed === 'Analyze information' && 'A data analysis or document intelligence workflow may help organize and interpret large amounts of information.'}
              {selectedNeed === 'Automate repetitive tasks' && 'AI-assisted automation may reduce task duplication, repetitive processing or handoffs across workflows.'}
              {selectedNeed === 'Search documents' && 'A knowledge assistant can be designed to locate relevant information from approved document sources.'}
              {selectedNeed === 'Generate reports' && 'AI can support summarization and report drafting based on structured data or operational records.'}
              {selectedNeed === 'Understand text' && 'Natural language processing can help with classification, document review, summarization or search support.'}
              {selectedNeed === 'Predict trends' && 'Predictive analytics can identify patterns and likely trends when suitable historical data is available.'}
              {selectedNeed === 'Build an intelligent application' && 'A custom AI feature layer may be added to a website, app or dashboard depending on the project requirement.'}
              {selectedNeed === 'Something else' && 'The best solution depends on the exact challenge, available data and the workflow you want to improve.'}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample Solution Showcase"
          title="Sample Concept Interfaces"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            ['School AI Assistant', 'Sample Concept'],
            ['Business Knowledge Assistant', 'Example Interface'],
            ['Customer Support Assistant', 'Sample Concept'],
            ['AI Analytics Dashboard', 'Example Interface'],
            ['Document Intelligence Interface', 'Sample Concept'],
            ['AI Workflow Automation', 'Example Interface'],
          ].map(([title, tag]) => (
            <div key={title} className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{tag}</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <div className="mt-5 rounded-[18px] bg-white p-3 text-sm text-slate-600 shadow-sm">
                Example interface only — not a live system.
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Technology Stack"
          title="Built Around Existing Project Architecture"
          description="The final implementation should match the project’s actual technology stack and architecture rather than inventing unsupported platforms or services."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['AI / Machine Learning', 'Use as needed based on the required use case and data.'],
            ['Backend', 'Use the project’s existing server and API architecture.'],
            ['Databases', 'Use the active project data sources and relevant storage.'],
            ['APIs & Integration', 'Connect AI services where appropriate with defined access layers.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Category</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Who We Serve"
          title="AI Solutions for Different Types of Organizations"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Schools', 'Support staff and student information workflows.'],
            ['Businesses', 'Automate customer and operational tasks.'],
            ['NGOs & Organizations', 'Improve information access and reporting support.'],
            ['Startups', 'Add intelligent product features and workflows.'],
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
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Questions About AI Solutions" />
          <div className="mt-10 space-y-3">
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
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiSparkles className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to Explore What AI Could Do for Your Organization?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Tell us about the task, problem or workflow you want to improve. ILPHOTEX can help you explore an appropriate AI-powered solution based on your requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request an AI Consultation <HiArrowLongRight size={19} />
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
