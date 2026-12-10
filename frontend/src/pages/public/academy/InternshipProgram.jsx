import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowRight,
  HiAcademicCap,
  HiBriefcase,
  HiBookOpen,
  HiBuildingOffice2,
  HiCamera,
  HiCheckCircle,
  HiClock,
  HiCodeBracket,
  HiCpuChip,
  HiRadio,
  HiServerStack,
  HiUsers,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';

const certifications = [
  'CompTIA: A+, Network+, Security+, Data+, Linux+, Server+, PenTest+, CySA+, Cloud+, CASP+',
  'Cisco: CCNA, CCNP, CCIE',
  'Security: CEH, CISA, Security+',
  'Microsoft: Windows Certified System Administrator',
  'Linux: Red Hat Enterprise Linux',
  'Database: OCA, OCP, MySQL, SQL',
  'Data Science, Data Engineering, Analytics, Business Intelligence, Data Governance',
];

const programs = [
  {
    title: 'Software Development',
    description:
      'Build modern web applications and mobile applications with industry-standard frameworks.',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Developer working with code on computer screens',
    Icon: HiCodeBracket,
    topics: [
      'React & Next.js',
      'Node.js Backend',
      'Database Design',
      'PHP',
      'Windows Server',
      'Machine Learning',
      'Blockchain',
      'Mobile Development',
      'Web Hosting',
    ],
  },
  {
    title: 'Networking & Internet Technology',
    description:
      'Master network infrastructure, security protocols, and system administration.',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Rows of servers in a modern data center',
    Icon: HiServerStack,
    topics: [
      'Cybersecurity',
      'Zero Client',
      'Database CCTV',
      'Network installation and configuration',
      'Routing and switching',
      'Internet of Things (IoT)',
    ],
  },
  {
    title: 'Computer Systems & Architecture',
    description:
      'Learn hardware repair, maintenance, and practical technical support skills.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Computer circuit board and electronic components',
    Icon: HiCpuChip,
    topics: [
      'Hardware Repair',
      'Troubleshooting',
      'Technical Support',
      'Embedded Systems and Hardware',
      'Electrical Installation',
      'SolidWorks',
      'Hobby Projects',
      'PCB Design',
      'Enclosure Design',
      '3D Printing',
      'C and C++ Programming',
      'Computer Refurbishment',
    ],
  },
  {
    title: 'Multimedia Production',
    description:
      'Create stunning visuals with professional editing and design software.',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Video production equipment in a studio',
    Icon: HiCamera,
    topics: [
      'Graphic Design',
      'Photography',
      'Video Graphics',
      'Sound',
      'Lighting',
      'Video Editing',
      '2D Animations',
      '3D Animations',
    ],
  },
  {
    title: 'Electronics & Telecommunications',
    description:
      'Explore IoT, embedded systems, and electronic circuit design.',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Hands-on electronics and technology work',
    Icon: HiRadio,
    topics: ['Arduino & Raspberry Pi', 'Sensor Integration', 'Automation'],
  },
  {
    title: 'Accounting',
    description:
      'Develop essential business and project management capabilities.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Accounting documents and calculator on a desk',
    Icon: HiBriefcase,
    topics: [
      'QuickBooks',
      'SAGE 100',
      'Excel for Accountants',
      'Preparation for Cash Budget',
      'Payroll',
      'FIFO & LIFO',
    ],
  },
  {
    title: 'Electrical Technology',
    description:
      'Installation and maintenance: Set up and repair wiring systems, circuit boards, and electrical components.',
    image:
      'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Electrician working on an electrical control panel',
    Icon: HiWrenchScrewdriver,
    topics: ['Electric Voltage Systems', 'Circuit Boards'],
  },
];

const featuredCourses = [
  {
    category: 'Software Development',
    title: 'NoSQL Database Development with MongoDB',
    description:
      'Learn MongoDB by building a TVET school database: install tools, design collections, and work with data.',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Database servers in a technology environment',
    level: 'L5',
    lessons: '33 lessons',
    duration: '10h 55m',
    learners: '43 learners',
  },
  {
    category: 'Software Development',
    title: 'Practical Backend Development with Node.js, Express & MySQL',
    description:
      'Build a production-ready Student Management API from scratch with practical backend skills.',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Software code on a computer screen',
    level: 'L5',
    lessons: '65 lessons',
    duration: '33h',
    learners: '52 learners',
  },
  {
    category: 'Digital Skills',
    title: 'Digital Literacy Essentials',
    description:
      'Build the everyday digital skills you need to use computers and the internet confidently.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Learner using digital technology',
    level: 'L3',
    lessons: '25 lessons',
    duration: '7h 35m',
    learners: '32 learners',
  },
  {
    category: 'Web Development',
    title: 'Introduction to Web Development',
    description:
      'A quick introduction to HTML, CSS, and how the web works.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Laptop displaying a web development workspace',
    level: 'L3',
    lessons: '4 lessons',
    duration: '45 min',
    learners: '72 learners',
  },
];

export default function InternshipProgram() {
  useEffect(() => {
    document.title = 'Professional Certifications | ILPHOTEX LTD';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        'Explore professional certifications in technology, security, networking, Linux, databases, data science, and analytics.'
      );
    }
  }, []);

  return (
    <section className="bg-[#F8FAFC]">
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#082B45] via-[#0A4775] to-[#0879C9]">
        <div className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-sky-300/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[500px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-10 lg:py-16">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-100">
              <HiBuildingOffice2 size={16} className="text-sky-300" />
              ILPHOTEX LTD · KIGALI, RWANDA
            </span>
            <h1 className="mt-6 max-w-xl text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl">
              Professional
              <br />
              Certifications
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/90 sm:text-lg">
              Build recognized technology credentials, strengthen your skills,
              and take the next step in your professional journey.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#certifications"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0879C9] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/15 transition hover:bg-[#0A8BE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082B45]"
              >
                Explore Certifications <HiArrowRight size={17} />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.08] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082B45]"
              >
                Talk to ILPHOTEX
              </Link>
            </div>
          </div>

          <div className="relative rounded-[30px] border border-white/20 bg-white/[0.08] p-3 shadow-2xl shadow-black/25">
            <div className="relative h-[300px] overflow-hidden rounded-[22px] sm:h-[360px] lg:h-[390px]">
              <img
                src="/sepa.jpg"
                alt="Technology academy students and mentors at a professional event"
                className="h-full w-full object-cover object-center"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082B45]/75 via-transparent to-[#082B45]/10" />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-[#0A4775]/90 p-4 text-white shadow-xl backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5 sm:p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-200">
                  Our Certification Pathways
                </p>
                <p className="mt-2 text-base font-bold leading-6 sm:text-lg">
                  Learn practical skills. Earn credentials. Grow your career.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative h-12 bg-[#F8FAFC]" aria-hidden="true">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="certification-divider" x1="0" x2="1">
              <stop offset="0%" stopColor="#082B45" />
              <stop offset="100%" stopColor="#0879C9" />
            </linearGradient>
          </defs>
          <path
            d="M0 0H1440V20C1320 22 1270 34 1135 27C1000 20 930 18 790 25C645 32 570 20 430 25C280 31 160 38 0 23Z"
            fill="url(#certification-divider)"
          />
          <path
            d="M0 43C210 43 340 42 500 43C690 44 820 42 1010 43C1180 44 1320 42 1440 43"
            fill="none"
            stroke="#93C5FD"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div
        id="certifications"
        className="scroll-mt-24 bg-[#F1F5FF] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl rounded-[24px] border border-[#244BCB] bg-[#244BCB] p-6 shadow-[0_16px_45px_rgba(36,75,203,0.2)] sm:p-8">
            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              Professional Development
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Explore Our Certifications
            </h2>
            <p className="mt-3 text-base leading-7 text-blue-50">
              Globally recognized certifications to validate your expertise and
              advance your career in technology.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {certifications.map((certification) => (
              <li
                key={certification}
                className="flex items-start gap-3 rounded-2xl border border-[#DCE7FA] bg-white p-5 text-sm leading-6 text-slate-600 shadow-sm"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E7EEFF] text-[#244BCB]">
                  <HiCheckCircle size={16} />
                </span>
                <span>{certification}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0879C9] transition hover:text-[#12004A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0879C9] focus-visible:ring-offset-2"
          >
            Learn More <HiArrowRight size={17} />
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-[#0879C9]/20 bg-[#0879C9]/10 px-4 py-2 text-sm font-semibold text-[#0879C9]">
              RTB TVET Curriculum
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#12004A] sm:text-4xl">
              Our Programs
            </h2>
            <p className="mt-2 text-lg leading-7 text-slate-600">
              Comprehensive programs designed to launch your tech career
            </p>

            <div className="mt-6 rounded-2xl border border-[#0879C9]/15 bg-[#F4F8FD] p-5 sm:p-6">
              <h3 className="font-bold text-[#12004A]">
                Rwanda TVET Board Accredited Programs
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                All our programs follow the RTB (Rwanda TVET Board) curriculum
                standards with internship opportunities available for each
                specialization.
              </p>
            </div>
            <p className="mt-5 text-sm font-medium text-slate-500">
              Hands-on experience in real-world projects
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
            {programs.map(({ title, description, image, imageAlt, Icon, topics }) => (
              <article
                key={title}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#12004A]/10"
              >
                <div className="relative h-48 shrink-0 overflow-hidden sm:h-52">
                  <img
                    src={image}
                    alt={imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12004A]/45 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-xl bg-[#0879C9] text-white shadow-lg">
                    <Icon size={22} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-bold leading-snug text-[#12004A]">
                    {title}
                  </h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                    {description}
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0879C9]">
                      RTB Curriculum Levels
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {['Level 3', 'Level 4', 'Level 5'].map((level) => (
                        <span
                          key={level}
                          className="rounded-full bg-[#E8F1FC] px-3 py-1 text-xs font-semibold text-[#1554A6]"
                        >
                          {level}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2 text-sm leading-5 text-slate-600"
                      >
                        <HiCheckCircle
                          className="mt-0.5 shrink-0 text-[#0879C9]"
                          size={16}
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-xl border border-[#0879C9]/15 bg-[#F4F8FD] px-4 py-3 text-sm font-semibold text-[#12004A]">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#0879C9]" />
                    Internship Available
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0879C9] transition hover:text-[#12004A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0879C9] focus-visible:ring-offset-2"
                    >
                      Learn More <HiArrowRight size={16} />
                    </Link>
                    <Link
                      to="/academy/apply"
                      className="rounded-full bg-[#0879C9] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1554A6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0879C9] focus-visible:ring-offset-2"
                    >
                      Register
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-5 rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
            <div>
              <h3 className="text-lg font-bold text-[#12004A]">
                Ready to start your tech journey?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Join thousands of successful graduates
              </p>
            </div>
            <Link
              to="/academy/apply"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0879C9] px-7 py-3.5 font-bold text-white transition hover:bg-[#1554A6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0879C9] focus-visible:ring-offset-2"
            >
              Apply Now <HiArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-[#F8FAFC] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#12004A]/15 bg-[#12004A]/5 px-4 py-2 text-sm font-semibold text-[#12004A]">
              <HiBookOpen size={17} />
              EdTech Academy
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#12004A] sm:text-4xl">
              Featured Online Courses
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg">
              Practical, hands-on courses by EdTech trainers: Software
              Development, Networking, Multimedia and more. Learn online with
              video lessons, quizzes and certificates.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featuredCourses.map((course) => (
              <article
                key={course.title}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#12004A]/10"
              >
                <div className="relative h-44 overflow-hidden bg-[#12004A]">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12004A]/70 via-[#12004A]/10 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0879C9] px-3 py-1 text-xs font-bold text-white">
                    Featured
                  </span>
                  <span className="absolute left-[5.7rem] top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                    Free
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#12004A]/80 px-2.5 py-1 text-xs font-bold text-white">
                    {course.level}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#12004A]">
                    <HiAcademicCap size={14} className="text-[#0879C9]" />
                    Certificate
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#1554A6]">
                    {course.category}
                  </p>
                  <h3 className="mt-2 text-base font-bold leading-6 text-[#12004A]">
                    {course.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                    {course.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <HiBookOpen size={15} /> {course.lessons}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <HiClock size={15} /> {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <HiUsers size={15} /> {course.learners}
                    </span>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-500">
                        Price
                      </span>
                      <span className="text-lg font-extrabold text-emerald-600">
                        Free
                      </span>
                    </div>
                    <Link
                      to="/ict/ict-training"
                      className="inline-flex items-center gap-2 rounded-full bg-[#12004A] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0879C9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0879C9] focus-visible:ring-offset-2"
                    >
                      View course <HiArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/ict/ict-training"
              className="inline-flex items-center gap-3 rounded-full bg-[#12004A] px-7 py-4 font-bold text-white transition hover:bg-[#0879C9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0879C9] focus-visible:ring-offset-2"
            >
              <HiAcademicCap size={19} />
              View all courses
              <HiArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
