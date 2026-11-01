import { Link } from 'react-router-dom';
import { HiArrowLongRight } from 'react-icons/hi2';
import { serviceCategories, featuredImages } from '../../data/servicesData';

export default function DiscoverMore() {
  return (
    <div className="bg-[#F5F7FB]">
      {/* Header */}
      <section className="bg-[#12004A] py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Discover More</h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            Explore our complete catalog of services across all departments.
          </p>
        </div>
      </section>

      {/* Featured Images */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredImages.map((img, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm"
              >
                <img
                  src={img}
                  alt={`Featured ${index + 1}`}
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    e.target.src = '/placeholder.svg';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Services */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#12004A] text-center mb-12">All Services</h2>
          <div className="grid grid-cols-1 gap-12">
            {serviceCategories.map((category) => {
              const CatIcon = category.icon;
              return (
                <div key={category.id} id={category.slug} className="scroll-mt-24">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`h-12 w-12 rounded-xl ${category.color} text-white grid place-items-center`}>
                      <CatIcon size={22} />
                    </div>
                    <h3 className="text-2xl font-bold text-[#12004A]">{category.title}</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {category.items.map((service) => {
                      const ServiceIcon = service.icon;
                      return (
                        <Link
                          key={service.path}
                          to={service.path}
                          className="rounded-2xl border border-[#E2E8F0] bg-[#F5F7FB] p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group text-center"
                        >
                          <div className="mb-3 h-12 w-12 rounded-xl bg-white text-[#0879C9] grid place-items-center mx-auto group-hover:scale-110 transition-transform">
                            <ServiceIcon size={20} />
                          </div>
                          <h4 className="text-lg font-bold text-[#12004A] mb-2 group-hover:text-[#FF6B00] transition-colors">
                            {service.name}
                          </h4>
                          <p className="text-[#64748B] text-xs">
                            Professional {service.name.toLowerCase()} solutions tailored to your needs.
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-[#F5F7FB]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#12004A] mb-4">Need a Custom Solution?</h2>
          <p className="text-[#64748B] mb-8">
            Contact us for a tailored quotation based on your specific requirements.
          </p>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 rounded-lg bg-[#4917ec] px-8 py-4 text-white font-semibold hover:bg-[#4917ec]/90 transition-colors lowercase"
          >
            Request a Quote <HiArrowLongRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
