import { HiArrowLongRight, HiCheckCircle } from 'react-icons/hi2';
import { Link } from 'react-router-dom';

export default function ServiceCategoryCard({ category }) {
  const CategoryIcon = category.icon;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-[0_12px_30px_rgba(16,43,78,.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(16,43,78,.14)]">
      <div className="relative h-44 shrink-0 overflow-hidden sm:h-48">
        <img
          src={category.image}
          alt={`${category.title} services`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(event) => {
            if (event.currentTarget.dataset.fallback) return;
            event.currentTarget.dataset.fallback = 'true';
            event.currentTarget.src = '/placeholder.svg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101D49]/75 via-[#101D49]/10 to-transparent" />
        <span className={`absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-xl ${category.color} text-white shadow-lg`}>
          <CategoryIcon size={19} aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-extrabold tracking-tight text-[#142847]">{category.title}</h3>
        <p className="mt-3 text-sm leading-6 text-[#64748B]">{category.description}</p>

        <ul className="mt-4 space-y-2.5">
          {category.items.slice(0, 3).map((item) => (
            <li key={item.name} className="flex items-start gap-2 text-sm leading-5 text-[#526782]">
              <HiCheckCircle aria-hidden="true" className="mt-0.5 shrink-0 text-[#173A9B]" size={15} />
              <span>{item.name}</span>
            </li>
          ))}
        </ul>

        <Link
          to={category.href || `/services/${category.slug}`}
          className="mt-6 inline-flex min-h-10 items-center gap-2 self-start text-sm font-extrabold text-[#1554A6] transition hover:text-[#0879C9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0879C9]"
        >
          {category.actionLabel || 'Explore services'} <HiArrowLongRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
