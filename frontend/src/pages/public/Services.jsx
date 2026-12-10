import { Link, Navigate, useParams } from 'react-router-dom';
import { HiArrowLongRight, HiChevronLeft } from 'react-icons/hi2';
import { featuredServices, serviceCategories } from '../../data/servicesData';
import ServiceCategoryCard from '../../components/ui/ServiceCategoryCard';

const numberBadgeColors = [
  'bg-[#F36F52]',
  'bg-[#18866A]',
  'bg-[#F4B400]',
  'bg-[#A64DF0]',
  'bg-[#E63E91]',
  'bg-[#EF4444]',
];

export default function Services() {
  const { categorySlug } = useParams();
  const category = categorySlug ? serviceCategories.find((item) => item.slug === categorySlug) : null;
  if (categorySlug && !category) return <Navigate to="/services" replace />;

  return (
    <div className={category ? 'min-h-full bg-[linear-gradient(120deg,#1E3A8A_0%,#1E40AF_55%,#1D4ED8_100%)] text-white' : 'bg-[#F5F7FB]'}>
      <section className={`${category ? 'bg-transparent' : 'bg-[#12004A]'} px-6 py-16`}>
        <div className="max-w-7xl mx-auto text-center">
          {category && (
            <Link to="/services" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-100 transition hover:text-white">
              <HiChevronLeft size={18} /> All services
            </Link>
          )}
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{category ? category.title : 'Our Services'}</h1>
          <p className={`${category ? 'text-blue-100' : 'text-slate-200'} mx-auto max-w-2xl text-lg`}>
            {category
              ? category.description
              : 'Explore our complete range of services across Education, ICT, Transport, and Business.'}
          </p>
        </div>
      </section>

      <section className={`px-6 ${category ? 'pb-16 pt-2' : 'py-14'}`}>
        <div className="mx-auto max-w-7xl">
          {category ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item, index) => {
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="group flex min-h-60 flex-col rounded-2xl border border-white/15 bg-white/[0.10] p-6 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.16] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span className={`mb-5 grid h-14 w-14 place-items-center rounded-xl text-xl font-extrabold text-white shadow-sm ${numberBadgeColors[index % numberBadgeColors.length]}`}>
                      {index + 1}
                    </span>
                    <h2 className="text-lg font-extrabold leading-snug text-white">{item.name}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-blue-100">{item.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white/90 transition group-hover:text-white">
                      View service <HiArrowLongRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredServices.map((item) => (
                <ServiceCategoryCard key={item.id} category={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {!category && <section className="border-t border-[#E2E8F0] bg-white px-6 py-16">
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
      </section>}
    </div>
  );
}
