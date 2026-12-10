import { useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { HiArrowRight, HiBookOpen, HiMagnifyingGlass } from 'react-icons/hi2';

const programs = [
  { title: 'Software Development', level: 'Web and software', topics: ['Web application basics', 'Frontend and backend development', 'Database concepts'] },
  { title: 'Networking & Internet Technology', level: 'Networks and systems', topics: ['Network fundamentals', 'Routing and switching', 'System administration'] },
  { title: 'Computer Systems & Architecture', level: 'Computer systems', topics: ['Computer hardware', 'Troubleshooting', 'Technical support'] },
  { title: 'Multimedia Production', level: 'Creative technology', topics: ['Graphic design', 'Photography and video', 'Audio and animation'] },
  { title: 'Electronics & Telecommunications', level: 'Electronics', topics: ['Circuit fundamentals', 'Sensors and microcontrollers', 'Telecommunications'] },
  { title: 'Accounting', level: 'Business systems', topics: ['Spreadsheets', 'Bookkeeping fundamentals', 'Payroll and budgeting'] },
  { title: 'Electrical Technology', level: 'Electrical systems', topics: ['Electrical safety', 'Circuit fundamentals', 'Installation and maintenance'] },
];

export default function AcademyCourses() {
  const { application } = useOutletContext();
  const [search, setSearch] = useState('');
  const filteredPrograms = useMemo(() => {
    const term = search.trim().toLowerCase();
    return programs.filter((program) => `${program.title} ${program.topics.join(' ')}`.toLowerCase().includes(term));
  }, [search]);

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0879C9]">Academy catalog</p>
        <h2 className="mt-1 text-3xl font-extrabold text-[#12004A]">Courses and programs</h2>
        <p className="mt-2 text-[#64748B]">Browse learning areas offered by the Academy. Your application is for {application.specialization || 'an Academy program'}.</p>
      </header>

      <label className="relative mb-5 block">
        <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search programs or topics" className="w-full rounded-xl border border-[#E2E8F0] bg-white py-3 pl-10 pr-4 text-[#172033] outline-none focus:border-[#0879C9]" />
      </label>

      {filteredPrograms.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredPrograms.map((program) => (
            <article key={program.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#EAF5FF] text-[#173A9B]"><HiBookOpen size={22} /></span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#0879C9]">{program.level}</p>
              <h3 className="mt-1 text-lg font-bold text-[#172033]">{program.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-[#64748B]">
                {program.topics.map((topic) => <li key={topic}>• {topic}</li>)}
              </ul>
              <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs leading-5 text-[#64748B]">Program information only. Course lessons and enrollment are provided by the Academy team.</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-[#E2E8F0] bg-white p-8 text-center text-[#64748B]">No programs match “{search}”. Try another search.</p>
      )}

      <Link to="/academy/internship-program" className="mt-6 inline-flex items-center gap-2 font-bold text-[#173A9B] hover:underline">
        Read more about the internship program <HiArrowRight />
      </Link>
    </div>
  );
}
