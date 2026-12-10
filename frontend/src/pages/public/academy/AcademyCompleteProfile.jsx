import { Link, useOutletContext } from 'react-router-dom';
import { HiArrowRight, HiCheckCircle, HiInformationCircle } from 'react-icons/hi2';

const profileFields = [
  ['First name', 'first_name'],
  ['Last name', 'last_name'],
  ['Username', 'username'],
  ['Email', 'email'],
  ['Phone', 'phone'],
  ['Academic level', 'academic_level'],
  ['Specialization', 'specialization'],
  ['Institution', 'institution_name'],
  ['Campus', 'campus'],
  ['Start date', 'start_date'],
  ['End date', 'end_date'],
  ['Guardian contact', 'guardian_contact'],
];

export default function AcademyCompleteProfile() {
  const { application } = useOutletContext();
  const completed = profileFields.filter(([, key]) => Boolean(application[key])).length;
  const percentage = Math.round((completed / profileFields.length) * 100);

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#0879C9]">Account details</p>
        <h2 className="mt-1 text-3xl font-extrabold text-[#12004A]">Complete profile</h2>
        <p className="mt-2 text-[#64748B]">Review the information you submitted with your Academy application.</p>
      </header>

      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-[#172033]">Profile information</h3>
            <p className="mt-1 text-sm text-[#64748B]">{completed} of {profileFields.length} information fields provided</p>
          </div>
          <span className="text-lg font-extrabold text-[#173A9B]">{percentage}%</span>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#E2E8F0]">
          <div className="h-full rounded-full bg-[#173A9B]" style={{ width: `${percentage}%` }} />
        </div>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          {profileFields.map(([label, key]) => {
            const value = application[key];
            return (
              <div key={key} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-[#64748B]">{label}</dt>
                <dd className={`mt-1 flex items-center gap-2 text-sm font-semibold ${value ? 'text-[#172033]' : 'text-[#64748B]'}`}>
                  {value || 'Not provided'}
                  {value && <HiCheckCircle className="shrink-0 text-[#16A34A]" />}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <aside className="mt-5 flex items-start gap-3 rounded-2xl border border-[#BFDBFE] bg-[#EAF5FF] p-5 text-sm leading-6 text-[#173A9B]">
        <HiInformationCircle className="mt-0.5 shrink-0" size={20} />
        <p>Profile details are currently read-only in the portal. If you need to correct information, contact the Academy team so they can update your application.</p>
      </aside>

      <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#173A9B] px-4 py-3 font-bold text-white hover:bg-[#12004A]">
        Contact ILPHOTEX <HiArrowRight />
      </Link>
    </div>
  );
}
