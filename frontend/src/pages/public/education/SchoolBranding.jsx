import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiArrowRight,
  HiBuildingOffice2,
  HiCheckCircle,
  HiChevronDown,
  HiMegaphone,
  HiPaintBrush,
  HiPhoto,
  HiShieldCheck,
  HiSparkles,
} from 'react-icons/hi2';

const categoryData = {
  'Identity Design': {
    description: 'Logos, typography and visual language built to make a school feel consistent, professional and memorable.',
    items: ['Logo concept', 'School colors', 'Typography system', 'Brand guidelines'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
  },
  'Signage & Banners': {
    description: 'School signage, event banners and branded materials for visibility both inside and outside the campus.',
    items: ['School banners', 'Signage layouts', 'Event branding', 'Display visuals'],
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80',
  },
  'Uniform Branding': {
    description: 'Uniform branding options that help strengthen identity across student and staff presentation.',
    items: ['School crest', 'Uniform badge', 'Color coordination', 'Presentation standards'],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
  },
  'Stationery Design': {
    description: 'Branded notebooks, paper, files and school stationery that give everyday materials a stronger identity.',
    items: ['Notebook covers', 'Letterheads', 'Files', 'Office stationery'],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
  },
  'Digital Brand Assets': {
    description: 'School digital identity support for websites, social messages, presentations and online communication.',
    items: ['Profile assets', 'Presentation design', 'Social graphics', 'Web-ready visuals'],
    image: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1000&q=80',
  },
};

const valueCards = [
  ['School-Focused', 'Branding built around school values, identity and communication goals.'],
  ['Consistent Identity', 'The visual language is defined to make school materials feel cohesive.'],
  ['Professional Presentation', 'Improve the way the school appears across physical and digital materials.'],
  ['Ready for Communication', 'Support for notices, events, stationery, signage and outreach materials.'],
];

const packages = [
  ['Brand Foundation', 'Logo, colors, typography and a simple identity system.'],
  ['School Communication', 'Branded notices, documents and student-facing materials.'],
  ['Event Identity', 'Banners, posters and event assets that reflect the school brand.'],
  ['Full School Presentation', 'A broader set of branded materials for learning and communication.'],
];

const workflow = [
  ['01', 'Understand the school', 'Share the school’s identity, audience and communication goals.'],
  ['02', 'Brand direction', 'Key colors, messages, tone and design direction are defined.'],
  ['03', 'Concept design', 'Initial visual concepts are prepared for review.'],
  ['04', 'Refine', 'Feedback is used to improve consistency and alignment.'],
  ['05', 'Finalize', 'Approved materials are prepared for production or delivery.'],
];

const faqItems = [
  ['What types of school branding support are available?', 'Support can include logos, school identity systems, stationery design, signage, event materials, banners, posters and digital branding assets.'],
  ['Can ILPHOTEX help with school logo and identity design?', 'School identity work can be discussed based on the school’s goals, audience and communication needs.'],
  ['Can branding be applied to uniforms and stationery?', 'Yes, branding elements can be adapted for uniforms, stationery and other school-facing materials.'],
  ['Can branding support school events?', 'Event signage, banners and promotional materials can be designed to align with the school identity and campaign goals.'],
  ['Can you help with digital school branding?', 'Digital design support can be discussed for online presentations, school communication and social-facing materials.'],
  ['Do you provide a full school branding package?', 'A package can be planned according to the school’s requirements, whether that is a simple identity update or a broader set of materials.'],
];

const checklist = [
  'School name and values',
  'Preferred colors',
  'Target audience',
  'Current logo or references',
  'Communication goals',
  'Event or campaign needs',
  'Required materials',
  'Preferred style direction',
];

const gallery = [
  ['School logo concept', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'],
  ['School signs', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80'],
  ['Education materials', 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80'],
  ['Campus branding', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80'],
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${light ? 'text-white' : ''}`}>
      <p className={`text-[11px] font-black uppercase tracking-[0.2em] ${light ? 'text-blue-100' : 'text-[#0879C9]'}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className={`mt-4 text-base leading-7 ${light ? 'text-blue-100' : 'text-slate-600'}`}>{description}</p>}
    </div>
  );
}

function usePageMeta() {
  useEffect(() => {
    document.title = 'School Branding | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Professional school branding solutions for schools, institutions and organizations. Explore logo design, stationery branding, signage, banners and identity support from ILPHOTEX LTD.'
      );
    }
  }, []);
}

export default function SchoolBranding() {
  const [selectedCategory, setSelectedCategory] = useState('Identity Design');
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [checkedItems, setCheckedItems] = useState([]);

  usePageMeta();

  const activeCategory = categoryData[selectedCategory];

  const toggleChecklist = (item) => {
    setCheckedItems((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              School Branding
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Give your school a stronger identity that people remember.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              ILPHOTEX helps schools strengthen their visual identity through logo design, signage, stationery, event materials and communication-ready brand assets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Request a Branding Quote <HiArrowLongRight size={19} />
              </Link>
              <a href="#solutions" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Explore Brand Services <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/15 bg-white/10 p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)] backdrop-blur-sm">
            <div className="rounded-[28px] bg-[#F5F7FB] p-4 shadow-inner">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Brand Preview</div>
                  <div className="mt-1 text-xl font-black text-[#173A9B]">School Identity</div>
                </div>
                <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">Sample</div>
              </div>

              <div className="mt-5 rounded-[22px] bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="grid h-14 w-14 place-items-center rounded-[18px] bg-[#173A9B] text-xl font-black text-white">S</div>
                  <div>
                    <div className="text-sm font-black text-[#173A9B]">St. Anne Academy</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample concept</div>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[16px] bg-[#edf6ff] p-3 text-sm font-black text-[#173A9B]">School colors</div>
                  <div className="rounded-[16px] bg-[#edf6ff] p-3 text-sm font-black text-[#173A9B]">Logo system</div>
                  <div className="rounded-[16px] bg-[#edf6ff] p-3 text-sm font-black text-[#173A9B]">Stationery</div>
                  <div className="rounded-[16px] bg-[#edf6ff] p-3 text-sm font-black text-[#173A9B]">Events</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          {valueCards.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="solutions" className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Branding Services"
          title="Identity solutions designed around the school and its communication needs"
          description="A school brand is more than a logo. It is how students, parents and the wider community recognize and trust the institution."
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {Object.keys(categoryData).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-[22px] border p-4 text-left transition ${selectedCategory === category ? 'border-[#173A9B] bg-[#173A9B] text-white shadow-xl' : 'border-slate-200 bg-white text-[#172033] hover:-translate-y-1 hover:shadow-lg'}`}
              >
                <div className="text-[10px] font-black uppercase tracking-[0.18em]">{category}</div>
                <p className={`mt-3 text-sm leading-6 ${selectedCategory === category ? 'text-blue-100' : 'text-slate-600'}`}>
                  {categoryData[category].description}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-8 overflow-hidden rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl lg:grid-cols-[1fr_0.9fr]">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Selected service</div>
              <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{selectedCategory}</h3>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">{activeCategory.description}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {activeCategory.items.map((item) => (
                  <div key={item} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-[24px] bg-[#f5f7fb] p-3">
              <img src={activeCategory.image} alt={selectedCategory} className="h-full min-h-[260px] w-full rounded-[18px] object-cover shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Branding for Different School Needs"
          title="A visual identity that can support school communication and visibility"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#edf6ff] p-2 text-[#173A9B]"><HiBuildingOffice2 size={18} /></div>
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School identity</div>
            </div>
            <h3 className="mt-4 text-2xl font-black text-[#173A9B]">Support for the way a school presents itself</h3>
            <p className="mt-3 text-base leading-7 text-slate-600">
              From internal communication to public-facing materials, a clear identity helps students, staff and visitors recognize the school immediately.
            </p>
            <div className="mt-6 space-y-3">
              {['Logo and visualization', 'Stationery and print design', 'School signage and banners', 'Event and communication assets'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">
                  <HiCheckCircle className="text-[#16A34A]" size={18} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" alt="School branding and campus signage" className="h-72 w-full rounded-[24px] object-cover" />
            <div className="mt-6 rounded-[20px] bg-[#f5f7fb] p-4">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample concept</div>
              <h4 className="mt-3 text-xl font-black text-[#173A9B]">A stronger school image across communication</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School Brand Packages"
          title="Flexible branding support for different school needs"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {packages.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Package</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From Brief to Brand"
          title="A clear process for school branding projects"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-5">
          {workflow.map(([step, title, description]) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{step}</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What We Need Before We Start"
          title="A practical planning checklist for a school branding brief"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2">
          {checklist.map((item) => {
            const active = checkedItems.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleChecklist(item)}
                className={`flex items-center gap-3 rounded-[18px] border px-4 py-3 text-left text-sm font-black transition ${active ? 'border-[#16A34A] bg-[#ecfdf5] text-[#166534]' : 'border-slate-200 bg-white text-[#173A9B]'}`}
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${active ? 'border-[#16A34A] bg-[#16A34A] text-white' : 'border-slate-300 bg-white text-slate-400'}`}>
                  {active ? '✓' : ''}
                </span>
                {item}
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Brand Visual Showcase"
          title="Examples of brand elements that can shape a stronger school identity"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {gallery.map(([title, img]) => (
            <div key={title} className="overflow-hidden rounded-[24px] border border-slate-200 bg-[#f5f7fb] shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={img} alt={title} className="h-52 w-full object-cover" />
              <div className="p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Brand element</div>
                <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions schools often ask about branding support"
        />
        <div className="mx-auto mt-10 max-w-4xl space-y-3">
          {faqItems.map(([question, answer], index) => (
            <div key={question} className="rounded-xl border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => setSelectedFaq(selectedFaq === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]"
              >
                {question}
                <HiChevronDown className={`shrink-0 transition-transform ${selectedFaq === index ? 'rotate-180' : ''}`} size={18} />
              </button>
              {selectedFaq === index && <p className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiSparkles className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to shape a stronger school identity?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Share your school’s communication needs and ILPHOTEX can help you plan the right branding direction for the institution.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a Branding Quote <HiArrowLongRight size={18} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Talk to ILPHOTEX <HiArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
