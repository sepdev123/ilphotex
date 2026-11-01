import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiArrowTrendingUp,
  HiBookOpen,
  HiBriefcase,
  HiCalendarDays,
  HiChartBarSquare,
  HiCheckCircle,
  HiChevronDown,
  HiClipboardDocumentCheck,
  HiComputerDesktop,
  HiDocumentText,
  HiGlobeAlt,
  HiLightBulb,
  HiMegaphone,
  HiPhone,
  HiSparkles,
  HiUserGroup,
  HiUsers,
} from 'react-icons/hi2';

const audienceData = {
  Teachers: {
    focus: 'Digital teaching skills, classroom strategies, curriculum alignment, assessment practices.',
    outcomes: ['Practical classroom methods', 'Assessment confidence', 'Digital teaching tools'],
    format: 'Workshop-based and on-site development',
  },
  Students: {
    focus: 'Digital literacy, communication, leadership, study skills, problem solving and confidence.',
    outcomes: ['Leadership growth', 'Digital literacy', 'Teamwork and communication'],
    format: 'Practical sessions and student-centered workshops',
  },
  'School Leaders': {
    focus: 'Leadership strategy, school operations, digital decision-making and continuous improvement.',
    outcomes: ['Professional planning', 'School direction', 'Improvement mindset'],
    format: 'Leadership-focused planning and guided workshops',
  },
  'Administrative Staff': {
    focus: 'Digital office tools, productivity, communication flows, records management and workflows.',
    outcomes: ['Operational efficiency', 'Better communication', 'Workflow clarity'],
    format: 'Practical admin sessions and hands-on productivity training',
  },
  'School Teams': {
    focus: 'Cross-team communication, shared responsibilities, collaboration and practical school development.',
    outcomes: ['Shared systems', 'Better collaboration', 'Stronger implementation'],
    format: 'Combined team training and school development sessions',
  },
};

const cycleStages = [
  ['Assess', 'Understand current skills and identify training needs.'],
  ['Learn', 'Deliver structured learning around the key school priority.'],
  ['Practice', 'Build confidence through exercises, demonstration and guided activity.'],
  ['Apply', 'Connect the training to real classroom or school situations.'],
  ['Measure', 'Review participation, learning activities and progress.'],
  ['Improve', 'Refine future learning needs and keep strengthening the school.'],
];

const programCards = [
  {
    title: 'Teacher Development Workshops',
    description: 'Support teachers with practical classroom strategies, digital tools and professional growth.',
    bullets: ['Classroom management', 'Teaching strategies', 'Assessment practices', 'Digital teaching'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    accent: 'bg-[#edf6ff]',
  },
  {
    title: 'Student Leadership Training',
    description: 'Build confidence, responsibility and communication through student leadership experiences.',
    bullets: ['Leadership', 'Communication', 'Problem solving', 'Teamwork'],
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
    accent: 'bg-[#eefcf6]',
  },
  {
    title: 'Digital Literacy Programs',
    description: 'Help learners build digital confidence for study, communication and modern school life.',
    bullets: ['Computer basics', 'Online safety', 'Productivity tools', 'Responsible digital use'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    accent: 'bg-[#fef3c7]',
  },
  {
    title: 'Curriculum Implementation Support',
    description: 'Support practical curriculum delivery through guidance, planning and classroom alignment.',
    bullets: ['Lesson planning support', 'Curriculum orientation', 'Teaching-resource use', 'Assessment support'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    accent: 'bg-[#e0f2fe]',
  },
  {
    title: 'Administrative Staff Training',
    description: 'Improve digital office productivity, communication and operational workflows.',
    bullets: ['Records management', 'Office tools', 'Communication', 'Operational productivity'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    accent: 'bg-[#f5f3ff]',
  },
];

const formats = {
  'On-Site Training': 'Training delivered at the school or designated location for a practical, in-context experience.',
  'Workshop Sessions': 'Focused and interactive learning sessions around a chosen topic, team or school priority.',
  'Practical Labs': 'Hands-on exercises that help learners apply the skill in real situations.',
  'Digital Training': 'Technology-supported learning sessions that can be structured around digital delivery.',
  'Custom Programs': 'Programs shaped around the school’s needs, participants and learning goals.',
};

const trainingResources = ['Training guides', 'Presentation materials', 'Practice exercises', 'Checklists', 'Assessment activities', 'Workshop notes'];

const outcomes = [
  ['Teachers', 'Develop practical teaching and digital confidence for modern school environments.'],
  ['Students', 'Build leadership, communication and digital capability for everyday learning.'],
  ['School Leaders', 'Strengthen planning, school coordination and meaningful professional development.'],
  ['Administrative Staff', 'Improve productivity, workflows and digital office practices.'],
];

const faqItems = [
  ['Who can participate in the training?', 'Programs can be designed for teachers, students, school leaders and administrative staff, depending on the training area and school needs.'],
  ['Can training be customized for our school?', 'Yes. Training can be discussed and shaped around the school’s priorities, participants, learning goals and preferred format.'],
  ['Can training focus on digital skills?', 'Yes. Digital literacy and technology-related training can be included depending on the selected program.'],
  ['Can teachers receive practical workshops?', 'Yes. Practical workshops can be designed around classroom practice, teaching strategies and school environment needs.'],
  ['Can students receive leadership training?', 'Yes. Student leadership development can be part of a relevant training program.'],
  ['How do we request training?', 'Use the request form or contact ILPHOTEX to discuss the school’s training needs.'],
];

const sectionHeading = ({ eyebrow, title, description, light = false }) => (
  <div className={`mx-auto max-w-3xl ${light ? 'text-white' : ''}`}>
    <p className={`text-[11px] font-black uppercase tracking-[0.2em] ${light ? 'text-blue-100' : 'text-[#0879C9]'}`}>
      {eyebrow}
    </p>
    <h2 className={`mt-3 text-3xl font-black tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-[#172033]'}`}>
      {title}
    </h2>
    {description && <p className={`mt-4 text-base leading-7 ${light ? 'text-blue-100' : 'text-slate-600'}`}>{description}</p>}
  </div>
);

function usePageMeta() {
  useEffect(() => {
    document.title = 'Teacher & Student Training | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Practical teacher and student training programs in digital literacy, leadership, classroom best practices, curriculum support and school development for schools in Rwanda.'
      );
    }
  }, []);
}

export default function Training() {
  const [selectedAudience, setSelectedAudience] = useState('Teachers');
  const [selectedStage, setSelectedStage] = useState(0);
  const [trainingFormat, setTrainingFormat] = useState('On-Site Training');
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [readyChecklist, setReadyChecklist] = useState([]);

  usePageMeta();

  const toggleChecklist = (item) => {
    setReadyChecklist((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  const audience = audienceData[selectedAudience];
  const selectedStageInfo = cycleStages[selectedStage];

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.75)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              School development & training
            </div>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Build Skills. Empower People. Strengthen Schools.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Professional development programs for teachers, students and school teams designed around practical skills, digital confidence, leadership and effective learning.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Request Training <HiArrowLongRight size={18} />
              </Link>
              <a href="#programs" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Explore Programs <HiArrowLongRight size={18} />
              </a>
            </div>
          </div>

          <div className="relative rounded-[30px] border border-white/15 bg-white/10 p-4 shadow-[0_40px_100px_rgba(10,18,38,0.42)] backdrop-blur-sm">
            <div className="rounded-[24px] border border-slate-200 bg-white p-3 shadow-xl">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FB7185]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample Training Experience</div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[18px] bg-[#f5f7fb] p-3">
                  <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Teacher Development</div>
                  <div className="mt-3 text-xl font-black text-[#173A9B]">78%</div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[78%] rounded-full bg-[linear-gradient(90deg,#173A9B,#0879C9)]" />
                  </div>
                </div>
                <div className="rounded-[18px] bg-[#f5f7fb] p-3">
                  <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Digital Skills</div>
                  <div className="mt-3 text-xl font-black text-[#173A9B]">4/6</div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[66%] rounded-full bg-[linear-gradient(90deg,#16A34A,#4ADE80)]" />
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-[20px] bg-[linear-gradient(135deg,#edf6ff,#dbeafe)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Workshop</div>
                    <div className="mt-2 text-xl font-black text-[#173A9B]">Modern Classroom Practices</div>
                  </div>
                  <div className="rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">Active</div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {['Teacher Skills', 'Leadership', 'Assessment'].map((item) => (
                    <div key={item} className="rounded-[12px] bg-white p-3 text-center text-[11px] font-black text-[#173A9B] shadow-sm">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-5">
          {[
            ['Teachers', 'Practical classroom and digital teaching support.'],
            ['Students', 'Leadership, communication and digital confidence.'],
            ['School Leaders', 'Strategic direction and improvement planning.'],
            ['Administrative Staff', 'Productivity and digital office workflows.'],
            ['School Teams', 'Collaborative school-wide development.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[20px] border border-slate-200 bg-[#f5f7fb] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Who are you training?"
          title="Choose the learning focus that matches your school"
          description="Program direction can change depending on who is being trained and what development priority the school wants to address."
        />

        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-2">
            {Object.keys(audienceData).map((aud) => (
              <button
                key={aud}
                type="button"
                onClick={() => setSelectedAudience(aud)}
                className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition ${selectedAudience === aud ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-white text-[#173A9B]'}`}
              >
                {aud}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Training Focus</div>
              <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{selectedAudience}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">{audience.focus}</p>
              <div className="mt-5 space-y-3">
                {audience.outcomes.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-[14px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">
                    <HiCheckCircle className="text-[#16A34A]" size={18} />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] bg-[#173A9B] p-6 text-white shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Suggested delivery</div>
              <h3 className="mt-3 text-2xl font-black">{audience.format}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {['Learning goals', 'Practical activities', 'Progress review', 'Follow-up support'].map((item) => (
                  <div key={item} className="rounded-[14px] bg-white/10 p-3 text-sm font-black">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="From training to practical change"
          title="Assess → Learn → Practice → Apply → Measure → Improve"
          description="The process is designed to move learning from awareness into practical school improvement."
        />

        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {cycleStages.map(([stage, description], index) => (
              <button
                key={stage}
                type="button"
                onClick={() => setSelectedStage(index)}
                className={`rounded-[26px] border p-5 text-left shadow-sm transition ${selectedStage === index ? 'border-[#173A9B] bg-[#173A9B] text-white shadow-xl' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B]'}`}
              >
                <div className="text-[10px] font-black uppercase tracking-[0.18em]">0{index + 1}</div>
                <h3 className="mt-3 text-xl font-black">{stage}</h3>
                <p className={`mt-3 text-sm leading-6 ${selectedStage === index ? 'text-blue-100' : 'text-slate-600'}`}>{description}</p>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[26px] border border-dashed border-[#bfd7ff] bg-[#edf6ff] p-6">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Selected stage</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{selectedStageInfo[0]}</h3>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">{selectedStageInfo[1]}</p>
          </div>
        </div>
      </section>

      <section id="programs" className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Training programs designed around your school"
          title="Practical learning for teachers, students and school teams"
          description="Each program can be shaped around the school’s goals, participants and preferred delivery format."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {programCards.map(({ title, description, bullets, image, accent }) => (
            <article key={title} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={image} alt={title} className="h-52 w-full object-cover" />
              <div className={`p-5 ${accent}`}>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Program</div>
                <h3 className="mt-3 text-xl font-black text-[#173A9B]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                <div className="mt-4 space-y-2">
                  {bullets.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm font-black text-[#173A9B]">
                      <HiCheckCircle size={16} className="text-[#16A34A]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Choose how your team learns"
          title="Training formats that can match the school context"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-3">
              {Object.keys(formats).map((format) => (
                <button
                  key={format}
                  type="button"
                  onClick={() => setTrainingFormat(format)}
                  className={`w-full rounded-[16px] border px-4 py-3 text-left text-sm font-black transition ${trainingFormat === format ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-white text-[#173A9B]'}`}
                >
                  {format}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Selected format</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{trainingFormat}</h3>
            <p className="mt-3 text-base leading-7 text-slate-600">{formats[trainingFormat]}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {['School-based learning', 'Practical activities', 'Discussion', 'Follow-up support'].map((item) => (
                <div key={item} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School training ecosystem"
          title="A school development system built around people, learning and growth"
          description="Effective training works best when school teams, teachers, students and support staff are connected around a broader development goal."
        />

        <div className="mx-auto mt-12 max-w-7xl rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-6 lg:grid-cols-5">
            {['Teachers', 'Students', 'School Leaders', 'Administrative Staff', 'Parents / Community'].map((item) => (
              <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-4 text-center text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
            ))}
          </div>
          <div className="mt-6 rounded-[28px] bg-[linear-gradient(135deg,#edf6ff,#dbeafe)] p-6 text-center shadow-inner">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School Development</div>
            <div className="mt-3 text-3xl font-black text-[#173A9B]">Connected learning ecosystem</div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {['Curriculum', 'Digital Systems', 'Learning Resources'].map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Sample teacher development dashboard"
          title="A modern learning dashboard for teacher support"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="rounded-[20px] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Dashboard</div>
                  <div className="mt-2 text-xl font-black text-[#173A9B]">My Learning</div>
                </div>
                <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">Active</div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {['Learning Path', 'Workshops', 'Progress', 'Next Session'].map((item) => (
                  <div key={item} className="rounded-[14px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[30px] bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Student Skills Dashboard</div>
            <h3 className="mt-3 text-2xl font-black">Sample Student Learning Journey</h3>
            <div className="mt-5 space-y-3">
              {['Learning path', 'Digital skills', 'Leadership activities', 'Progress', 'Reflection'].map((item) => (
                <div key={item} className="rounded-[14px] bg-white/10 p-3 text-sm font-black">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Start with what your school needs"
          title="Training needs assessment"
          description="This planning section helps a school identify the most relevant training direction and preferred format."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Audience</span>
                <select className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]">
                  <option>Teachers</option>
                  <option>Students</option>
                  <option>School Leaders</option>
                  <option>Administrative Staff</option>
                  <option>Mixed Team</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Main Need</span>
                <select className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]">
                  <option>Digital skills</option>
                  <option>Teaching skills</option>
                  <option>Leadership</option>
                  <option>Curriculum implementation</option>
                  <option>School administration</option>
                  <option>Communication</option>
                  <option>Custom requirement</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Preferred Format</span>
                <select className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]">
                  <option>Workshop</option>
                  <option>On-site</option>
                  <option>Practical session</option>
                  <option>Digital</option>
                  <option>Custom</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Group Size</span>
                <select className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]">
                  <option>Small group</option>
                  <option>Medium group</option>
                  <option>Large group</option>
                </select>
              </label>
            </div>
          </div>

          <div className="rounded-[30px] bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Suggested Training Direction</div>
            <h3 className="mt-3 text-2xl font-black">{selectedAudience} development plan</h3>
            <div className="mt-6 space-y-3">
              {['Priority focus: Digital skills', 'Delivery: Practical and interactive', 'Best fit: School-based workshop or custom session'].map((item) => (
                <div key={item} className="rounded-[14px] bg-white/10 p-3 text-sm font-black">{item}</div>
              ))}
            </div>
            <Link to="/quote" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a Training Proposal <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Sample workshop interface"
          title="Training workshop in action"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid gap-3 sm:grid-cols-2">
              {['Objectives', 'Materials', 'Practical Activity', 'Discussion', 'Assessment', 'Reflection'].map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Workshop</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">Digital Tools for Modern Teaching</h3>
            <p className="mt-3 text-base leading-7 text-slate-600">
              This sample workshop layout demonstrates how a school training session can be organized around clear objectives, discussion, activities and measurable learning outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Training should go beyond the classroom"
          title="Learn → Practice → Apply → Reflect → Improve"
        />

        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-5">
            {['Learn', 'Practice', 'Apply', 'Reflect', 'Improve'].map((step, index) => (
              <div key={step} className="rounded-[18px] bg-[#f5f7fb] p-4 text-center">
                <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">0{index + 1}</div>
                <div className="mt-2 text-lg font-black text-[#173A9B]">{step}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Training built around your school"
          title="School-specific programs can match different learning needs"
          description="The right training package depends on school level, technology needs, staff experience and school priorities."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {['School Level', 'Staff Experience', 'Technology Environment', 'Curriculum Needs'].map((item) => (
            <div key={item} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Focus</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Training resource library"
          title="Sample learning resources and workshop materials"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3 xl:grid-cols-6">
          {trainingResources.map((resource) => (
            <div key={resource} className="rounded-[20px] border border-slate-200 bg-white p-4 text-center shadow-sm">
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#edf6ff] text-[#173A9B]">
                <HiDocumentText size={20} />
              </div>
              <div className="text-sm font-black text-[#173A9B]">{resource}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Training outcomes"
          title="What schools can gain from a well-designed training plan"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {outcomes.map(([title, description]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Outcome</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Training journey timeline"
          title="From discovery to follow-up"
        />

        <div className="mx-auto mt-12 max-w-7xl grid gap-6 md:grid-cols-2 xl:grid-cols-7">
          {['Discover', 'Plan', 'Prepare', 'Train', 'Practice', 'Review', 'Follow Up'].map((step, index) => (
            <div key={step} className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">0{index + 1}</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Sample certificate concept"
          title="Completion recognition can be designed around the training program"
          description="A certificate concept is shown here only as a sample design and should not be presented as a guaranteed official qualification or accreditation."
        />

        <div className="mx-auto mt-12 max-w-5xl rounded-[32px] border border-slate-200 bg-[#f5f7fb] p-8 shadow-xl">
          <div className="rounded-[24px] border border-dashed border-slate-300 bg-white p-8 text-center">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Certificate Concept</div>
            <h3 className="mt-4 text-3xl font-black text-[#173A9B]">Certificate of Participation</h3>
            <p className="mt-3 text-sm text-slate-600">Awarded to participants of a school training program</p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="School development connection"
          title="Training connects with broader education and technology services"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-6">
          {['Training', 'School Management Systems', 'School Website', 'Digital Skills', 'School Branding', 'School Resources'].map((item) => (
            <div key={item} className="rounded-[22px] border border-slate-200 bg-white p-4 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Is your school ready for training?"
          title="A simple readiness checklist"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2">
          {['Identify participants', 'Identify training needs', 'Select priority skills', 'Choose training format', 'Prepare resources', 'Schedule sessions', 'Conduct practical activities', 'Review learning', 'Plan follow-up'].map((item) => {
            const checked = readyChecklist.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleChecklist(item)}
                className={`flex items-center gap-3 rounded-[18px] border px-4 py-3 text-left text-sm font-black transition ${checked ? 'border-[#16A34A] bg-[#ecfdf5] text-[#166534]' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B]'}`}
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${checked ? 'border-[#16A34A] bg-[#16A34A] text-white' : 'border-slate-300 bg-white text-slate-400'}`}>
                  {checked ? '✓' : ''}
                </span>
                {item}
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Why ILPHOTEX"
          title="A practical approach to school development"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {[
            ['School-focused', 'Training designed around real school priorities and learners.'],
            ['Practical', 'Learning focused on use, application and improvement.'],
            ['Flexible', 'Programs can be shaped around school needs and preferred format.'],
            ['Digital-first', 'Technology skills can be included in the learning experience.'],
            ['Connected', 'Training can align with broader school support services.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Training gallery"
          title="Relevant education and training visuals"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
          ].map((src) => (
            <div key={src} className="overflow-hidden rounded-[24px] border border-slate-200 bg-[#f5f7fb] shadow-sm">
              <img src={src} alt="School training session" className="h-64 w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Find your program"
          title="What training does your school need?"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-5">
              <div>
                <div className="mb-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">I need training for</div>
                <div className="flex flex-wrap gap-2">
                  {['Teachers', 'Students', 'School Leaders', 'Administrative Staff', 'Everyone'].map((item) => (
                    <button key={item} type="button" className="rounded-full border border-slate-200 bg-[#f5f7fb] px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B]">{item}</button>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">My main priority is</div>
                <div className="flex flex-wrap gap-2">
                  {['Digital skills', 'Teaching', 'Leadership', 'Curriculum', 'Administration', 'Custom'].map((item) => (
                    <button key={item} type="button" className="rounded-full border border-slate-200 bg-[#f5f7fb] px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B]">{item}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Recommended training</div>
            <h3 className="mt-3 text-2xl font-black">Teacher and student development</h3>
            <div className="mt-6 space-y-3">
              {['Digital literacy', 'Practical workshops', 'Leadership support', 'Curriculum support'].map((item) => (
                <div key={item} className="rounded-[14px] bg-white/10 p-3 text-sm font-black">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="Tell us what your school needs"
          title="Request a training proposal"
        />

        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-5 md:grid-cols-2">
            {['Name', 'School / Organization', 'Role', 'Phone', 'Email', 'Training audience', 'Number of participants', 'Training area', 'Preferred format', 'Preferred date', 'Additional requirements'].map((field) => (
              <label key={field} className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{field}</span>
                <input className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]" />
              </label>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white">Request a Training Proposal <HiArrowLongRight size={18} /></button>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-black text-[#173A9B]">Contact ILPHOTEX</Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <sectionHeading
          eyebrow="FAQ"
          title="Common questions about school training"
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
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Invest in Skills That Strengthen Your School.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Tell ILPHOTEX what your teachers, students or school team need, and we can discuss a training approach around your school’s priorities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request Training <HiArrowLongRight size={18} />
            </Link>
            <a href="tel:+250785635329" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Talk to ILPHOTEX <HiPhone size={18} />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-black text-blue-100">
            <span>+250 785 635 329</span>
            <span>+250 795 975 339</span>
            <a href="mailto:ilphotechltd@gmail.com" className="underline">ilphotechltd@gmail.com</a>
          </div>
        </div>
      </section>
    </div>
  );
}
