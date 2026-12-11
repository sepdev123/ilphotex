import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowTopRightOnSquare, HiGlobeAlt } from 'react-icons/hi2';

const projects = [
  {
    category: 'E-commerce',
    title: 'ILPHOTEX Shop',
    description:
      'An online shop for a wide range of products, with a special focus on clothing and uniforms for schools, work, and other needs.',
    technologies: ['All Product Categories', 'Clothing & Apparel', 'School & Work Uniforms', 'Online Shopping'],
    image: '/our-work/ilphotex-shop.png',
    imageAlt: 'ILPHOTEX Shop online store showing clothing and uniforms',
    imageFit: 'contain',
    url: 'https://inoni.rw',
  },
  {
    category: 'Food Delivery',
    title: 'Vuba Delivery',
    description:
      'A food delivery platform that helps customers discover meals, place orders, and get what they crave delivered, with convenient browsing and ordering features.',
    technologies: ['Online Ordering', 'Food Delivery', 'Mobile-Friendly', 'Kigali, Rwanda'],
    image: '/our-work/vuba-delivery.png',
    imageAlt: 'Vuba food delivery service homepage with courier and delivery message',
    url: 'https://www.vuba.co.rw',
  },
  {
    category: 'Education',
    title: 'International Schools Services (ISS)',
    description:
      'An international education website helping schools and individuals explore education services, global communities, events, and resources to advance their schools.',
    technologies: ['International Education', 'School Services', 'Global Communities', 'Events'],
    image: '/our-work/international-schools-services.png',
    imageAlt: 'International Schools Services website featuring the Advance Your School page',
    url: 'https://www.iss.edu',
  },
  {
    category: 'Fintech & Trading',
    title: 'City Traders Imperium',
    description:
      'A prop trading platform where traders can explore funding programs, learn about trading challenges, access educational resources, and pursue funded trading opportunities.',
    technologies: ['Prop Trading', 'Funding Programs', 'Trader Academy', 'Financial Technology'],
    image: '/our-work/city-traders-imperium.png',
    imageAlt: 'City Traders Imperium prop trading website with funding programs and trader academy',
    url: 'https://citytradersimperium.com',
  },
];

export default function OurWork() {
  useEffect(() => {
    document.title = 'Our Work | ILPHOTEX LTD';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        'Explore ILPHOTEX projects, including e-commerce, food delivery, international education, and trading platforms.'
      );
    }
  }, []);

  return (
    <main className="bg-[#F8FAFC]">
      <header className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_16%_16%,rgba(36,75,203,0.07),transparent_38%),radial-gradient(ellipse_at_84%_12%,rgba(239,68,68,0.06),transparent_36%),linear-gradient(180deg,#F1F4F9_0%,#FFFFFF_100%)] px-5 py-20 text-center sm:px-8 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600">
            <HiGlobeAlt size={16} />
            Our Portfolio
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#172554] sm:text-5xl lg:text-6xl">
            Projects We&apos;ve Built
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Explore our diverse portfolio of websites, platforms, information
            systems, and AI-powered solutions that we&apos;ve delivered for
            clients across Africa.
          </p>
        </div>
      </header>

      <section
        aria-label="Featured projects"
        className="mx-auto max-w-7xl space-y-12 px-5 pb-12 sm:space-y-14 sm:px-8 sm:pb-14 lg:space-y-16 lg:px-10"
      >
        {projects.map((project, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <article
              key={project.title}
              className="grid overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:shadow-xl hover:shadow-[#172554]/5 lg:min-h-[350px] lg:grid-cols-2"
            >
              <div
                className={`relative min-h-[250px] overflow-hidden bg-slate-100 sm:min-h-[320px] lg:min-h-[350px] ${
                  imageFirst ? 'lg:order-first' : 'lg:order-last'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className={`absolute inset-0 h-full w-full ${project.imageFit === 'contain' ? 'object-contain' : 'object-cover'} object-center transition duration-500 hover:scale-[1.02]`}
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-950/15">
                  <HiGlobeAlt size={16} />
                  {project.category}
                </span>
              </div>

              <div
                className={`flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-10 lg:px-10 lg:py-12 ${
                  imageFirst ? 'lg:order-last' : 'lg:order-first'
                }`}
              >
                <h2 className="text-2xl font-bold tracking-tight text-[#172554] sm:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                  {project.description}
                </p>

                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full bg-slate-100 px-3.5 py-1.5 text-sm font-medium text-slate-600"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 text-base font-semibold text-red-600 transition hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-4"
                >
                  View Project
                  <HiArrowTopRightOnSquare size={18} />
                </a>
              </div>
            </article>
          );
        })}
      </section>

      <section className="bg-[linear-gradient(180deg,#F1F4F9_0%,#F8FAFC_100%)] px-5 py-14 text-center sm:px-8 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#172554] sm:text-4xl">
            Have a Project in Mind?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Let&apos;s work together to bring your vision to life. From websites
            to AI platforms, we&apos;ve got you covered.
          </p>
          <Link
            to="/academy/apply"
            style={{ backgroundColor: '#DC2626', color: '#FFFFFF' }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-4"
          >
            Start Your Project
            <HiArrowTopRightOnSquare size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
