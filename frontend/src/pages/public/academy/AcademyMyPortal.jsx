import { useOutletContext } from 'react-router-dom';
import { HiCalendarDays, HiCheckCircle, HiMapPin, HiUserCircle } from 'react-icons/hi2';

const statusStyles = {
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
};

export default function AcademyMyPortal() {
  const { application } = useOutletContext();

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0879C9]">My account</p>
        <h2 className="mt-1 text-3xl font-extrabold text-[#12004A]">My Portal</h2>
        <p className="mt-2 text-[#64748B]">Your application status and Academy program details.</p>
      </header>

      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HiUserCircle className="text-[#173A9B]" size={42} />
            <div>
              <h3 className="text-xl font-bold text-[#172033]">{application.first_name} {application.last_name}</h3>
              <p className="text-sm text-[#64748B]">@{application.username}</p>
            </div>
          </div>
          <span className={`inline-flex rounded-full px-4 py-2 text-sm font-bold capitalize ${statusStyles[application.status] || statusStyles.pending}`}>
            {application.status || 'pending'}
          </span>
        </div>
        <p className="mt-5 rounded-xl bg-[#F5F7FB] p-4 text-sm leading-6 text-[#475569]">
          {application.status === 'approved' && 'Your application has been approved. The Academy team will contact you with the next steps.'}
          {application.status === 'pending' && 'Your application has been received and is waiting for review by the Academy team.'}
          {application.status === 'rejected' && 'Your application was not approved at this time. Contact the Academy team if you need more information.'}
        </p>
        {application.review_note && <p className="mt-3 border-l-4 border-[#0879C9] bg-[#EAF5FF] p-4 text-sm text-[#172033]"><strong>Review note:</strong> {application.review_note}</p>}
      </section>

      <section className="mt-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-[#172033]">Program details</h3>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><dt className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Specialization</dt><dd className="mt-1 font-semibold text-[#172033]">{application.specialization || 'Not provided'}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Academic level</dt><dd className="mt-1 font-semibold text-[#172033]">{application.academic_level || 'Not provided'}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Institution</dt><dd className="mt-1 font-semibold text-[#172033]">{application.institution_name || 'Not provided'}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Application type</dt><dd className="mt-1 capitalize font-semibold text-[#172033]">{application.application_type || 'individual'}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Schedule</dt><dd className="mt-1 flex items-center gap-2 font-semibold text-[#172033]"><HiCalendarDays className="text-[#173A9B]" />{application.start_date || 'TBD'} – {application.end_date || 'TBD'}</dd></div>
          <div><dt className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Campus</dt><dd className="mt-1 flex items-center gap-2 font-semibold text-[#172033]"><HiMapPin className="text-[#173A9B]" />{application.campus || 'TBD'}</dd></div>
        </dl>
        {application.created_at && <p className="mt-5 flex items-center gap-2 border-t border-[#E2E8F0] pt-4 text-sm text-[#64748B]"><HiCheckCircle className="text-[#16A34A]" />Application submitted {new Date(application.created_at).toLocaleDateString()}</p>}
      </section>
    </div>
  );
}
