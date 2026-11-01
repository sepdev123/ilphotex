import { Link } from 'react-router-dom';
import { HiArrowLongRight } from 'react-icons/hi2';
import { serviceCategories } from '../../data/servicesData';

const featuredCategories = serviceCategories.filter((cat) => cat.id !== 'business');

export default function Services() {
  return (
    <div className="bg-[#F5F7FB]">
      {/* Header */}
      <section className="bg-[#12004A] py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            Comprehensive solutions across Education, ICT, and Transport departments.
          </p>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          {featuredCategories.map((category) => {
            const CatIcon = category.icon;
            return (
              <div
                key={category.id}
                id={category.slug}
                className="scroll-mt-20 rounded-2xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`h-14 w-14 rounded-xl ${category.color} text-white grid place-items-center`}>
                        <CatIcon size={24} />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-[#12004A]">{category.title}</h2>
                    </div>
                    <p className="text-[#64748B] leading-relaxed mb-6">{category.description}</p>
                    <Link
                      to={category.items[0].path}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#4917ec] px-6 py-3 text-white font-semibold hover:bg-[#4917ec]/90 transition-colors w-fit lowercase"
                    >
                      View More <HiArrowLongRight size={20} />
                    </Link>
                  </div>
                  <div className="relative">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/placeholder.svg';
                      }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-[#12004A]/70 via-transparent to-transparent`}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Discover More CTA */}
      <section className="py-16 px-6 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#12004A] mb-4">Discover All Services</h2>
          <p className="text-[#64748B] mb-8">
            Browse our complete catalog of services across all departments to find
            the perfect solution for your needs.
          </p>
          <Link
            to="/discover-more"
            className="inline-flex items-center gap-2 rounded-lg bg-[#4917ec] px-8 py-4 text-white font-semibold hover:bg-[#4917ec]/90 transition-colors lowercase"
          >
            Discover More <HiArrowLongRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
