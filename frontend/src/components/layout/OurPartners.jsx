const partners = [
  { name: 'Rwanda Basic Education Board (REB)', logo: '/partners/reb-rwanda.png' },
  { name: 'Rwanda Coding Academy', logo: '/partners/rwanda-coding-academy.png' },
  { name: 'RICTA', logo: '/partners/ricta.png' },
  { name: 'Rwanda Space Agency (RSA)', logo: '/partners/rwanda-space-agency.png' },
  { name: 'Ministry of ICT and Innovation (MINICT)', logo: '/partners/minict-rwanda.png' },
  { name: 'GSMA', logo: '/partners/gsma.png' },
];

export default function OurPartners() {
  return (
    <section aria-labelledby="our-partners-title" className="relative overflow-hidden bg-[#101D49] px-5 py-14 text-white sm:px-8 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#91A9D8_0.7px,transparent_0.7px)] [background-size:18px_18px]" />
      <div className="relative mx-auto max-w-7xl">
        <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
          Trusted Partners
        </span>
        <div className="mt-4 max-w-3xl">
          <h2 id="our-partners-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Our Partners
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100/75 sm:text-base">
            Organizations we work with across education and technology.
          </p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <article key={partner.name} className="flex min-h-28 items-center gap-4 rounded-xl border border-white/10 bg-white/10 p-4 transition hover:bg-white/[.14] sm:p-5">
              <div className="grid h-16 w-24 shrink-0 place-items-center rounded-lg bg-white p-2 sm:h-20 sm:w-32">
                <img src={partner.logo} alt={`${partner.name} logo`} loading="lazy" className="max-h-full max-w-full object-contain" />
              </div>
              <h3 className="text-sm font-bold leading-5 text-white sm:text-base">{partner.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
