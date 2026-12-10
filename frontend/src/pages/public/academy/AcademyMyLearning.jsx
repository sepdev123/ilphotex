import { Link, useOutletContext } from 'react-router-dom';
import { HiAcademicCap, HiArrowRight, HiCalendarDays, HiCheckCircle, HiClock } from 'react-icons/hi2';

export default function AcademyMyLearning() {
  const { application } = useOutletContext();
  const approved = application.status === 'approved';

  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0879C9]">Student space</p>
        <h2 className="mt-1 text-3xl font-extrabold text-[#12004A]">My Learning</h2>
        <p className="mt-2 text-[#64748B]">Follow your Academy program and learning progress.</p>
      </header>

      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#EAF5FF] text-[#173A9B]"><HiAcademicCap size={25} /></span>
            <div>
              <h3 className="text-xl font-bold text-[#172033]">{application.specialization || 'Academy program'}</h3>
              <p className="mt-1 text-sm text-[#64748B]">{application.academic_level || 'Academic level not specified'}</p>
            </div>
          </div>
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${approved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
            {approved ? <HiCheckCircle /> : <HiClock />}
            {approved ? 'Application approved' : `Application ${application.status || 'pending'}`}
          </span>
        </div>
        <div className="mt-6 grid gap-4 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2">
          <p className="flex items-center gap-2 text-sm text-[#475569]"><HiCalendarDays className="text-[#173A9B]" />{application.start_date || 'Start date TBD'} – {application.end_date || 'End date TBD'}</p>
          <p className="text-sm text-[#475569]">Campus: {application.campus || 'To be confirmed'}</p>
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-dashed border-[#94A3B8] bg-white p-6">
        <h3 className="text-lg font-bold text-[#172033]">Courses and lessons</h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#64748B]">
          {approved
            ? 'Your application is approved. Course lessons will appear here when the Academy team assigns them to your account.'
            : 'Your learning space is ready. Course lessons will appear here after your application is approved and courses are assigned.'}
        </p>
        <Link to="/academy/portal/courses" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#173A9B] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#12004A]">
          Explore Academy programs <HiArrowRight />
        </Link>
      </section>
    </div>
  );
}
