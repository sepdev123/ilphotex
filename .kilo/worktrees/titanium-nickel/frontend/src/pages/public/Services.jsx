import { Link } from 'react-router-dom';
import { HiArrowLongRight } from 'react-icons/hi2';
import { FaSchool, FaLaptopCode, FaBus, FaBriefcase, FaBook, FaPrint, FaChalkboardTeacher, FaGlobe, FaMobileAlt, FaNetworkWired, FaServer, FaShieldAlt, FaTruck, FaRoute, FaMapMarkedAlt, FaChartLine, FaBullhorn, FaPaintBrush, FaHandshake } from 'react-icons/fa';

const departments = [
  {
    id: 'education',
    icon: FaSchool,
    title: 'Education',
    color: 'bg-[#173A9B]',
    services: [
      { icon: FaSchool, name: 'School Management Systems' },
      { icon: FaBook, name: 'Books & Learning Materials' },
      { icon: FaPrint, name: 'Printing Services' },
      { icon: FaChalkboardTeacher, name: 'Training & Workshops' },
    ],
  },
  {
    id: 'ict',
    icon: FaLaptopCode,
    title: 'ICT Solutions',
    color: 'bg-[#0879C9]',
    services: [
      { icon: FaGlobe, name: 'Web Development & Hosting' },
      { icon: FaMobileAlt, name: 'Mobile App Development' },
      { icon: FaNetworkWired, name: 'Networking & CCTV' },
      { icon: FaServer, name: 'Cloud & Server Solutions' },
      { icon: FaShieldAlt, name: 'Cybersecurity Services' },
    ],
  },
  {
    id: 'transport',
    icon: FaBus,
    title: 'Transport',
    color: 'bg-[#2563EB]',
    services: [
      { icon: FaBus, name: 'School Transport Services' },
      { icon: FaTruck, name: 'Delivery & Logistics' },
      { icon: FaRoute, name: 'Tour & Travel Services' },
      { icon: FaMapMarkedAlt, name: 'Vehicle Hire' },
    ],
  },
  {
    id: 'business',
    icon: FaBriefcase,
    title: 'Business',
    color: 'bg-[#4338CA]',
    services: [
      { icon: FaChartLine, name: 'Business Consultancy' },
      { icon: FaBullhorn, name: 'Marketing & Advertising' },
      { icon: FaPaintBrush, name: 'Branding & Design' },
      { icon: FaHandshake, name: 'Corporate Training' },
    ],
  },
];

export default function Services() {
  return (
    <div className="bg-[#F5F7FB]">
      {/* Header */}
      <section className="bg-[#12004A] py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            Comprehensive solutions across four specialized departments.
          </p>
        </div>
      </section>

      {/* Department Sections */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        {departments.map((dept) => {
          const DeptIcon = dept.icon;
          return (
            <section key={dept.id} id={dept.id} className="scroll-mt-20">
              <div className="flex items-center gap-4 mb-8">
                <div className={`h-14 w-14 rounded-xl ${dept.color} text-white grid place-items-center`}>
                  <DeptIcon size={24} />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#12004A]">{dept.title}</h2>
                  <p className="text-[#64748B]">Professional {dept.title.toLowerCase()} solutions</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {dept.services.map((service) => {
                  const ServiceIcon = service.icon;
                  return (
                    <div key={service.name} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all group">
                      <div className={`mb-4 h-12 w-12 rounded-xl ${dept.color} text-white grid place-items-center group-hover:scale-110 transition-transform`}>
                        <ServiceIcon size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-[#12004A] mb-2">{service.name}</h3>
                      <p className="text-[#64748B] text-sm">Professional {service.name.toLowerCase()} solutions tailored to your needs.</p>
                      <Link to="/quote" className="mt-4 inline-flex items-center gap-1 text-[#173A9B] font-semibold text-sm group-hover:gap-2 transition-all">
                        Request Quote <HiArrowLongRight size={16} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA */}
      <section className="py-16 px-6 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#12004A] mb-4">Need a Custom Solution?</h2>
          <p className="text-[#64748B] mb-8">Contact us for a tailored quotation based on your specific requirements.</p>
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-lg bg-[#173A9B] px-8 py-4 text-white font-semibold hover:bg-[#173A9B]/90 transition-colors">
            Request a Quote <HiArrowLongRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}

