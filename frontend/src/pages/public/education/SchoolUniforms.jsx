import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiBookOpen,
  HiCheckCircle,
  HiChevronDown,
  HiClipboardDocumentList,
  HiMapPin,
  HiPencilSquare,
  HiShieldCheck,
  HiShoppingBag,
  HiSparkles,
  HiStar,
  HiTrophy,
  HiTruck,
  HiUserGroup,
} from 'react-icons/hi2';

const schoolLevels = ['Nursery / ECD', 'Primary', 'Secondary'];
const uniformTypes = ['Daily Uniform', 'Sportswear', 'Sweater', 'Accessories'];

const valueCards = [
  ['School-Focused', 'Solutions designed around school requirements.'],
  ['Custom Branding', 'School identity, colors and logo details can be incorporated.'],
  ['Bulk Orders', 'Planned for school-wide procurement and class-based ordering.'],
  ['Multiple Sizes', 'Uniform sizing can be organized across age groups and school levels.'],
  ['Delivery Support', 'Delivery arrangements can be discussed with the school.'],
];

const schoolCollection = [
  ['Shirts', 'School-branded shirts for boys and girls.'],
  ['Blouses', 'School-branded blouse options.'],
  ['Trousers', 'Uniform trousers in school-approved styles and colors.'],
  ['Shorts', 'Suitable options depending on school requirements.'],
  ['Skirts', 'School-approved skirt designs.'],
  ['Sweaters', 'School sweaters for cooler weather.'],
  ['Ties', 'School-branded or school-color ties.'],
  ['Socks', 'School-approved socks.'],
  ['Sportswear', 'Sports T-shirts, shorts, tracksuits or training kits.'],
  ['Staff Uniforms', 'Staff attire where required.'],
  ['Custom Accessories', 'Additional branded items depending on school needs.'],
];

const nurseryItems = ['Shirt / Blouse', 'Shorts', 'Skirt', 'Trousers', 'Sweater', 'Sportswear', 'Socks', 'Accessories'];
const primaryItems = ['Shirts', 'Blouses', 'Trousers', 'Shorts', 'Skirts', 'Sweaters', 'Ties', 'Socks', 'Sportswear'];
const secondaryItems = ['Shirts', 'Blouses', 'Trousers', 'Skirts', 'Sweaters', 'Ties', 'Sportswear', 'Accessories'];

const sportswearItems = ['Sports T-shirt', 'Sports shorts', 'Tracksuit', 'Training kit', 'Team jersey concept', 'Sports socks'];
const sampleCollections = [
  ['Blue & White School Uniform', 'Sample Uniform Concept'],
  ['Navy & Sky Blue School Uniform', 'Sample Uniform Concept'],
  ['Green & White Sportswear', 'Sample Uniform Concept'],
  ['Burgundy & White School Uniform', 'Sample Uniform Concept'],
];

const customizationFlow = ['School Logo', 'School Colors', 'Uniform Style', 'Embroidery / Printing', 'Sample / Approval', 'Bulk Production', 'Delivery'];
const bulkRows = [
  ['Shirt', 'Primary', '120', 'Mixed', 'Logo'],
  ['Sweater', 'Primary', '120', 'Mixed', 'Logo'],
  ['Sportswear', 'Primary', '120', 'Mixed', 'Logo'],
];
const procurementSteps = [
  ['01', 'School Requirements', 'School shares uniform requirements.'],
  ['02', 'Design & Specifications', 'Confirm styles, colors, branding and quantities.'],
  ['03', 'Sizing', 'Confirm size requirements.'],
  ['04', 'Quotation', 'Prepare quotation based on requested items and quantities.'],
  ['05', 'Sample / Confirmation', 'Review sample or design approval where applicable.'],
  ['06', 'Order Processing', 'Proceed according to agreed order terms.'],
  ['07', 'Quality Check', 'Verify order details before delivery where applicable.'],
  ['08', 'Delivery', 'Coordinate delivery to the school according to agreed arrangements.'],
];

const faqItems = [
  ['Can you customize uniforms with our school logo?', 'Customization can be discussed depending on the item, branding method and design requirements.'],
  ['Can we order uniforms in bulk?', 'Yes. School-wide quantities can be planned and quoted according to the school requirements.'],
  ['Can you provide sportswear?', 'Sportswear options can be included depending on the school’s needs, activities and item requirements.'],
  ['Can we choose our own school colors?', 'School colors can be incorporated into the proposed design and specification.'],
  ['Can we request a sample?', 'Sample availability depends on the product, order scope and design requirements.'],
  ['Do you provide different sizes?', 'Sizing can be planned across different age groups and should be confirmed for each order.'],
  ['Can you deliver to our school?', 'Delivery arrangements can be discussed based on location, quantity and agreed terms.'],
  ['How is pricing determined?', 'Pricing depends on the selected items, quantities, sizes, branding requirements and delivery arrangements.'],
  ['Can schools order uniforms for teachers/staff?', 'Staff uniforms can be included where required.'],
  ['How do we start?', 'Send your school requirements or request a quotation and ILPHOTEX can help organize the specification.'],
];

const galleryTabs = ['Daily Uniform', 'Sportswear', 'Sweaters', 'Accessories', 'Branding', 'School Concepts'];

const galleryCards = {
  'Daily Uniform': [
    ['Shirt', 'School shirt / blouse concept'],
    ['Trousers', 'School-approved trousers'],
    ['Skirt', 'Formal and practical skirt options'],
    ['Blouse', 'Managed school identity styling'],
  ],
  Sportswear: [
    ['Training Top', 'PE and sportswear concept'],
    ['Shorts', 'Practical sportwear option'],
    ['Tracksuit', 'School sports training kit'],
    ['Athletics Kit', 'School team or club use'],
  ],
  Sweaters: [
    ['School Sweater', 'Warm-weather school layering'],
    ['Crew Neck', 'School color application'],
    ['V-Neck', 'Flexible school styling'],
    ['Logo Sweater', 'Brand identity option'],
  ],
  Accessories: [
    ['Tie', 'School identity detail'],
    ['Socks', 'School color coordination'],
    ['Bag', 'School accessory concept'],
    ['Cap', 'Sports and event option'],
  ],
  Branding: [
    ['Logo Embroidery', 'School crest or logo application'],
    ['School Colors', 'Color placement concept'],
    ['Name Tag', 'Identity detail'],
    ['Banner', 'School event or signage'],
  ],
  'School Concepts': [
    ['Blue / White', 'Sample concept'],
    ['Navy / Sky Blue', 'Sample concept'],
    ['Green / White', 'Sample concept'],
    ['Burgundy / White', 'Sample concept'],
  ],
};

const checklistItems = [
  'School colors confirmed',
  'Logo provided',
  'Uniform design confirmed',
  'Sportswear requirements confirmed',
  'Student quantities estimated',
  'Size requirements collected',
  'Branding method confirmed',
  'Sample/specification reviewed',
  'Quotation approved',
  'Delivery details confirmed',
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
    document.title = 'School Uniforms & Sportswear Supplier | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'ILPHOTEX provides school uniforms, sportswear, school branding and bulk order coordination for nursery, primary and secondary schools, with customization and delivery support.'
      );
    }
  }, []);
}

export default function SchoolUniforms() {
  const [selectedLevel, setSelectedLevel] = useState('Primary');
  const [selectedType, setSelectedType] = useState('Daily Uniform');
  const [activeGallery, setActiveGallery] = useState('Daily Uniform');
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedChecklist, setSelectedChecklist] = useState([]);
  const [customizer, setCustomizer] = useState({ level: 'Primary', item: 'Shirt', mainColor: '#173A9B', secondaryColor: '#D7E8FF', logo: 'School', placement: 'Chest' });

  usePageMeta();

  const heroVisual = useMemo(() => {
    const levelMap = {
      'Nursery / ECD': {
        item: 'Nursery Polo / Shirt',
        accent: 'bg-[#F59E0B]',
        color: '#F59E0B',
      },
      Primary: {
        item: 'Primary School Shirt',
        accent: 'bg-[#173A9B]',
        color: '#173A9B',
      },
      Secondary: {
        item: 'Secondary School Blouse / Shirt',
        accent: 'bg-[#4917EC]',
        color: '#4917EC',
      },
    };

    const typeMap = {
      'Daily Uniform': 'Professional daily school uniform',
      Sportswear: 'School sportswear and PE kit',
      Sweater: 'School sweater layering option',
      Accessories: 'School identity accessories',
    };

    return { ...levelMap[selectedLevel], description: typeMap[selectedType] };
  }, [selectedLevel, selectedType]);

  const toggleChecklist = (item) => {
    setSelectedChecklist((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              School Uniforms & Sportswear
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              School Uniforms & Sportswear Designed for Your School
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Professional school uniform and sportswear solutions for nursery, primary and secondary schools — with customization, school branding, bulk ordering and delivery support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Request a School Uniform Quote <HiArrowLongRight size={19} />
              </Link>
              <a href="#collection" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Explore Uniform Collection <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/15 bg-white/10 p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)] backdrop-blur-sm">
            <div className="rounded-[26px] bg-[#F5F7FB] p-5 text-[#173A9B] shadow-inner">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Uniform Concept</div>
                  <div className="mt-2 text-xl font-black text-[#173A9B]">{selectedLevel}</div>
                </div>
                <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#173A9B]">
                  {selectedType}
                </div>
              </div>

              <div className="mt-5 space-y-4 rounded-[20px] bg-white p-4 shadow-sm">
                <div className="flex gap-3">
                  {schoolLevels.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSelectedLevel(level)}
                      className={`flex-1 rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition ${selectedLevel === level ? 'bg-[#173A9B] text-white' : 'bg-[#edf6ff] text-[#173A9B]'
                        }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>

                <div className="flex gap-3">
                  {uniformTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`flex-1 rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition ${selectedType === type ? 'bg-[#0879C9] text-white' : 'bg-[#f5f7fb] text-[#173A9B]'
                        }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School Look</div>
                    <div className="rounded-full bg-[#edf6ff] px-2 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-[#173A9B]">Demo</div>
                  </div>

                  <div className="mt-4 flex items-center justify-center">
                    <div className="relative h-28 w-36 rounded-[24px] border-4 border-slate-200 bg-white shadow-sm">
                      <div className="absolute left-1/2 top-3 h-10 w-10 -translate-x-1/2 rounded-full border-4 border-slate-200 bg-white" />
                      <div className="absolute left-1/2 top-14 h-12 w-20 -translate-x-1/2 rounded-xl border-4 border-slate-200" style={{ background: heroVisual.color }} />
                      <div className="absolute bottom-2 left-1/2 h-10 w-2 -translate-x-1/2 rounded-full bg-slate-300" />
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <div className="text-lg font-black text-[#173A9B]">{heroVisual.item}</div>
                    <div className="mt-1 text-sm text-slate-600">{heroVisual.description}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-5">
          {valueCards.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="One School. One Professional Uniform Identity."
          title="A school uniform is part of the school identity."
          description="From shirts and blouses to trousers, skirts, sweaters, ties and sportswear, a consistent look helps schools present a clear and professional identity across the school community."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex flex-wrap gap-3">
              {['School Logo', 'School Colors', 'Uniform Design', 'Sportswear', 'Accessories'].map((item) => (
                <span key={item} className="rounded-full bg-[#edf6ff] px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-6 rounded-[22px] bg-[#f5f7fb] p-6">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School Identity Flow</div>
              <div className="mt-5 space-y-3">
                {['SCHOOL LOGO', 'SCHOOL COLORS', 'UNIFORM DESIGN', 'CONSISTENT SCHOOL IDENTITY'].map((step) => (
                  <div key={step} className="rounded-[18px] bg-white p-3 text-center text-xs font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="space-y-4">
              {[
                ['Shirt / Blouse', 'Daily school wear'],
                ['Trousers / Skirt', 'Professional school look'],
                ['Sweater', 'Warm-weather layering'],
                ['Tie', 'Identity detail'],
                ['Sportswear', 'PE and activities'],
                ['Socks / Accessories', 'School-wide consistency'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[18px] bg-white p-4 shadow-sm">
                  <h3 className="font-black text-[#173A9B]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Complete School Uniform Collection"
          title="A complete school uniform collection for daily wear and sports activities"
          description="Available options depend on the school's design, material, sizes and order requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {schoolCollection.map(([name, description]) => (
            <article key={name} className="group rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#173A9B] text-white shadow-sm">
                  <HiShoppingBag size={22} />
                </div>
                <span className="text-[9px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Uniform</span>
              </div>
              <h3 className="mt-5 text-xl font-black text-[#173A9B]">{name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Nursery & ECD Uniforms"
          title="Comfortable, practical uniforms for early childhood institutions"
          description="Designed around comfort, easy movement, age-appropriate sizing and school identity."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nurseryItems.map((item) => (
            <div key={item} className="rounded-[22px] border border-slate-200 bg-white p-5 text-center shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Nursery</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Primary School Uniforms"
          title="Uniforms built for active classroom and daily school life"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {primaryItems.map((item) => (
            <div key={item} className="rounded-[20px] border border-slate-200 bg-[#f5f7fb] p-5 text-center shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Primary</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Secondary School Uniforms"
          title="A more mature, school-identity-driven look for older students"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {secondaryItems.map((item) => (
            <div key={item} className="rounded-[22px] border border-slate-200 bg-white p-5 text-center shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Secondary</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School Sportswear & Training Kits"
          title="School sportswear designed for PE, training and competitions"
          description="Sportswear options can be discussed according to the school's requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Sportswear Concept</div>
            <div className="mt-6 grid gap-4">
              <div className="rounded-[22px] border-4 border-slate-200 bg-white p-4 shadow-sm">
                <div className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Front</div>
                <div className="mx-auto h-28 w-28 rounded-[28px] border-4 border-slate-200 bg-[#173A9B] relative">
                  <div className="absolute inset-x-4 top-3 h-4 rounded-full bg-white/80" />
                  <div className="absolute inset-x-6 bottom-4 h-10 rounded-full bg-white/70" />
                </div>
              </div>
              <div className="rounded-[22px] border-4 border-slate-200 bg-white p-4 shadow-sm">
                <div className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Back</div>
                <div className="mx-auto h-28 w-28 rounded-[28px] border-4 border-slate-200 bg-[#0879C9] relative">
                  <div className="absolute inset-x-3 top-4 h-4 rounded-full bg-white/80" />
                  <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-white/10 text-[10px] font-black text-white flex items-center justify-center">07</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {sportswearItems.map((item) => (
              <div key={item} className="rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sportswear</div>
                <h3 className="mt-3 text-lg font-black text-[#173A9B]">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Customize the Uniform Around Your School"
          title="A consistent school identity can be applied across uniforms and sportswear"
          description="Customization can be discussed depending on the item, branding method and approved specifications."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-3 md:grid-cols-7">
            {customizationFlow.map((step, index) => (
              <div key={step} className="rounded-[18px] bg-[#f5f7fb] p-3 text-center shadow-sm">
                <div className="text-[8px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{index + 1}</div>
                <div className="mt-2 text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B]">{step}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[24px] bg-[#f5f7fb] p-5">
              {[
                ['Logo', 'School crest or badge'],
                ['Colors', 'School identity palette'],
                ['Style', 'Daily uniform or sportswear'],
                ['Embroidery', 'Logo application'],
              ].map(([title, text]) => (
                <div key={title} className="mb-4 rounded-[16px] bg-white p-3 shadow-sm">
                  <div className="text-[9px] font-black uppercase tracking-[0.16em] text-[#0879C9]">{title}</div>
                  <div className="mt-1 text-sm font-black text-[#173A9B]">{text}</div>
                </div>
              ))}
            </div>
            <div className="rounded-[24px] bg-[#173A9B] p-6 text-white shadow-lg">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">Customization Preview</div>
              <div className="mt-5 rounded-[20px] bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-black text-white">School Identity</div>
                  <div className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-blue-100">Sample</div>
                </div>
                <div className="mt-4 flex items-center justify-center">
                  <div className="relative h-32 w-24 rounded-[22px] border-4 border-white/60 bg-white shadow-sm">
                    <div className="absolute left-1/2 top-2 h-10 w-10 -translate-x-1/2 rounded-full bg-[#173A9B]" />
                    <div className="absolute left-1/2 top-14 h-12 w-16 -translate-x-1/2 rounded-xl bg-[#D7E8FF]" />
                    <div className="absolute left-1/2 top-5 h-2 w-10 -translate-x-1/2 rounded-full bg-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Create a Sample School Uniform"
          title="Interactive customization concept"
          description="Sample Customization Tool — Final design depends on the school's approved specifications."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5 rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School Level</label>
              <div className="grid gap-2 sm:grid-cols-3">
                {schoolLevels.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setCustomizer((current) => ({ ...current, level }))}
                    className={`rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] ${customizer.level === level ? 'bg-[#173A9B] text-white' : 'bg-white text-[#173A9B] border border-slate-200'
                      }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Uniform Item</label>
              <div className="grid gap-2 sm:grid-cols-2">
                {['Shirt', 'Blouse', 'Sweater', 'Sportswear'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCustomizer((current) => ({ ...current, item }))}
                    className={`rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] ${customizer.item === item ? 'bg-[#0879C9] text-white' : 'bg-white text-[#173A9B] border border-slate-200'
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Main Color</label>
                <input
                  type="color"
                  value={customizer.mainColor}
                  onChange={(e) => setCustomizer((current) => ({ ...current, mainColor: e.target.value }))}
                  className="h-12 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                />
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Secondary Color</label>
                <input
                  type="color"
                  value={customizer.secondaryColor}
                  onChange={(e) => setCustomizer((current) => ({ ...current, secondaryColor: e.target.value }))}
                  className="h-12 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Branding Position</label>
              <div className="grid gap-2 sm:grid-cols-2">
                {['Chest', 'Sleeve', 'Front', 'Back'].map((placement) => (
                  <button
                    key={placement}
                    type="button"
                    onClick={() => setCustomizer((current) => ({ ...current, placement }))}
                    className={`rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] ${customizer.placement === placement ? 'bg-[#173A9B] text-white' : 'bg-white text-[#173A9B] border border-slate-200'
                      }`}
                  >
                    {placement}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#173A9B] p-6 shadow-xl">
            <div className="rounded-[22px] bg-white/10 p-5 text-white backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">School logo</div>
                  <div className="mt-1 text-lg font-black">{customizer.logo}</div>
                </div>
                <div className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-blue-100">
                  {customizer.level}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center">
                <div className="relative h-40 w-28 rounded-[27px] border-4 border-white/60 bg-white shadow-xl" style={{ background: `linear-gradient(180deg, ${customizer.mainColor} 0%, ${customizer.secondaryColor} 100%)` }}>
                  <div className="absolute left-1/2 top-3 h-11 w-11 -translate-x-1/2 rounded-full bg-white/90" />
                  <div className="absolute left-1/2 top-14 h-12 w-16 -translate-x-1/2 rounded-xl bg-white/75" />
                  <div className="absolute left-1/2 top-12 h-2 w-12 -translate-x-1/2 rounded-full bg-[#173A9B]" />
                  <div className="absolute left-1/2 top-20 h-2 w-10 -translate-x-1/2 rounded-full bg-[#173A9B]" />
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {['Branding', customizer.placement, customizer.item].map((label) => (
                  <div key={label} className="rounded-[16px] bg-white/10 px-3 py-2 text-center text-[9px] font-black uppercase tracking-[0.12em] text-blue-100">
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School Branding Mockup"
          title="One school identity across uniforms, sportswear and accessories"
          description="Sample School Brand Concept"
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-4 md:grid-cols-6">
            {['School Logo', 'Shirt', 'Sweater', 'Sportswear', 'Tie', 'School Bag / Accessory'].map((item) => (
              <div key={item} className="rounded-[18px] bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[20px] bg-[#173A9B] p-4 text-center text-xs font-black uppercase tracking-[0.12em] text-white">
            School Logo + School Colors + Uniform Design = Consistent School Identity
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Built Around Quality, Comfort and School Requirements"
          title="Material, fit and finish should match the school context"
          description="The final material and construction should be confirmed according to the school’s requirements, intended use and order specification."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Material suitability', 'Choose materials based on intended school usage and wear.'],
            ['Comfort', 'Support active movement and daily comfort.'],
            ['Durability', 'Materials and stitching should fit the product use.'],
            ['Branding application', 'Logo and print methods should suit the item.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Quality</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sizing for Different Age Groups"
          title="Size planning should reflect the school level and age group"
          description="Sample sizing guide — final measurements should be confirmed for each school/order."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-5">
          {['Nursery', 'Primary', 'Secondary', 'Staff', 'Sample Size Chart'].map((group) => (
            <div key={group} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{group}</div>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <div>Age group</div>
                <div>Height</div>
                <div>Chest / waist</div>
                <div>Length</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl justify-end">
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3 text-white font-black shadow-lg hover:bg-[#173A9B]/90">
            Request Size Guidance <HiArrowLongRight size={18} />
          </Link>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Designed for School-Wide Orders"
          title="Bulk ordering can be structured by class, level, size and branding"
          description="Sample Order"
        />
        <div className="mx-auto mt-12 max-w-6xl overflow-x-auto rounded-[30px] border border-slate-200 bg-[#f5f7fb] shadow-xl">
          <table className="min-w-full text-left">
            <thead className="bg-[#173A9B] text-white">
              <tr>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Item</th>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Level</th>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Quantity</th>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Size Range</th>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Branding</th>
              </tr>
            </thead>
            <tbody>
              {bulkRows.map(([item, level, qty, size, branding]) => (
                <tr key={`${item}-${qty}`} className="border-t border-slate-200 bg-white">
                  <td className="px-4 py-3 text-sm font-black text-[#173A9B]">{item}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{level}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{qty}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{size}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{branding}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School Procurement Workflow"
          title="A straightforward school ordering process"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-4">
          {procurementSteps.map(([step, title, description]) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{step}</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Tell Us What Your School Needs"
          title="School order request form preview"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ['School Name', 'School Name'],
                ['Contact Person', 'Contact Person'],
                ['Phone', 'Phone'],
                ['Email', 'Email'],
                ['School Level', 'Primary'],
                ['Number of Students', '300'],
              ].map(([label, value]) => (
                <label key={label} className="block">
                  <div className="mb-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
                  <div className="rounded-[16px] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">{value}</div>
                </label>
              ))}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {['Uniform Items', 'Estimated Quantities', 'Branding Required?', 'Sportswear Required?'].map((field) => (
                <div key={field} className="rounded-[16px] border border-slate-200 bg-white p-3 text-sm text-slate-500 shadow-sm">{field}</div>
              ))}
            </div>
            <div className="mt-4 rounded-[16px] border border-slate-200 bg-white p-3 text-sm text-slate-500 shadow-sm">
              Preferred Delivery Location
            </div>
            <div className="mt-6">
              <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3 font-black text-white shadow-lg hover:bg-[#173A9B]/90">
                Request School Uniform Quote <HiArrowLongRight size={18} />
              </button>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Sample Order Interface</div>
            <h3 className="mt-4 text-2xl font-black">School Uniform Request</h3>
            <div className="mt-6 space-y-3">
              {[
                ['School Level', 'Primary'],
                ['Items', 'Shirts — 120, Sweaters — 120, Sportswear — 120'],
                ['Branding', 'School Logo'],
                ['Sizes', 'Mixed'],
                ['Status', 'Quotation Requested'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[16px] bg-white/10 p-3 backdrop-blur-sm">
                  <div className="text-[9px] font-black uppercase tracking-[0.14em] text-blue-100">{label}</div>
                  <div className="mt-1 text-sm font-black text-white">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From Order to School Delivery"
          title="Delivery arrangements depend on the order requirements and location"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-7">
          {['School Requirements', 'Quotation', 'Order Confirmation', 'Preparation', 'Quality Check', 'Delivery', 'School Receives Order'].map((step) => (
            <div key={step} className="rounded-[20px] border border-slate-200 bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
              {step}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Uniform Planning Checklist"
          title="Use this checklist to organize a school uniform order"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2">
          {checklistItems.map((item) => {
            const checked = selectedChecklist.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleChecklist(item)}
                className={`flex items-center gap-3 rounded-[18px] border px-4 py-3 text-left text-sm font-black transition ${checked ? 'border-[#16A34A] bg-[#ecfdf5] text-[#166534]' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B]'
                  }`}
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${checked ? 'border-[#16A34A] bg-[#16A34A] text-white' : 'border-slate-300 bg-white text-slate-400'}`}>
                  {checked ? '✓' : ''}
                </span>
                {item}
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sports Teams & School Activities"
          title="Sportswear options can be discussed according to the school's needs"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {['Football', 'Basketball', 'Volleyball', 'Athletics', 'PE / School Competitions'].map((sport) => (
            <div key={sport} className="rounded-[22px] border border-slate-200 bg-white p-5 text-center shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sport</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{sport}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="More Than a Uniform — Your School Identity"
          title="A consistent uniform helps communicate school identity across the school community"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {['Logo', 'Colors', 'Uniform', 'Sportswear', 'Accessories'].map((item) => (
            <div key={item} className="rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 text-center shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Identity</div>
              <h3 className="mt-3 text-lg font-black text-[#173A9B]">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Visual Product Gallery"
          title="School uniform and sportswear categories"
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {galleryTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveGallery(tab)}
                className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition ${activeGallery === tab ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-white text-[#173A9B]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {galleryCards[activeGallery].map(([title, text]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="rounded-[18px] border border-slate-200 bg-[#f5f7fb] p-5 text-center">
                  <div className="mx-auto h-20 w-20 rounded-[22px] border-4 border-slate-200 bg-gradient-to-br from-[#173A9B] to-[#0879C9]" />
                </div>
                <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample School Collection"
          title="Sample uniform concepts for school identity exploration"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {sampleCollections.map(([title, tag]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{tag}</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <div className="mt-5 rounded-[18px] bg-white p-4 shadow-sm">
                <div className="h-20 rounded-[16px] bg-gradient-to-r from-[#173A9B] via-[#0879C9] to-[#D7E8FF]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Why Schools May Choose ILPHOTEX"
          title="Practical school procurement support"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {[
            ['School-Focused Service', 'Designed around institutional requirements.'],
            ['Custom Branding', 'Support for school identity and logo application.'],
            ['Bulk Order Coordination', 'Organized around school quantities and sizes.'],
            ['Multiple Product Categories', 'Uniforms, sportswear and accessories.'],
            ['Order Support', 'Support from requirements through delivery arrangements.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Benefit</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Request a School-Specific Quotation"
          title="Pricing depends on the school's item, quantity, branding and specification"
          description="Send your school requirements and ILPHOTEX can help prepare a quotation based on the selected products, quantities, sizes and delivery arrangements."
        />
        <div className="mx-auto mt-10 max-w-4xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['Item', 'Material', 'Design', 'Quantity', 'Sizes', 'Branding', 'Sportswear', 'Delivery'].map((item) => (
              <div key={item} className="rounded-[18px] bg-white p-4 text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B] shadow-sm">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white shadow-lg hover:bg-[#173A9B]/90">
              Request a Quote <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions schools often ask before ordering uniforms"
        />
        <div className="mx-auto mt-10 max-w-4xl space-y-3">
          {faqItems.map(([question, answer], index) => (
            <div key={question} className="rounded-xl border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]"
              >
                {question}
                <HiChevronDown className={`shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} size={18} />
              </button>
              {openFaq === index && <p className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiSparkles className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to Prepare Your School Uniform Order?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Send us your school’s uniform requirements, quantities and branding details. ILPHOTEX can help organize the specification and quotation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a School Uniform Quote <HiArrowLongRight size={18} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Contact ILPHOTEX <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
