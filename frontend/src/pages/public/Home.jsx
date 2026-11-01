import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowLongRight, HiBuildingOffice2, HiCalendarDays, HiChevronRight, HiComputerDesktop, HiGlobeAlt, HiNewspaper, HiTag, HiTruck } from 'react-icons/hi2';
import { FaSchool } from 'react-icons/fa';
import { serviceCategories } from '../../data/servicesData';
import api from '../../utils/api';

const apiRoot = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5001/api').replace(/\/api\/?$/, '');
const mediaUrl = (value) => value ? (value.startsWith('http') ? value : `${apiRoot}${value}`) : '';
const formatDate = (value) => value ? new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value)) : '';

const slides = [
  { image: '/sepa.jpg', eyebrow: 'ILPHOTEX LTD', title: 'Innovate • Connect •', highlight: 'Grow.', copy: 'Quality services, reliable solutions, and professional support for Education, ICT, Transport, and Business.' },
  { image: '/forever.jpg', eyebrow: 'EDUCATION SERVICES', title: 'Empowering Schools with', highlight: 'Practical Digital Solutions', copy: 'Modern tools, training, supplies, and support that help institutions work smarter every day.' },
  { image: '/iphotex2.png', eyebrow: 'ICT DEPARTMENT', title: 'Technology That Helps', highlight: 'Your Ideas Move Forward', copy: 'From websites and systems to networking and support, we build technology around your goals.' },
  { image: '/ilphotex3_files/LTGS_One_Stop_Center_Stand.jpeg', eyebrow: 'TRANSPORT SERVICES', title: 'Reliable Movement for', highlight: 'People and Business', copy: 'Dependable transport, logistics, delivery, and hire services for every journey.' },
  { image: '/ilphotex3_files/LTGS_Agents.jpeg', eyebrow: 'BUSINESS SERVICES', title: 'Grow with a Partner', highlight: 'Built for Your Business', copy: 'Branding, marketing, consultancy, and digital support that turns ambition into progress.' },
];

const departments = [
  { icon: HiComputerDesktop, title: 'ICT Department', desc: 'Smart platforms, websites, software, systems, and ICT support for modern organizations.', color: 'bg-[#0879C9]', path: '/ict/website-development' },
  { icon: FaSchool, title: 'Education Services', desc: 'School supplies, uniforms, printing, branding, training, and management solutions.', color: 'bg-[#173A9B]', path: '/education/school-uniforms' },
  { icon: HiTruck, title: 'Transport Services', desc: 'School transport, vehicle hire, delivery, logistics, tours, and travel support.', color: 'bg-[#2563EB]', path: '/transport/school-transport' },
  { icon: HiBuildingOffice2, title: 'Business Services', desc: 'Marketing, branding, consultancy, training, and digital business development.', color: 'bg-[#20603D]', path: '/business/marketing-promotion' },
];

const stats = [
  { value: 50, suffix: '+', label: 'Clients Served' },
  { value: 100, suffix: '+', label: 'Projects Done' },
  { value: 4, suffix: '', label: 'Departments' },
  { value: 24, suffix: '/7', label: 'Support' },
];

function LatestNews() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/news-events?page=1&limit=3')
      .then(({ data }) => setPosts(data.posts || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-[#F5F7FB] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 rounded-b-[24px] rounded-t-[4px] bg-[linear-gradient(110deg,#0B1424,#1A2B4D)] px-6 py-6 text-white shadow-lg sm:px-10">
          <h2 className="flex items-center gap-3 text-2xl font-black sm:text-3xl">
            <HiNewspaper className="shrink-0 text-[#FACC15]" size={30} />
            <span>Latest News &amp; Updates</span>
          </h2>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">Fresh stories, project milestones and announcements from ILPHOTEX LTD</p>
        </div>

        {loading ? (
          <p className="py-10 text-center text-[#64748B]">Loading latest updates...</p>
        ) : posts.length ? (
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#D5E0F0] bg-white shadow-[0_16px_40px_rgba(23,58,155,.08)] transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-64 shrink-0 bg-[#173A9B]">
                  {post.primary_photo ? (
                    <img src={mediaUrl(post.primary_photo)} alt={post.title} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div className="grid h-full place-items-center text-6xl font-black text-white">{post.type.slice(0, 1)}</div>
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-[#FACC15] px-4 py-2 text-xs font-black tracking-wide text-[#172033]">{post.type}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="line-clamp-2 min-h-14 text-xl font-black leading-7 text-[#1554A6]">{post.title}</h3>
                  <div className="mt-4 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#8BA1C2]">
                    <span className="inline-flex items-center gap-1"><HiCalendarDays size={16} />{formatDate(post.published_at)}</span>
                    {post.reference_code && <span className="inline-flex min-w-0 items-center gap-1"><HiTag size={16} className="shrink-0" /><span className="truncate">{post.reference_code}</span></span>}
                  </div>
                  <p className="mt-5 line-clamp-3 min-h-24 text-base leading-8 text-[#5A6E8C]">{post.excerpt}</p>
                  <Link to={`/events-news/${post.id}`} className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-[#1554A6] px-6 py-3.5 text-sm font-black text-white transition hover:bg-[#0D47A1]">
                    Read News <HiArrowLongRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-[#64748B]">No events or news have been published yet.</p>
        )}

        <div className="mt-8 text-center">
          <Link to="/events-news" className="inline-flex items-center gap-2 font-bold text-[#1554A6] hover:text-[#0D47A1]">
            View all news <HiArrowLongRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HeroStats() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCounts((current) => current.map((count, index) => {
        const target = stats[index].value;
        return count >= target ? target : count + 1;
      }));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="grid w-full max-w-[300px] grid-cols-2 overflow-hidden rounded-xl border border-white/20 bg-[#0879C9]/80 shadow-2xl backdrop-blur-sm">
      {stats.map((stat, index) => (
        <div key={stat.label} className="min-h-[86px] border-white/20 p-3 first:border-r last:border-l [&:nth-child(-n+2)]:border-b">
          <div className="text-2xl font-extrabold leading-none text-white">{counts[index]}{stat.suffix}</div>
          <div className="mt-2 text-xs font-semibold text-blue-100">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showBusiness, setShowBusiness] = useState(false);
  const slide = slides[activeSlide];

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bg-white">
      <section className="relative min-h-[620px] overflow-hidden bg-[#102341]">
        {slides.map((item, index) => (
          <img key={item.image} src={item.image} alt="" aria-hidden="true" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === activeSlide ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,30,70,.92),rgba(13,71,161,.78),rgba(6,30,65,.7))]" />
        <div className="relative z-10 mx-auto flex min-h-[620px] max-w-5xl flex-col items-center justify-center px-6 pb-28 pt-20 text-center text-white">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide backdrop-blur-sm"><HiBuildingOffice2 className="text-[#FAD201]" /> {slide.eyebrow}</span>
          <h1 className="max-w-4xl text-3xl font-extrabold leading-tight md:text-5xl">{slide.title}<br /><span className="text-[#FAD201]">{slide.highlight}</span></h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-100 md:text-xl">{slide.copy}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link to="/services" className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FAD201] px-6 py-3 text-sm font-bold text-[#102341] shadow-lg shadow-black/20 transition hover:bg-[#ffd932]">Explore Services <HiArrowLongRight size={18} /></Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-white/50 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20">Send a Message <HiGlobeAlt size={17} /></Link>
          </div>
          <div className="mt-16 flex items-center gap-2" aria-label="Hero slides">
            {slides.map((item, index) => <button key={item.image} type="button" aria-label={`Show slide ${index + 1}`} onClick={() => setActiveSlide(index)} className={`h-1.5 rounded-full transition-all ${index === activeSlide ? 'w-12 bg-[#FAD201]' : 'w-8 bg-white/40 hover:bg-white/70'}`} />)}
          </div>
        </div>
        <div className="absolute right-2 top-24 z-20 hidden lg:block xl:right-4">
          <HeroStats />
        </div>
      </section>

      <div className="bg-[#102341] px-6 pb-10 lg:hidden">
        <HeroStats />
      </div>

      <section className="relative z-20 mx-auto -mt-24 max-w-7xl px-6 pb-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {departments.slice(0, showBusiness ? 4 : 3).map((department) => {
            const Icon = department.icon;
            return <Link key={department.title} to={department.path} className="group min-h-[330px] rounded-3xl border-t-4 border-[#1554A6] bg-white p-8 shadow-[0_20px_55px_rgba(16,35,65,.15)] transition hover:-translate-y-2 hover:shadow-[0_28px_65px_rgba(16,35,65,.22)]">
              <div className={`mb-6 grid h-16 w-16 place-items-center rounded-2xl ${department.color} text-white`}><Icon size={30} /></div>
              <h2 className="text-2xl font-bold text-[#102341]">{department.title}</h2>
              <p className="mt-10 text-lg leading-8 text-[#8B9EBC]">{department.desc}</p>
              <span className="mt-7 inline-flex items-center gap-2 font-bold text-[#1554A6]">View More <HiChevronRight size={21} className="transition group-hover:translate-x-1" /></span>
            </Link>;
          })}
        </div>
        {!showBusiness && <button type="button" onClick={() => setShowBusiness(true)} className="mx-auto mt-16 flex items-center gap-3 rounded-full border-2 border-[#1554A6] px-9 py-4 text-lg font-bold text-[#1554A6] transition hover:bg-[#1554A6] hover:text-white">Discover More <HiChevronRight size={21} /></button>}
      </section>

      <section className="bg-[#F5F7FB] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-[#12004A] md:text-5xl">Our Services</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#64748B]">
              Comprehensive solutions across Education, ICT, Transport, and Business departments.
            </p>
          </div>

          <div className="space-y-12">
            {serviceCategories.map((category) => {
              const CategoryIcon = category.icon;
              return (
                <div key={category.id} className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="flex flex-col justify-center p-8 md:p-12">
                      <div className="mb-6 flex items-center gap-4">
                        <div className={`grid h-14 w-14 place-items-center rounded-xl ${category.color} text-white`}>
                          <CategoryIcon size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#12004A] md:text-3xl">{category.title}</h3>
                      </div>
                      <p className="mb-6 leading-relaxed text-[#64748B]">{category.description}</p>
                      <Link
                        to={category.items[0].path}
                        className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#4917ec] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#4917ec]/90"
                      >
                        View More <HiArrowLongRight size={20} />
                      </Link>
                    </div>
                    <div className="relative min-h-[280px] lg:min-h-[360px]">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(event) => {
                          event.currentTarget.src = '/placeholder.svg';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#12004A]/70 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <LatestNews />
    </div>
  );
}
