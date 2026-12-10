import { HiEnvelope, HiPhone } from 'react-icons/hi2';

const contactPhones = [{ display: '0785635329', dial: '+250785635329' }];

export default function ContactBar() {
  return (
    <div className="bg-[#0879C9] text-white">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-x-5 gap-y-2 px-5 py-2 text-xs font-semibold sm:px-8 lg:px-10">
        {contactPhones.map(({ display, dial }) => (
          <a
            key={dial}
            href={`tel:${dial}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <HiPhone size={13} aria-hidden="true" />
            {display}
          </a>
        ))}
        <a
          href="mailto:ilphotechltd@gmail.com"
          className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <HiEnvelope size={14} aria-hidden="true" />
          ilphotechltd@gmail.com
        </a>
      </div>
    </div>
  );
}
