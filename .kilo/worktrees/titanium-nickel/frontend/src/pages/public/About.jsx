import { HiCheckCircle, HiLightBulb, HiUsers, HiGlobeEuropeAfrica } from 'react-icons/hi2';

const values = [
  { icon: HiLightBulb, title: 'Innovation', desc: 'Embracing modern technology to deliver cutting-edge solutions.' },
  { icon: HiUsers, title: 'Customer Focus', desc: 'Putting our clients at the center of everything we do.' },
  { icon: HiGlobeEuropeAfrica, title: 'Reliability', desc: 'Consistent, dependable service you can count on.' },
  { icon: HiCheckCircle, title: 'Quality', desc: 'Delivering excellence in every project we undertake.' },
];

export default function About() {
  return (
    <div className="bg-[#F5F7FB]">
      {/* Header */}
      <section className="bg-[#12004A] py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About ILPHOTEX</h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            A leading Rwandan company delivering quality services across Education, ICT, Transport, and Business.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#12004A] mb-6">Our Story</h2>
            <p className="text-[#64748B] leading-relaxed mb-4">
              ILPHOTEX LTD was founded with a vision to provide comprehensive, technology-driven
              solutions to businesses and institutions across Rwanda. We combine expertise in
              Education, ICT, Transport, and Business services to deliver integrated solutions
              that help our clients grow.
            </p>
            <p className="text-[#64748B] leading-relaxed">
              Our team of experienced professionals is committed to innovation, quality, and
              customer satisfaction. We believe in building long-term partnerships with our
              clients by understanding their unique needs and delivering tailored solutions.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4">
                <p className="text-3xl font-bold text-[#12004A]">50+</p>
                <p className="text-[#64748B] text-sm mt-1">Clients Served</p>
              </div>
              <div className="text-center p-4">
                <p className="text-3xl font-bold text-[#12004A]">100+</p>
                <p className="text-[#64748B] text-sm mt-1">Projects Done</p>
              </div>
              <div className="text-center p-4">
                <p className="text-3xl font-bold text-[#12004A]">4</p>
                <p className="text-[#64748B] text-sm mt-1">Departments</p>
              </div>
              <div className="text-center p-4">
                <p className="text-3xl font-bold text-[#12004A]">24/7</p>
                <p className="text-[#64748B] text-sm mt-1">Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#12004A] text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="rounded-2xl border border-[#E2E8F0] bg-[#F5F7FB] p-6 text-center">
                  <div className="h-14 w-14 rounded-xl bg-[#0879C9] text-white grid place-items-center mx-auto mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#12004A] mb-2">{value.title}</h3>
                  <p className="text-[#64748B] text-sm">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#12004A] rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-slate-200 leading-relaxed">
              To deliver innovative, reliable, and high-quality services that empower
              businesses and institutions to achieve their goals through technology
              and professional expertise.
            </p>
          </div>
          <div className="bg-[#0879C9] rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-slate-200 leading-relaxed">
              To be the leading provider of integrated solutions in Rwanda, recognized
              for excellence, innovation, and customer satisfaction across all our
              service departments.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
