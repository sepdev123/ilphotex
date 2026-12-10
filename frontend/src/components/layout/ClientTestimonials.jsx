import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SectionWave from './SectionWave';
import {
  FaArrowLeft,
  FaArrowRight,
  FaBroadcastTower,
  FaCreditCard,
  FaGraduationCap,
  FaLaptopCode,
  FaPause,
  FaPlay,
  FaShoppingBag,
  FaStar,
} from 'react-icons/fa';

const testimonials = [
  {
    id: 'business-system',
    category: 'Business client',
    title: 'A system that solves real business challenges.',
    quote:
      'ILPHOTEX built us a system that works well and has helped solve many of the challenges in our company.',
    initials: 'IT',
    shortLabel: 'Business',
    Icon: FaLaptopCode,
    accent: 'from-[#173A9B] to-[#0879C9]',
  },
  {
    id: 'radio-app',
    category: 'Radio client',
    title: 'Our radio is now in the hands of our listeners.',
    quote:
      'The mobile app ILPHOTEX made for our radio works well and helps us share our radio content with our listeners.',
    initials: 'FM',
    shortLabel: 'Radio',
    Icon: FaBroadcastTower,
    accent: 'from-[#5B21B6] to-[#9333EA]',
  },
  {
    id: 'shop-uniforms',
    category: 'ILPHOTEX Shop customer',
    title: 'A great experience ordering uniforms.',
    quote:
      'I bought uniforms through ILPHOTEX Shop and was happy with them. I look forward to working more closely with the team.',
    initials: 'IS',
    shortLabel: 'Shop client',
    Icon: FaShoppingBag,
    accent: 'from-[#B45309] to-[#F59E0B]',
  },
  {
    id: 'academy-learner',
    category: 'Academy learner',
    title: 'Learning that helped me take the next step.',
    quote:
      'I was taught the courses well and hosted one of my projects on their server. I have started putting my skills to work and growing as an entrepreneur.',
    initials: 'AL',
    shortLabel: 'Learner',
    Icon: FaGraduationCap,
    accent: 'from-[#047857] to-[#10B981]',
  },
  {
    id: 'inonipay',
    category: 'InoniPay client',
    title: 'Clear payments and better visibility.',
    quote:
      'InoniPay solved the payment challenges we had. Everyone can be paid, and we can see the amounts paid without deductions.',
    initials: 'IP',
    shortLabel: 'InoniPay',
    Icon: FaCreditCard,
    accent: 'from-[#BE123C] to-[#F43F5E]',
  },
];

export default function ClientTestimonials({ showBottomWave = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const activeTestimonial = testimonials[activeIndex];
  const previousTestimonial = testimonials[(activeIndex - 1 + testimonials.length) % testimonials.length];
  const nextTestimonial = testimonials[(activeIndex + 1) % testimonials.length];
  const ActiveIcon = activeTestimonial.Icon;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || isInteracting || prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, isInteracting, prefersReducedMotion]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % testimonials.length);
  };

  return (
    <section
      aria-labelledby="client-testimonials-title"
      className="relative overflow-hidden bg-gradient-to-br from-[#0865A8] via-[#0972BC] to-[#0875C3] px-4 py-14 text-white sm:px-8 sm:py-16"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false);
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#91A9D8_0.7px,transparent_0.7px)] [background-size:18px_18px]"
      />
      {showBottomWave && <SectionWave fillColor="#F3F7FC" />}
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 text-center">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-blue-100">
              Client stories
            </span>
            <h2
              id="client-testimonials-title"
              className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              What Our Clients Say
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-blue-100/75 sm:text-base">
              Hear how technology, training and service have helped our clients move forward.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-5">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Show previous client testimonial"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:h-12 sm:w-12 lg:hidden"
            >
              <FaArrowLeft aria-hidden="true" size={15} />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              aria-label={`Show previous testimonial: ${previousTestimonial.category}`}
              className="relative hidden min-h-[390px] w-[82px] shrink-0 flex-col items-center justify-center gap-3 rounded-[26px] border border-white/20 bg-white/10 px-2 text-center text-blue-50 transition hover:bg-white/20 lg:flex"
            >
              <span className={`grid h-11 w-11 place-items-center rounded-full border-2 border-white/80 bg-gradient-to-br ${previousTestimonial.accent} text-xs font-black text-white`}>
                {previousTestimonial.initials}
              </span>
              <span className="text-[11px] font-semibold leading-4">{previousTestimonial.shortLabel}</span>
              <span aria-hidden="true" className="absolute -right-7 top-1/2 w-7 border-t border-white/25" />
            </button>

            <article
              aria-live="polite"
              aria-atomic="true"
              className="grid min-h-[430px] flex-1 overflow-hidden rounded-[28px] bg-white text-[#172554] shadow-2xl sm:min-h-[390px] lg:grid-cols-2"
            >
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-11">
                <div>
                  <div className="flex gap-1 text-[#E11D48]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, index) => (
                      <FaStar key={index} aria-hidden="true" size={16} />
                    ))}
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                    {activeTestimonial.title}
                  </h3>
                  <div className="mt-5 flex gap-3">
                    <span aria-hidden="true" className="text-4xl font-black leading-none text-[#173A9B]/20">
                      &ldquo;
                    </span>
                    <p className="text-base leading-7 text-slate-600 sm:text-lg">
                      {activeTestimonial.quote}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <span className={`grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br ${activeTestimonial.accent} text-sm font-black text-white shadow-md`}>
                    {activeTestimonial.initials}
                  </span>
                  <div>
                    <p className="font-bold text-[#172554]">{activeTestimonial.category}</p>
                    <p className="mt-0.5 text-sm text-slate-500">ILPHOTEX client</p>
                  </div>
                </div>
              </div>

              <div className="relative flex min-h-56 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F5F7FB] to-[#E8EEFF] p-8 text-center sm:min-h-64 lg:min-h-0">
                <div
                  aria-hidden="true"
                  className={`absolute h-56 w-56 rounded-full bg-gradient-to-br ${activeTestimonial.accent} opacity-10 blur-3xl`}
                />
                <span className={`relative grid h-36 w-36 place-items-center rounded-full bg-gradient-to-br ${activeTestimonial.accent} text-white shadow-[0_20px_55px_rgba(23,58,155,0.25)] sm:h-44 sm:w-44`}>
                  <ActiveIcon aria-hidden="true" size={64} />
                </span>
                <p className="relative mt-6 text-lg font-extrabold text-[#172554]">
                  {activeTestimonial.category}
                </p>
                <p className="relative mt-1 text-sm text-slate-500">A story of progress with ILPHOTEX</p>
              </div>
            </article>

            <button
              type="button"
              onClick={showNext}
              aria-label="Show next client testimonial"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:h-12 sm:w-12 lg:hidden"
            >
              <FaArrowRight aria-hidden="true" size={15} />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label={`Show next testimonial: ${nextTestimonial.category}`}
              className="relative hidden min-h-[390px] w-[82px] shrink-0 flex-col items-center justify-center gap-3 rounded-[26px] border border-white/20 bg-white/10 px-2 text-center text-blue-50 transition hover:bg-white/20 lg:flex"
            >
              <span className={`grid h-11 w-11 place-items-center rounded-full border-2 border-white/80 bg-gradient-to-br ${nextTestimonial.accent} text-xs font-black text-white`}>
                {nextTestimonial.initials}
              </span>
              <span className="text-[11px] font-semibold leading-4">{nextTestimonial.shortLabel}</span>
              <span aria-hidden="true" className="absolute -left-7 top-1/2 w-7 border-t border-white/25" />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2" aria-label="Choose a client testimonial">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show testimonial ${index + 1}: ${testimonial.category}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex ? 'w-8 bg-white' : 'w-2.5 bg-white/35 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? 'Resume testimonial rotation' : 'Pause testimonial rotation'}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-xs font-bold text-blue-100 transition hover:bg-white/10"
            >
              {isPaused ? <FaPlay aria-hidden="true" size={10} /> : <FaPause aria-hidden="true" size={10} />}
              {isPaused ? 'Play' : 'Pause'}
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-blue-100/80">Ready to make progress on your own project?</p>
            <Link
              to="/contact"
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#173A9B] transition hover:bg-blue-50"
            >
              Let&apos;s work together <FaArrowRight aria-hidden="true" size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
