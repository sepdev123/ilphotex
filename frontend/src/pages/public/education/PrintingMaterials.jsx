import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiBookOpen,
  HiBuildingOffice2,
  HiCheckCircle,
  HiChevronDown,
  HiDocumentText,
  HiMegaphone,
  HiPaperClip,
  HiPhoto,
  HiPrinter,
  HiRectangleGroup,
  HiSparkles,
} from 'react-icons/hi2';

const categoryData = {
  'Exam Papers': {
    description: 'Assessment papers, revision booklets and exam support materials prepared clearly and neatly for classroom use.',
    options: ['A4 exam sheets', 'A5 revision booklets', 'Stapled packs', 'Single-subject sets'],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
  },
  'Booklets': {
    description: 'Booklets for education, activities, announcements, and student resource packs with clean layouts and structured pages.',
    options: ['Cover design', 'Bound or staple finish', 'Internal page layout', 'Multi-page sets'],
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80',
  },
  'School Magazines': {
    description: 'School magazines, newsletters and student publications designed to showcase achievements and school stories.',
    options: ['Feature pages', 'School branding', 'Color printing', 'Editorial layout'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
  },
  'Brochures': {
    description: 'School brochures and institutional communications for admissions, services, events and announcements.',
    options: ['Folded layouts', 'Brand colors', 'Image-led design', 'Multi-panel brochures'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
  },
  'Flyers': {
    description: 'Flyers built for promotions, announcements, awareness campaigns and short information delivery.',
    options: ['One-page flyers', 'Single or double-sided', 'Event promos', 'School notices'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80',
  },
  'Posters': {
    description: 'Poster materials for school events, awareness campaigns, notices and high-impact display graphics.',
    options: ['Full-color posters', 'Event layouts', 'Large visual formats', 'Display-ready presentation'],
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80',
  },
  'Banners': {
    description: 'Banners and display materials to support school events, promotions and visibility needs.',
    options: ['Display banners', 'Event signage', 'Large-format content', 'Brand-ready layouts'],
    image: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1000&q=80',
  },
  'Learning Materials': {
    description: 'Customized worksheets, study supports and educational content designed for classroom and student learning.',
    options: ['Worksheet sets', 'Activity sheets', 'Study guides', 'Student handouts'],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
  },
};

const serviceCards = [
  {
    title: 'Exam Papers & Booklets',
    text: 'Support for revision packs, booklet printing, exam sheets and structured classroom documents using clear layouts and consistent formats.',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80',
    icon: HiDocumentText,
  },
  {
    title: 'School Magazines & Newsletters',
    text: 'Printed school publications that present student stories, activities and announcements in a polished, engaging format.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    icon: HiAcademicCap,
  },
  {
    title: 'Brochures & Flyers',
    text: 'Informative brochures and flyers for admissions, events, programs, campaigns and institutional communication.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    icon: HiRectangleGroup,
  },
  {
    title: 'Posters & Banners',
    text: 'Display-ready posters and banners for school events, campaigns, awareness initiatives and branded visibility.',
    image: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80',
    icon: HiMegaphone,
  },
  {
    title: 'Custom Learning Materials',
    text: 'Teacher- and school-created learning materials, worksheets and revision content customized according to subject or program needs.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    icon: HiBookOpen,
  },
];

const values = [
  ['School-Focused', 'Printing designed around school and institutional requirements.'],
  ['Customizable', 'Materials tailored to the requested layout, content and branding.'],
  ['Bulk Orders', 'Suitable for classroom, department and school-wide quantities.'],
  ['Professional Finish', 'Materials are prepared for clear presentation and quality review.'],
  ['Delivery Support', 'Delivery arrangements can be discussed based on your school setup.'],
];

const galleryItems = [
  ['Exam papers', 'Ordered exam sheets prepared clearly for classroom and assessment use.', 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80'],
  ['Booklets', 'Multi-page educational or announcement booklets with structured page flow.', 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80'],
  ['Exercise books', 'Printed student workbooks and practice materials for everyday learning.', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80'],
  ['School magazines', 'Sample school publications designed for student achievements and news.', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80'],
  ['Newsletters', 'School newsletters for key updates, events and announcements.', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'],
  ['Brochures', 'Flyers and brochure layouts for school or institutional communication.', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80'],
  ['Posters', 'Poster material for events, awareness and school promotions.', 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=800&q=80'],
  ['Banners', 'Large-format banners and signage for visibility at school events.', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80'],
  ['Certificates', 'Printed certificates for achievements, recognition and programs.', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'],
  ['Invitations', 'Event invites and program cards for official ceremonies and functions.', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80'],
  ['Programs', 'School and event programs with polished presentation and layout.', 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80'],
  ['Worksheets', 'Customized classroom handouts and activity sheets for students.', 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80'],
];

const faqItems = [
  ['What types of school materials can ILPHOTEX print?', 'ILPHOTEX can support a range of printed educational and institutional materials, including exam packs, booklets, brochures, flyers, posters, banners, newsletters, learning materials and event print items.'],
  ['Can you print exam papers and booklets?', 'Yes, exam sheets, revision booklets and structured educational booklets can be planned based on the material, quantity and layout requirements.'],
  ['Can I provide my own design?', 'Yes, if you already have a file, it can be reviewed and prepared for the print requirement before production.'],
  ['Can ILPHOTEX help design the material?', 'Design support can be discussed depending on the requested material, content and final presentation required.'],
  ['Can materials be customized with our school logo?', 'School branding elements such as colours, logo placement and key school details can be incorporated into the design concept before confirmation.'],
  ['Can I request bulk quantities?', 'Bulk orders can be planned and discussed depending on the school’s requirement, quantity and material type.'],
  ['Can I request a sample before a larger order?', 'A sample or demonstration concept can be discussed to review format, layout and composition before a larger production run.'],
  ['How do I request a quotation?', 'You can use the quote flow or contact ILPHOTEX with your printing requirement and the team can help with the next steps.'],
  ['Can ILPHOTEX print materials for school events?', 'Yes, event materials such as programs, certificates, banners and posters can be prepared as part of organized school event printing.'],
  ['Do you provide both printing and digital services?', 'Printing can complement ILPHOTEX’s wider digital and ICT-related services, especially where printed materials are linked to web or digital information.'],
];

const workflowSteps = [
  ['01', 'Share Requirements', 'Tell us the material, quantity, size and purpose needed.'],
  ['02', 'Prepare or Design', 'Provide a ready-to-print file or request design support.'],
  ['03', 'Review & Proof', 'Check the proposed layout and content before production.'],
  ['04', 'Confirm', 'Confirm the final version, quantity and finishing details.'],
  ['05', 'Print', 'Production begins according to the confirmed requirements.'],
  ['06', 'Delivery / Collection', 'Materials are prepared for the agreed arrangement.'],
];

const materialOptions = [
  'Exam Paper',
  'Booklet',
  'Flyer',
  'Brochure',
  'Poster',
  'Banner',
  'Magazine',
  'Worksheet',
  'Learning Material',
  'Other',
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
    document.title = 'Printing & Customized Materials | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Professional printing and customized educational materials for schools, businesses, organizations and institutions. Request a printing quotation from ILPHOTEX LTD.'
      );
    }
  }, []);
}

export default function PrintingMaterials() {
  const [selectedCategory, setSelectedCategory] = useState('Exam Papers');
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [filter, setFilter] = useState('All');
  const [material, setMaterial] = useState('Booklet');
  const [quantity, setQuantity] = useState('500');
  const [size, setSize] = useState('A4');
  const [color, setColor] = useState('Black & White');
  const [finishing, setFinishing] = useState('Stapling');
  const [design, setDesign] = useState('I have my design');

  usePageMeta();

  const activeCategory = categoryData[selectedCategory];

  const summary = useMemo(
    () => [
      ['Material', material],
      ['Quantity', `${quantity} copies`],
      ['Size', size],
      ['Color', color],
      ['Finishing', finishing],
      ['Design', design],
    ],
    [material, quantity, size, color, finishing, design]
  );

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              Printing & Customized Materials
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Print It. Customize It. Make Your School Stand Out.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Professional printing and customized educational materials for schools, businesses, organizations and institutions — from exam papers and booklets to brochures, posters, banners and learning resources.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Request a Printing Quote <HiArrowLongRight size={19} />
              </Link>
              <a href="#categories" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Explore Printing Services <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/15 bg-white/10 p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)] backdrop-blur-sm">
            <div className="rounded-[28px] bg-[#F5F7FB] p-4 shadow-inner">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Printing Preview</div>
                  <div className="mt-1 text-xl font-black text-[#173A9B]">School Print Pack</div>
                </div>
                <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">Sample</div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">
                    <span>Exam Papers</span>
                    <HiDocumentText size={16} />
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80"
                    alt="Printed exam papers"
                    className="mt-3 h-36 w-full rounded-[18px] object-cover"
                  />
                </div>

                <div className="rounded-[22px] bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">
                    <span>Booklets</span>
                    <HiBookOpen size={16} />
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80"
                    alt="Printed booklets"
                    className="mt-3 h-36 w-full rounded-[18px] object-cover"
                  />
                </div>
              </div>

              <div className="mt-5 space-y-3 rounded-[22px] bg-white p-4 shadow-sm">
                {['Exam papers', 'School booklets', 'Brochures', 'Banners'].map((item) => (
                  <div key={item} className="rounded-[12px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-5">
          {values.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Do You Need Printed?"
          title="Select the print type that matches your school or organization need"
          description="Each category can be prepared for specific content, layout and quantity requirements before printing."
        />

        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Selected category</div>
              <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{selectedCategory}</h3>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">{activeCategory.description}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {activeCategory.options.map((option) => (
                  <div key={option} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{option}</div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] bg-[#f5f7fb] p-3">
              <img
                src={activeCategory.image}
                alt={selectedCategory}
                className="h-full min-h-[260px] w-full rounded-[18px] object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From School Documents to Professional Printed Materials"
          title="A clear process for school and institutional printing requirements"
          description="ILPHOTEX can support schools with different print needs through an organized process that reduces confusion and helps keep the work structured."
        />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
          {[
            ['Requirement', 'Initial print goal and material needs are discussed.'],
            ['Design', 'Layout and branding are prepared based on the content.'],
            ['Proof', 'The file is reviewed before approval.'],
            ['Printing', 'Production is carried out after confirmation.'],
            ['Quality Check', 'The final material is checked before dispatch.'],
            ['Delivery / Collection', 'The printed items are prepared for the agreed arrangement.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[26px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Step</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Main Printing Services"
          title="School and institutional printing solutions with a professional finish"
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {serviceCards.map(({ title, text, image, icon: Icon }) => (
            <article key={title} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={image} alt={title} className="h-52 w-full object-cover" />
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Service</div>
                  <div className="rounded-full bg-[#edf6ff] p-2 text-[#173A9B]">
                    <Icon size={18} />
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Can We Print?"
          title="A practical range of printed materials for schools and institutions"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {galleryItems.map(([title, desc, img]) => (
            <div key={title} className="overflow-hidden rounded-[24px] border border-slate-200 bg-[#f5f7fb] shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={img} alt={title} className="h-52 w-full object-cover" />
              <div className="p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Print item</div>
                <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] bg-[#173A9B] p-8 text-white shadow-xl">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-100">One Printing Partner for Your School</p>
            <h3 className="mt-4 text-3xl font-black">A coordinated printing service for multiple school needs</h3>
            <p className="mt-4 max-w-xl text-base leading-7 text-blue-100">
              ILPHOTEX can help schools organize different printing needs through a single point of coordination for academic, event and communication materials.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Exam papers',
                'Student worksheets',
                'School forms',
                'Booklets',
                'Newsletters',
                'School magazines',
                'Event programs',
                'Posters',
                'Banners',
                'Certificates',
                'Learning materials',
                'Promotional materials',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[16px] bg-white/10 p-3 text-sm font-black">
                  <HiCheckCircle size={18} className="text-green-300" />
                  {item}
                </div>
              ))}
            </div>
            <Link to="/quote" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] transition hover:bg-blue-50">
              Prepare My School Printing List <HiArrowLongRight size={18} />
            </Link>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
              alt="School brochures and branded printing mockup"
              className="h-72 w-full rounded-[24px] object-cover"
            />
            <div className="mt-6 rounded-[20px] bg-[#f5f7fb] p-4">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample concept</div>
              <h4 className="mt-3 text-xl font-black text-[#173A9B]">Generic material → Customized school material</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Layout, branding, school colours and key contact details can be adapted to create a more tailored design direction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Make Every Printed Material Your Own"
          title="Customization options for a more professional school presentation"
          description="Specific design choices depend on the final content, school identity and the intended use of the material."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['School logo', 'Placement and use of school branding on the design.'],
            ['School colours', 'Colour usage aligned to school identity and materials.'],
            ['Typography', 'Fonts and text style chosen for clarity and readability.'],
            ['Cover design', 'Front-page layout that suits the material type and purpose.'],
            ['Page layout', 'Internal organization to support flow and reading.'],
            ['Contact details', 'School information included in a clean, legible format.'],
            ['Event information', 'Dates, details and program content prepared for events.'],
            ['Custom content', 'Educational or informational materials prepared around the required message.'],
          ].map(([title, description]) => (
            <div key={title} className="rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Customization</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Print Design → Print Production Workflow"
          title="A simple workflow from brief to final print"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-3">
          {workflowSteps.map(([step, title, description]) => (
            <div key={step} className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{step}</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Plan Your Printing Order"
          title="A front-end quotation planner for school printing requests"
          description="Use this planner to outline your intended requirement. It is a request-planning tool, not a live pricing system."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Material</span>
                <select value={material} onChange={(e) => setMaterial(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold text-[#173A9B] outline-none focus:border-[#173A9B]">
                  {materialOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Quantity</span>
                <input value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold text-[#173A9B] outline-none focus:border-[#173A9B]" />
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Size</span>
                <select value={size} onChange={(e) => setSize(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold text-[#173A9B] outline-none focus:border-[#173A9B]">
                  <option>A4</option>
                  <option>A5</option>
                  <option>Other / Custom</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Color</span>
                <select value={color} onChange={(e) => setColor(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold text-[#173A9B] outline-none focus:border-[#173A9B]">
                  <option>Black & White</option>
                  <option>Full Color</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Finishing</span>
                <select value={finishing} onChange={(e) => setFinishing(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold text-[#173A9B] outline-none focus:border-[#173A9B]">
                  <option>Stapling</option>
                  <option>Folding</option>
                  <option>Binding</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Design</span>
                <select value={design} onChange={(e) => setDesign(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold text-[#173A9B] outline-none focus:border-[#173A9B]">
                  <option>I have my design</option>
                  <option>I need design assistance</option>
                </select>
              </label>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Your Printing Request</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">Request summary</h3>
            <div className="mt-6 space-y-3">
              {summary.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-[16px] bg-[#f5f7fb] px-3 py-3 text-sm">
                  <span className="font-black text-[#173A9B]">{label}</span>
                  <span className="text-slate-600">{value}</span>
                </div>
              ))}
            </div>
            <Link to="/quote" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white transition hover:bg-[#173A9B]/90">
              Request a Quote <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample Order"
          title="Sample School Printing Request"
          description="Sample Order — For Demonstration Only"
        />
        <div className="mx-auto mt-12 max-w-4xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              ['Material', 'Exam Booklet'],
              ['Quantity', '500 copies'],
              ['Size', 'A4'],
              ['Color', 'Black & White'],
              ['Design', 'Customer supplied'],
              ['Finishing', 'Stapled'],
              ['Status', 'Ready for quotation'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[18px] bg-[#f5f7fb] p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
                <div className="mt-2 text-sm font-black text-[#173A9B]">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Every Detail Matters"
          title="Quality considerations that help keep printed materials clear and useful"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            'Clear text',
            'Correct page order',
            'Consistent layout',
            'Clean finishing',
            'Correct quantities',
            'Proper file preparation',
            'Proof review',
            'Branding consistency',
          ].map((item) => (
            <div key={item} className="rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <HiCheckCircle className="text-[#16A34A]" size={20} />
                <h3 className="text-base font-black text-[#173A9B]">{item}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Before You Send Your File"
          title="Helpful checklist before preparing print materials"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2">
          {[
            'Correct document version',
            'Correct page order',
            'Correct spelling and information',
            'Correct logo',
            'Correct contact details',
            'Correct images',
            'Correct page size',
            'Final quantity confirmed',
            'Printing instructions specified',
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-[18px] border border-slate-200 bg-white p-4 text-sm font-black text-[#173A9B] shadow-sm">
              <HiCheckCircle className="text-[#16A34A]" size={18} />
              {item}
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#173A9B]/90">
            Need Help Preparing Your File? <HiArrowLongRight size={18} />
          </Link>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School Event Printing"
          title="Printed materials for events, recognition and communication"
          description="Sample concepts only — designed to show the type of items that may be needed for school activities and important events."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ['Graduation programs', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'],
              ['Certificates', 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80'],
              ['Invitations', 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80'],
              ['Event banners', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80'],
            ].map(([title, img]) => (
              <div key={title} className="overflow-hidden rounded-[24px] border border-slate-200 bg-[#f5f7fb] shadow-sm">
                <img src={img} alt={title} className="h-52 w-full object-cover" />
                <div className="p-4 text-sm font-black text-[#173A9B]">{title}</div>
              </div>
            ))}
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Event materials</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">Printed support for school moments that matter</h3>
            <div className="mt-6 space-y-3">
              {['Graduation posters', 'Awardee certificates', 'School programs', 'Direction signage'].map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Business & Institutional Printing"
          title="Professional materials beyond schools and campuses"
          description="Although schools remain the main focus, ILPHOTEX can also support institutional and business communication materials."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Business brochures', 'Support for presenting a service or organization clearly.'],
            ['Flyers', 'Announcement and promotion materials for events or outreach.'],
            ['Posters', 'Display materials that support visibility and communication.'],
            ['Branded documents', 'Reports, forms and communication items designed for a professional audience.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Institution</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Connect Your Printed Materials With Your Digital Presence"
          title="Printed materials can work alongside digital communication"
          description="QR-code links and digital touchpoints can complement printed school information or event material."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-2">
          {[
            ['Printed brochure → QR code → website', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'],
            ['Printed notice → QR code → school info page', 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80'],
          ].map(([title, img]) => (
            <div key={title} className="overflow-hidden rounded-[28px] border border-slate-200 bg-[#f5f7fb] shadow-sm">
              <img src={img} alt={title} className="h-72 w-full object-cover" />
              <div className="p-5">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Digital + Print</div>
                <h3 className="mt-3 text-xl font-black text-[#173A9B]">{title}</h3>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#173A9B]/90">
            Combine Printing + Digital Services <HiArrowLongRight size={18} />
          </Link>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Tell Us What Your School Needs"
          title="A polished front-end requirements form preview"
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ['School / Organization Name', ''],
              ['Contact Person', ''],
              ['Phone / WhatsApp', ''],
              ['Material Required', ''],
              ['Quantity', ''],
              ['Size', ''],
              ['Color', ''],
              ['Design Available?', ''],
              ['Design Assistance Needed?', ''],
              ['Deadline / Preferred Date', ''],
              ['Additional Requirements', ''],
            ].map(([label]) => (
              <label key={label} className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</span>
                <input className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]" />
              </label>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#173A9B]/90">
              Submit Printing Request <HiArrowLongRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Interactive Printing Gallery"
          title="Examples of common print categories for schools and institutions"
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {['All', 'School', 'Business', 'Events', 'Learning', 'Promotional'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] ${filter === item ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-[#f5f7fb] text-[#173A9B]'}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {galleryItems.slice(0, 8).map(([title, desc, img]) => (
              <div key={title} className="group overflow-hidden rounded-[24px] border border-slate-200 bg-[#f5f7fb] shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative overflow-hidden">
                  <img src={img} alt={title} className="h-52 w-full object-cover transition duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#172033]/80 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                    <span className="text-[10px] font-black uppercase tracking-[0.18em] text-white">View Sample</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{filter === 'All' ? 'Sample' : filter}</div>
                  <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Why ILPHOTEX?"
          title="A practical printing partner for schools, institutions and organizations"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {[
            ['School-Focused', 'Designed around practical school printing needs and institutional communication.'],
            ['Organized Process', 'A clear sequence from requirement to review, confirmation and final print.'],
            ['Custom Materials', 'Adapted to design, content and school presentation requirements.'],
            ['Multiple Print Categories', 'Support for different school and institutional materials.'],
            ['ICT + Printing', 'Printing can align with broader digital and communication services.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions schools and organizations often ask"
        />
        <div className="mx-auto mt-10 max-w-4xl space-y-3">
          {faqItems.map(([question, answer], index) => (
            <div key={question} className="rounded-xl border border-slate-200 bg-[#f5f7fb]">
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
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to print what your school needs?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Send us your printing requirements and we can help you plan the right materials for your school, organization or project.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a Printing Quote <HiArrowLongRight size={18} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Talk to ILPHOTEX <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
