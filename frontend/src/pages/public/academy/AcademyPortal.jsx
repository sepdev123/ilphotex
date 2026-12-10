import { Link, useOutletContext } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowRight,
  HiCalendarDays,
  HiCheckCircle,
  HiClipboardDocumentCheck,
  HiMapPin,
} from 'react-icons/hi2';

const statusCopy = {
  pending: 'Your application has been received and is waiting for review by the Academy team.',
  approved: 'Your application has been approved. The Academy team will contact you with the next steps.',
  rejected: 'Your application was not approved at this time. Contact the Academy team if you need more information.',
};

export default function AcademyPortal() {
  const { application } = useOutletContext();
  const name = application.first_name || 'Student';
  const details = [
    application.first_name,
    application.last_name,
    application.username,
    application.email,
    application.phone,
    application.specialization,
    application.academic_level,
    application.campus,
    application.start_date,
    application.end_date,
  ];
  const profileCompletion = Math.round((details.filter(Boolean).length / details.length) * 100);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-lg font-semibold text-[#172033]">Your profile is {profileCompletion}% complete</p>
            <p className="mt-1 text-sm text-[#64748B]">Review your submitted information and see what details are still missing.</p>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#E2E8F0]">
              <div className="h-full rounded-full bg-[#173A9B]" style={{ width: `${profileCompletion}%` }} />
            </div>
          </div>
          <Link to="/academy/portal/complete-profile" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-5 py-3 font-bold text-white transition hover:bg-[#12004A]">
            View profile <HiArrowRight />
          </Link>
        </div>
      </section>

      <section className="rounded-[26px] bg-gradient-to-r from-[#0B214B] via-[#173A9B] to-[#0879C9] p-6 text-white shadow-lg">
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Welcome, {name}!</h2>
        <p className="mt-2 text-sky-100">Your Academy application and program information are all in one place.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/academy/portal/my-learning" className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/25">
            <HiAcademicCap /> My Learning
          </Link>
          <Link to="/academy/portal/courses" className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/25">
            <HiClipboardDocumentCheck /> Browse programs
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <HiCheckCircle className="mt-1 text-[#173A9B]" size={22} />
          <div>
            <h2 className="text-lg font-bold text-[#172033]">Application status</h2>
            <span className="mt-3 inline-flex rounded-full bg-[#EAF5FF] px-3 py-1.5 text-sm font-bold capitalize text-[#173A9B]">
              {application.status || 'pending'}
            </span>
            <p className="mt-3 text-sm leading-6 text-[#64748B]">
              {statusCopy[application.status] || 'Your application status is being reviewed by the Academy team.'}
            </p>
            {application.review_note && <p className="mt-3 rounded-lg bg-[#F5F7FB] p-3 text-sm text-[#172033]">{application.review_note}</p>}
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <h2 className="font-bold text-[#172033]">Program</h2>
          <p className="mt-3 text-lg font-semibold text-[#173A9B]">{application.specialization || 'Not specified'}</p>
          <p className="mt-1 text-sm text-[#64748B]">{application.academic_level || 'Academic level not specified'}</p>
          {application.institution_name && <p className="mt-2 text-sm text-[#64748B]">{application.institution_name}</p>}
        </section>
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <h2 className="font-bold text-[#172033]">Schedule and campus</h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-[#172033]"><HiCalendarDays className="text-[#173A9B]" />{application.start_date || 'Date TBD'} – {application.end_date || 'Date TBD'}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-[#172033]"><HiMapPin className="text-[#173A9B]" />{application.campus || 'Campus TBD'}</p>
        </section>
      </div>
    </div>
  );
}
