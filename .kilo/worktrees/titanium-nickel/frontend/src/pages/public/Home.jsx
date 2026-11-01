import { Link } from 'react-router-dom';
import { HiArrowLongRight, HiCheckCircle } from 'react-icons/hi2';
import { FaSchool, FaLaptopCode, FaBus, FaBriefcase } from 'react-icons/fa';

const departments = [
  { icon: FaSchool, title: 'Education', desc: 'School systems, uniforms, books, printing, training', color: 'bg-[#173A9B]', path: '/services#education' },
  { icon: FaLaptopCode, title: 'ICT Solutions', desc: 'Web, software, mobile apps, networking, CCTV, hosting', color: 'bg-[#0879C9]', path: '/services#ict' },
  { icon: FaBus, title: 'Transport', desc: 'School transport, hire, delivery, logistics, tours', color: 'bg-[#2563EB]', path: '/services#transport' },
  { icon: FaBriefcase, title: 'Business', desc: 'Marketing, branding, consultancy, training', color: 'bg-[#4338CA]', path: '/services#business' },
];

const features = [
  'Professional & Reliable Service',
  'Experienced Technical Team',
  'Customer-Focused Solutions',
  'Timely Project Delivery',
  'Competitive Pricing',
  '24/7 Support Available',
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#12004A] py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Innovate • Connect • <span className="text-[#0879C9]">Grow</span>
          </h1>
          <p className="text-slate-200 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Quality services, reliable solutions, and professional support
            for Education, ICT, Transport, and Business sectors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/quote" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0879C9] px-8 py-4 text-white font-semibold hover:bg-[#0879C9]/90 transition-colors">
              Request a Service <HiArrowLongRight size={20} />
            </Link>
            <Link to="/services" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 text-[#12004A] font-semibold hover:bg-slate-100 transition-colors">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-[#F5F7FB]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-[#E2E8F0]">
                <HiCheckCircle size={24} className="text-[#16A34A] shrink-0" />
                <span className="text-[#172033] font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#12004A] mb-4">Our Departments</h2>
            <p className="text-[#64748B] text-lg max-w-xl mx-auto">
              Four specialized divisions delivering comprehensive solutions across Rwanda.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept) => {
              const Icon = dept.icon;
              return (
                <Link
                  key={dept.title}
                  to={dept.path}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all group"
                >
                  <div className={`mb-4 h-14 w-14 rounded-xl ${dept.color} text-white grid place-items-center group-hover:scale-110 transition-transform`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[#12004A] mb-2">{dept.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{dept.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[#173A9B] font-semibold text-sm group-hover:gap-2 transition-all">
                    Learn More <HiArrowLongRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#F5F7FB]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#12004A] mb-4">Ready to Get Started?</h2>
          <p className="text-[#64748B] text-lg mb-8">
            Request a free quotation today and let our team provide the best solution for your needs.
          </p>
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-lg bg-[#173A9B] px-8 py-4 text-white font-semibold hover:bg-[#173A9B]/90 transition-colors">
            Get a Free Quote <HiArrowLongRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}

