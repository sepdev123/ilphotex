import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiBriefcase,
  HiBuildingOffice2,
  HiCheckCircle,
  HiChevronDown,
  HiCodeBracketSquare,
  HiComputerDesktop,
  HiCpuChip,
  HiDocumentText,
  HiGlobeAlt,
  HiLightBulb,
  HiLockClosed,
  HiShieldCheck,
  HiSparkles,
  HiUserGroup,
  HiUsers,
} from 'react-icons/hi2';

const trainingPrograms = [
  {
    title: 'Digital Literacy Training',
    icon: HiComputerDesktop,
    audience: 'Beginners, students, teachers, employees',
    description: 'Build confidence with computers, internet use, file management, productivity tools and safe digital habits.',
    topics: ['Computer basics', 'File management', 'Email & online communication', 'Documents & spreadsheets', 'Digital safety'],
    accent: 'from-[#4917EC] to-[#173A9B]',
  },
  {
    title: 'Programming & Coding Workshops',
    icon: HiCodeBracketSquare,
    audience: 'Beginners to technical learners',
    description: 'Explore programming concepts, problem solving and practical coding exercises through structured learning.',
    topics: ['Programming logic', 'HTML', 'CSS', 'JavaScript', 'Web development concepts'],
    accent: 'from-[#173A9B] to-[#0879C9]',
  },
  {
    title: 'ICT Certification Courses',
    icon: HiAcademicCap,
    audience: 'Learners preparing for ICT-related certification objectives',
    description: 'Create focused learning paths around relevant ICT competencies and certification preparation objectives where applicable.',
    topics: ['Computer fundamentals', 'Productivity skills', 'Networking basics', 'Cybersecurity basics', 'Database concepts'],
    accent: 'from-[#0879C9] to-[#4EA8FF]',
  },
  {
    title: 'Professional Software Training',
    icon: HiDocumentText,
    audience: 'Employees, businesses and organizations',
    description: 'Build practical digital productivity skills using workplace software and common business tools in real contexts.',
    topics: ['Office tools', 'Spreadsheets', 'Presentations', 'Collaboration tools', 'Business workflows'],
    accent: 'from-[#173A9B] to-[#4917EC]',
  },
  {
    title: 'Cybersecurity Awareness',
    icon: HiShieldCheck,
    audience: 'Students, staff and general users',
    description: 'Help people recognize common digital risks and practice safer habits in everyday online use.',
    topics: ['Strong passwords', 'Phishing awareness', 'Safe downloads', 'Device security', 'Digital risk awareness'],
    accent: 'from-[#0F5DB5] to-[#173A9B]',
  },
  {
    title: 'School ICT Training',
    icon: HiUserGroup,
    audience: 'Schools, teachers, students and staff',
    description: 'Support schools with digital skill development, classroom technology use and safer digital behavior.',
    topics: ['Student digital skills', 'Teacher productivity', 'Basic coding', 'Cyber awareness', 'School technology use'],
    accent: 'from-[#173A9B] to-[#0879C9]',
  },
];

const valueCards = [
  ['Practical', 'Skills that can be applied in real situations.'],
  ['Flexible', 'Programs can be adapted to learner and organizational needs.'],
  ['Hands-On', 'Demonstrations, exercises and practical activities where appropriate.'],
  ['Relevant', 'Topics can be aligned with real digital tasks and current needs.'],
];

const learningCycle = ['Learn', 'Practice', 'Apply', 'Assess', 'Improve'];

const audienceCards = [
  ['Students', 'Digital literacy, coding and safe technology use.'],
  ['Teachers', 'Productivity tools, digital teaching and online resources.'],
  ['Employees', 'Professional software and digital workflow skills.'],
  ['Entrepreneurs', 'Digital tools for business operations and communication.'],
  ['ICT Beginners', 'Computer and internet fundamentals.'],
  ['Technical Learners', 'Programming, systems and specialized ICT topics.'],
];

const learningPaths = {
  'Digital Beginner': ['Computer Basics', 'Files & Documents', 'Internet & Email', 'Office Productivity', 'Digital Safety'],
  Professional: ['Digital Productivity', 'Business Software', 'Data Skills', 'Cybersecurity Awareness', 'Workplace Application'],
  Developer: ['Programming Fundamentals', 'Web Development', 'Databases', 'APIs', 'Project Practice'],
  School: ['Student Digital Skills', 'Teacher ICT Skills', 'Safe Internet Use', 'Classroom Tools', 'School Systems'],
  Organization: ['Skills Assessment', 'Custom Curriculum', 'Workshop Delivery', 'Practice Tasks', 'Evaluation'],
};

const formats = [
  ['In-Person Training', 'Training delivered physically at an agreed location.'],
  ['On-Site Organization Training', 'Training delivered at a company, school or institution.'],
  ['Practical Workshops', 'Focused sessions around specific skills and tasks.'],
  ['Small Group Training', 'Suitable for teams or small groups.'],
  ['Customized Training', 'Content adapted to organizational needs.'],
];

const outcomes = [
  ['Confidence', 'Become more comfortable using technology.'],
  ['Productivity', 'Use digital tools more effectively.'],
  ['Problem Solving', 'Develop practical approaches to technology tasks.'],
  ['Digital Safety', 'Recognize common online risks.'],
  ['Technical Skills', 'Build skills in selected ICT areas.'],
  ['Application', 'Use learned skills in school, work or personal activities.'],
];

const faqItems = [
  ['Who can take ILPHOTEX ICT training?', 'Programs can be designed for individuals, students, teachers, employees, businesses, schools and organizations depending on requirements.'],
  ['Do I need previous computer experience?', 'Beginner programs can start with basic digital skills, while advanced programs may require relevant prior knowledge.'],
  ['Can training be customized?', 'Yes. Topics, level and practical activities can be discussed according to the learner or organization’s needs.'],
  ['Do you train schools?', 'Yes. Student, teacher and staff ICT programs can be planned based on the school’s requirements.'],
  ['Do you offer programming training?', 'Programming and coding workshops can be included depending on the selected program and available resources.'],
  ['Do you provide certificates?', 'Documentation of completion may be provided where included in the agreed training program.'],
  ['Can you train employees?', 'Yes. Organization-specific ICT training can be designed around workplace requirements.'],
  ['Is cybersecurity training available?', 'Yes. Cybersecurity awareness can cover common digital risks, safe practices and responsible technology use.'],
  ['Is training online or physical?', 'Only formats actually offered by the service should be described; final logistics depend on the agreed arrangement.'],
  ['How long does training take?', 'Duration depends on the selected topic, learner level, number of participants and desired depth.'],
];

const packages = [
  {
    title: 'Digital Skills Starter',
    scope: ['Computer basics', 'Internet', 'Email', 'Documents', 'Digital safety'],
  },
  {
    title: 'Professional ICT Skills',
    scope: ['Productivity software', 'Business applications', 'Digital workflows', 'Data skills', 'Cybersecurity awareness'],
  },
  {
    title: 'Technical ICT Program',
    scope: ['Programming', 'Web development', 'Databases', 'APIs', 'Practical projects'],
  },
];

const sampleCourseModules = [
  'Computer Basics',
  'Files & Folders',
  'Internet',
  'Email',
  'Documents',
  'Spreadsheets',
  'Presentations',
  'Digital Communication',
  'Online Safety',
  'Practical Assessment',
];

const sampleDashboard = {
  Overview: ['Current Course: Digital Literacy', 'Progress: 72%', 'Completed Modules: 8 / 10', 'Practical Tasks: 6 / 8', 'Assessment: In Progress'],
  Courses: ['Digital Literacy', 'Productivity Basics', 'Cybersecurity', 'Digital Safety'],
  Progress: ['Module 5 completed', 'Module 6 in progress', 'Task review pending', 'Skill growth +12%'],
  Assignments: ['Spreadsheet exercise', 'Document task', 'Email practice', 'Project review'],
  Assessments: ['Quiz scheduled', 'Practical assessment due', 'Progress report ready', 'Feedback pending'],
  Certificates: ['Completion document may apply', 'Course documentation available', 'Training summary ready', 'Next step discussed'],
};

const needOptions = [
  'I am new to computers',
  'I want to improve my workplace skills',
  'I want to learn programming',
  'I want to improve online safety',
  'I need ICT training for my school',
  'I need training for employees',
];

const needDetails = {
  'I am new to computers': 'Digital Literacy',
  'I want to improve my workplace skills': 'Professional Software / Digital Productivity',
  'I want to learn programming': 'Programming & Coding',
  'I want to improve online safety': 'Cybersecurity Awareness',
  'I need ICT training for my school': 'School ICT Training',
  'I need training for employees': 'Organization Training',
};

const skillsAssessment = [
  ['Computer Basics', 'Beginner'],
  ['Internet', 'Intermediate'],
  ['Office Tools', 'Intermediate'],
  ['Digital Safety', 'Beginner'],
  ['Programming', 'Advanced'],
  ['Software Skills', 'Intermediate'],
];

const trainingCalendar = {
  Monday: 'Computer Basics',
  Tuesday: 'Internet & Email',
  Wednesday: 'Office Productivity',
  Thursday: 'Cybersecurity Awareness',
  Friday: 'Practical Project',
};

const processSteps = [
  ['Identify Needs', 'Understand learner or organization requirements.'],
  ['Assess Skill Level', 'Understand the current level where appropriate.'],
  ['Design Training', 'Select topics, duration and practical activities.'],
  ['Deliver Training', 'Provide lessons, demonstrations and exercises.'],
  ['Practice', 'Learners apply the skills through practical activities.'],
  ['Assess', 'Review understanding through appropriate exercises or assessments.'],
  ['Follow Up', 'Identify areas that may need additional support.'],
];

const practicalExamples = [
  ['Spreadsheet Exercise', 'Create a simple budget.'],
  ['Web Exercise', 'Build a basic webpage.'],
  ['Cybersecurity Exercise', 'Identify suspicious email indicators.'],
  ['Digital Literacy Exercise', 'Organize files and create a professional document.'],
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
    document.title = 'ICT Training & Digital Skills Programs | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Practical ICT training programs in digital literacy, programming, professional software, cybersecurity awareness and customized digital skills development.'
      );
    }
  }, []);
}

export default function ICTTraining() {
  const [selectedNeed, setSelectedNeed] = useState(needOptions[0]);
  const [selectedPath, setSelectedPath] = useState('Digital Beginner');
  const [selectedDashboardTab, setSelectedDashboardTab] = useState('Overview');
  const [selectedCourseOpen, setSelectedCourseOpen] = useState(true);
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [selectedAssessment, setSelectedAssessment] = useState('Computer Basics');

  usePageMeta();

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              ICT Training
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Build the Digital Skills You Need for the Future
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Practical ICT training programs designed to help individuals, schools, businesses and organizations build confidence, improve productivity and adopt technology effectively.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Request ICT Training <HiArrowLongRight size={19} />
              </Link>
              <a href="#programs" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Explore Training Programs <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[30px] border border-white/15 bg-[linear-gradient(135deg,#0f1630,#142d73)] p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)]">
              <div className="rounded-[24px] border border-white/10 bg-[#f5f7fb] p-4 text-[#173A9B] shadow-inner">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample ICT Learning Dashboard</div>
                    <div className="mt-2 text-2xl font-black text-[#173A9B]">My Learning</div>
                  </div>
                  <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#173A9B]">Demo Data</div>
                </div>

                <div className="mt-5 rounded-[18px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Course</div>
                  <div className="mt-2 text-lg font-black text-[#173A9B]">Digital Literacy</div>
                  <div className="mt-4 flex items-center justify-between text-sm font-bold text-slate-600">
                    <span>Progress</span>
                    <span>72%</span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-[72%] rounded-full bg-[linear-gradient(90deg,#4917EC,#0879C9)]" />
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ['Modules', '8 / 10'],
                    ['Practical Tasks', '6 / 8'],
                    ['Assessment', 'In Progress'],
                    ['Skill Progress', '+12%'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-[18px] border border-slate-200 bg-white p-3 shadow-sm">
                      <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                      <div className="mt-1 text-sm font-black text-[#173A9B]">{value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    ['New Lesson', 'Digital Security Basics'],
                    ['Practice Complete', 'Spreadsheet Exercise'],
                    ['Skill Progress', '+12%'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-[16px] bg-[#edf6ff] p-3">
                      <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{label}</div>
                      <div className="mt-1 text-xs font-bold text-[#173A9B]">{value}</div>
                    </div>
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
          eyebrow="Training That Turns Technology Into Practical Skills"
          title="Learning Is More Effective When It Is Applied"
          description="ICT training should do more than explain theory. It should help learners understand, practice, apply and improve digital skills in a structured way."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-4 md:grid-cols-5">
            {learningCycle.map((step, index) => (
              <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-5 text-center shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">0{index + 1}</div>
                <h3 className="mt-3 text-xl font-black text-[#173A9B]">{step}</h3>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <p className="text-base leading-7 text-slate-600">
              ILPHOTEX can provide digital skills training for beginners, professionals, schools and organizations, depending on the selected learning program and the learner’s goals.
            </p>
          </div>
        </div>
      </section>

      <section id="programs" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Training Programs"
          title="A Practical Learning Experience for Different ICT Needs"
          description="Programs can be adapted to the learner level, organization requirements and the type of technology skills needed."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {trainingPrograms.map(({ title, description, audience, topics, icon: Icon, accent }) => (
            <article key={title} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div className={`bg-gradient-to-br ${accent} p-4`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                    <Icon size={22} />
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/80">Program</span>
                </div>
                <div className="mt-5 rounded-[22px] bg-white/10 p-4 text-white backdrop-blur-sm">
                  <div className="flex flex-wrap gap-2">
                    {topics.slice(0, 3).map((item) => (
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
                <div className="mt-4 text-[10px] font-black uppercase tracking-[0.16em] text-[#0879C9]">Suitable audience</div>
                <p className="mt-2 text-sm font-bold text-[#173A9B]">{audience}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#0879C9] transition group-hover:gap-3">
                  Explore program <HiArrowLongRight size={15} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Digital Literacy Training"
          title="Build Confidence With Everyday Digital Tools"
          description="Digital literacy can help beginners and everyday users become more comfortable with the tools they use in school, work and daily life."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {['Computer basics', 'Operating systems', 'Internet basics', 'Email', 'Documents', 'Spreadsheets', 'Presentations', 'Digital safety'].map((item) => (
                <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Computer → Learn → Practice → Complete Task</div>
            <div className="mt-5 space-y-3">
              {['Computer Basics', 'Internet & Email', 'Documents', 'Spreadsheets', 'Safe Internet Use'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[18px] bg-white p-3 shadow-sm">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]"><HiComputerDesktop size={16} /></span>
                  <span className="text-sm font-bold text-[#173A9B]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Programming &amp; Coding Workshops"
          title="Learn to Build With Code"
          description="Example topics that may be included depending on the training program."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="rounded-[22px] bg-[#0f1630] p-4 text-sm text-slate-200 shadow-inner">
              <div className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#8ec5ff]">Sample Coding Exercise</div>
              <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-6 text-slate-200">
                {`Build a Simple Website

Step 1 ✓ HTML Structure
Step 2 ✓ CSS Styling
Step 3 → JavaScript Interaction
Step 4 → Publish`}
              </pre>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {['Programming fundamentals', 'HTML', 'CSS', 'JavaScript', 'Web development concepts', 'Databases', 'APIs', 'Problem solving'].map((item) => (
                <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="ICT Certification Courses"
          title="Prepare for Professional ICT Certification Objectives"
          description="Training can be structured around relevant certification objectives where appropriate, but is not a guarantee of exam success or accreditation."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {['Computer fundamentals', 'Productivity software', 'Networking fundamentals', 'Cybersecurity fundamentals', 'Programming', 'Database concepts'].map((item) => (
                <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Learning → Practice → Assessment → Certification Goal</div>
            <div className="mt-5 space-y-3">
              {['Learning', 'Practice', 'Assessment', 'Certification Goal'].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Professional Software Training"
          title="Learn the Tools You Use at Work"
          description="Professional software training can help people become more efficient with commonly used digital tools and business workflows."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-4">
          {[
            ['Office & Productivity', 'Documents, spreadsheets and presentations.'],
            ['Business Software', 'Management systems and digital workflows.'],
            ['Creative Tools', 'Graphic design and presentation design.'],
            ['Collaboration', 'Email, cloud tools and meetings.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Software</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Cybersecurity Awareness"
          title="Learn How to Stay Safer Online"
          description="Cybersecurity awareness can help users recognize and avoid common digital risks in everyday online activity."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {['Strong passwords', 'Account security', 'Phishing awareness', 'Safe downloads', 'Malware awareness', 'Device security', 'Data protection', 'Public WiFi practices'].map((item) => (
                <div key={item} className="rounded-[18px] bg-[#f5f7fb] p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Suspicious Message → Identify Warning Signs → Verify → Report / Avoid</div>
            <div className="mt-5 space-y-3">
              {['Suspicious Message', 'Identify Warning Signs', 'Verify', 'Report / Avoid'].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="ICT Training for Schools"
          title="Digital Skills That Support Learning and School Growth"
          description="School ICT training can help learners, teachers and school staff build relevant digital skills in a structured and practical way."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#edf6ff,#ffffff)] p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {['Student Digital Skills', 'Teacher ICT Skills', 'School Staff Training', 'Basic Coding', 'Cybersecurity Awareness', 'Digital Classroom Practices'].map((item) => (
                <div key={item} className="rounded-[18px] border border-slate-200 bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Students', 'Computer basics, productivity and safe technology use.'],
                ['Teachers', 'Digital teaching tools and productivity skills.'],
                ['Administrators', 'Office productivity and digital administration.'],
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
          eyebrow="Build Digital Capability Across Your Organization"
          title="Corporate / Organization Training"
          description="Organization training can be customized according to real work requirements, team needs and the skills gap to address."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {['Organization Needs', 'Skills Assessment', 'Training', 'Practice', 'Evaluation'].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Computer literacy', 'Support everyday digital confidence in the workplace.'],
                ['Productivity software', 'Strengthen common business tools and workflows.'],
                ['Cybersecurity awareness', 'Help users recognize common online risks.'],
                ['Business software', 'Train around organization-specific systems and workflows.'],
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
          eyebrow="Learn at Your Own Skill Level"
          title="Individual Training"
          description="Training level can be adjusted after discussing the learner’s needs and current experience."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            ['Beginner', 'Start with computer and digital basics.'],
            ['Intermediate', 'Improve productivity and professional software skills.'],
            ['Advanced', 'Explore programming, systems or specialized ICT topics.'],
          ].map(([level, text]) => (
            <div key={level} className="rounded-[26px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Level</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{level}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Choose Your Learning Path"
          title="Interactive Learning Paths"
          description="These examples are illustrative and should be discussed against the learner’s goals and current experience."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(learningPaths).map((path) => (
              <button
                key={path}
                type="button"
                onClick={() => setSelectedPath(path)}
                className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${selectedPath === path ? 'bg-[#173A9B] text-white shadow-lg' : 'border border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {path}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {learningPaths[selectedPath].map((item) => (
              <div key={item} className="rounded-[20px] border border-slate-200 bg-white p-4 text-center shadow-sm">
                <div className="text-[9px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Step</div>
                <div className="mt-3 text-sm font-black text-[#173A9B]">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Choose a Training Format That Fits Your Organization"
          title="Training Format"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-5">
          {formats.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Format</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Training Process"
          title="A Clear Path From Needs to Follow-Up"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-7">
          {processSteps.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Step</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Learn by Doing"
          title="Practical Learning"
          description="Sample practical exercises — not a fixed curriculum for every course."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Theory</div>
            <div className="mt-4 rounded-[18px] bg-white p-4 shadow-sm">
              <h3 className="font-black text-[#173A9B]">Concept</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">An explanation or demonstration of a skill or idea.</p>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Practice</div>
            <div className="mt-4 grid gap-4">
              {practicalExamples.map(([title, text]) => (
                <div key={title} className="rounded-[18px] bg-white p-4 shadow-sm">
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
          eyebrow="Sample Learner Dashboard"
          title="Sample Learning Dashboard — Demo Interface"
          description="Demo data only. This should not be treated as a live student management system unless the project implements one."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {Object.keys(sampleDashboard).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedDashboardTab(tab)}
                className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${selectedDashboardTab === tab ? 'bg-[#173A9B] text-white shadow-lg' : 'border border-slate-200 bg-white text-[#173A9B] hover:border-[#0879C9]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
              {sampleDashboard[selectedDashboardTab].map((item) => (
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
          eyebrow="Sample Course Structure"
          title="Digital Literacy Fundamentals"
          description="Sample course structure only. This does not imply full formal accreditation."
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Beginner</div>
              <h3 className="mt-2 text-2xl font-black text-[#173A9B]">Digital Literacy Fundamentals</h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCourseOpen((prev) => !prev)}
              className="rounded-xl bg-[#173A9B] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-white"
            >
              {selectedCourseOpen ? 'Hide Modules' : 'View Sample Course'}
            </button>
          </div>

          {selectedCourseOpen && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {sampleCourseModules.map((module, index) => (
                <div key={module} className="rounded-[18px] bg-white p-3 shadow-sm">
                  <div className="text-[9px] font-black uppercase tracking-[0.12em] text-[#0879C9]">Module {index + 1}</div>
                  <div className="mt-2 text-sm font-bold text-[#173A9B]">{module}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample Skills Assessment"
          title="Start With the Right Level"
          description="This is an illustrative assessment and should not be treated as a formal validated assessment system."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {skillsAssessment.map(([skill, level]) => (
            <div key={skill} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Skill</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{skill}</h3>
              <div className="mt-4 inline-flex rounded-full bg-[#edf6ff] px-3 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#173A9B]">{level}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Practical Learning Resources"
          title="Training Materials"
          description="Training resources may vary by program."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-6">
          {['Lesson notes', 'Exercises', 'Worksheets', 'Presentations', 'Sample projects', 'Assessment activities'].map((item) => (
            <div key={item} className="rounded-[20px] border border-slate-200 bg-[#f5f7fb] p-4 text-center text-sm font-bold text-[#173A9B] shadow-sm">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Document Your Learning"
          title="Sample Certificate of Completion"
          description="Where included in the agreed training program, participants may receive documentation of completion."
        />
        <div className="mx-auto mt-12 max-w-4xl rounded-[32px] border border-slate-200 bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-8 text-white shadow-xl">
          <div className="rounded-[24px] border border-white/25 bg-white/5 p-8 text-center backdrop-blur-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Sample Certificate of Completion</div>
            <h3 className="mt-5 text-3xl font-black">Participant Name</h3>
            <p className="mt-3 text-base text-blue-100">Digital Skills / ICT Training</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Can Learners Gain?"
          title="Training Outcomes"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {outcomes.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Outcome</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Training for Different Groups"
          title="Different Learners, Different Needs"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {audienceCards.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Audience</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample Training Schedule"
          title="Weekly Training Calendar"
          description="Sample schedule only; not a fixed timetable for all programs."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(trainingCalendar).map(([day, topic]) => (
            <div key={day} className="rounded-[20px] border border-slate-200 bg-[#f5f7fb] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{day}</div>
              <div className="mt-3 text-sm font-black text-[#173A9B]">{topic}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Training Program Concepts"
          title="Example Training Structures"
          description="Example training structure — final curriculum depends on learner and organization requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {packages.map(({ title, scope }) => (
            <div key={title} className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Package</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <div className="mt-5 space-y-3">
                {scope.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-[16px] bg-white p-3 text-sm font-bold text-[#173A9B] shadow-sm">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]"><HiCheckCircle size={14} /></span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Training Designed Around Your Organization"
          title="Custom Organization Training"
          description="Training design can include participant numbers, learning topics, duration, practical tasks and organization-specific scenarios."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {['Organization Goals', 'Skills Gap', 'Custom Curriculum', 'Training', 'Practical Exercises', 'Evaluation'].map((item) => (
                <div key={item} className="rounded-[18px] bg-white p-3 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Duration', 'The time required depends on the topic and scope.'],
                ['Audience', 'Programs may vary across participant roles and experience levels.'],
                ['Objective', 'Training content can be aligned with the work environment and learners’ needs.'],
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
          eyebrow="Find a Training Path"
          title="What Should I Learn?"
          description="This guide provides general suggestions. The final training program should be discussed based on the learner’s goals and current skills."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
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
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Suggested Training Area</div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{selectedNeed}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{needDetails[selectedNeed]}</p>
            <Link to="/quote" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0f2d6f]">
              Discuss My Training Needs <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Why Learn With ILPHOTEX?"
          title="A Practical Technology Partner"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-5">
          {[
            ['Practical Learning', 'Focus on skills that can be applied.'],
            ['Flexible Programs', 'Training can be adapted to the learner or organization.'],
            ['Technology Focus', 'Programs are centered on practical digital skills.'],
            ['Organization Support', 'Training can be designed for schools, businesses and organizations.'],
            ['Connected ICT Services', 'Training can complement website, software, networking and other ICT services.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Benefit</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Questions About ICT Training" />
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

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl">
          <SectionHeading eyebrow="Training Request Form" title="Request ICT Training" description="Share your training needs and we can review the best digital skills program for your goals." />
          <form className="mt-8 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Full Name</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Your name" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Organization / School</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Organization or school" />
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
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Number of Participants</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="e.g. 12" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Participant Type</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Students, staff, employees..." />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Current Skill Level</label>
              <select className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>Not sure</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Training Area</label>
              <select className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]">
                <option>Digital Literacy</option>
                <option>Programming &amp; Coding</option>
                <option>Professional Software</option>
                <option>Cybersecurity Awareness</option>
                <option>Certification Preparation</option>
                <option>School ICT Training</option>
                <option>Organization Training</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Preferred Format</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="In-person / onsite / workshop" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Preferred Duration</label>
              <input type="text" className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="e.g. 1 day / 2 weeks" />
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#173A9B]">Additional Requirements</label>
              <textarea rows={4} className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] px-4 py-3 outline-none ring-0 focus:border-[#0879C9]" placeholder="Tell us about your learner group, preferred topics, goals or timeline." />
            </div>
            <div className="md:col-span-2 flex justify-center pt-4">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0f2d6f]">
                Request ICT Training <HiArrowLongRight size={18} />
              </Link>
            </div>
          </form>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiAcademicCap className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Invest in Skills That Keep People Moving Forward.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Whether you need training for a learner, a school, a team or an organization, ILPHOTEX can help shape a practical ICT learning program around the right goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request ICT Training <HiArrowLongRight size={19} />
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
