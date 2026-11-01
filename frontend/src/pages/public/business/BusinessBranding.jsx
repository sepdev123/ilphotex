import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiArrowPath,
  HiArrowTrendingUp,
  HiBuildingOffice2,
  HiCheckCircle,
  HiDocumentText,
  HiGlobeAlt,
  HiLightBulb,
  HiMegaphone,
  HiPaintBrush,
  HiSwatch,
  HiPresentationChartLine,
  HiSparkles,
  HiUsers,
} from 'react-icons/hi2';

const touchpointTabs = [
  { key: 'Logo', title: 'Logo', detail: 'A recognizable visual anchor across all brand touchpoints.', badge: 'Sample Brand' },
  { key: 'Colors', title: 'Colors', detail: 'A consistent palette that brings clarity and recognition.', badge: 'Concept Brand' },
  { key: 'Typography', title: 'Typography', detail: 'Clear hierarchy that shapes how the message feels and reads.', badge: 'Example Brand System' },
  { key: 'Stationery', title: 'Stationery', detail: 'Professional everyday materials that reinforce the brand identity.', badge: 'Sample Mockup' },
  { key: 'Digital', title: 'Digital', detail: 'Website, social channels and online communication that stay consistent.', badge: 'Demo Project' },
  { key: 'Packaging', title: 'Packaging', detail: 'Product presentation that supports recognition in market-facing settings.', badge: 'Illustrative Identity' },
];

const touchpointGroups = {
  Physical: ['Business Cards', 'Letterheads', 'Signage', 'Packaging', 'Uniforms', 'Vehicles', 'Office Materials'],
  Digital: ['Website', 'Social Media', 'Email', 'Digital Ads', 'Mobile Applications'],
  Marketing: ['Flyers', 'Brochures', 'Posters', 'Banners', 'Presentations', 'Promotional Materials'],
};

const brandServices = [
  {
    title: 'Corporate Identity Design',
    text: 'Create a consistent visual identity that represents your business across important customer touchpoints.',
    tag: 'Available Service',
    bullets: ['Logo system', 'Color palette', 'Typography', 'Business cards', 'Letterheads'],
  },
  {
    title: 'Logo & Brand Development',
    text: 'Build a mark and brand direction that gives the business a stronger visual foundation and clearer recognition.',
    tag: 'Sample Brand',
    bullets: ['Discovery', 'Concept', 'Refinement', 'Final identity', 'Applications'],
  },
  {
    title: 'Marketing Collateral Design',
    text: 'Design promotional materials and communication assets that strengthen your brand across print and digital channels.',
    tag: 'Concept',
    bullets: ['Flyers', 'Brochures', 'Posters', 'Banners', 'Presentation decks'],
  },
  {
    title: 'Packaging & Label Design',
    text: 'Shape product presentation so the brand feels coherent, attractive and recognizable wherever it appears.',
    tag: 'Sample Packaging Concept',
    bullets: ['Product boxes', 'Bottle labels', 'Packaging', 'Retail presentation', 'Concept mockups'],
  },
  {
    title: 'Brand Strategy & Positioning',
    text: 'Clarify the brand purpose, audience, personality and message so the visual system has deeper strategic alignment.',
    tag: 'Illustrative Concept',
    bullets: ['Purpose', 'Audience', 'Position', 'Personality', 'Message'],
  },
];

const businessNeeds = [
  'New Brand',
  'Logo Redesign',
  'Complete Brand Identity',
  'Marketing Materials',
  'Packaging Design',
  'Brand Guidelines',
  'Digital Brand Assets',
  'Business Rebranding',
  'School/Institution Branding',
  'Custom Branding Requirement',
];

const needDirections = {
  'New Brand': 'Strategy → Brand story → Visual direction → Logo → Identity system → Brand applications',
  'Logo Redesign': 'Review → Brand audit → Concept exploration → Logo refinement → Final mark → Use guidelines',
  'Complete Brand Identity': 'Strategy → Logo → Colors → Typography → Stationery → Digital → Guidelines',
  'Marketing Materials': 'Message → Visual theme → Collateral design → Print and digital assets → Brand consistency review',
  'Packaging Design': 'Product story → Packaging structure → Visual hierarchy → Label system → Retail presentation',
  'Brand Guidelines': 'Brand principles → Usage rules → Design standards → Communication tone → Application examples',
  'Digital Brand Assets': 'Brand identity → Website look → Social visuals → Email templates → Online consistency',
  'Business Rebranding': 'Review current identity → Define direction → Refine message → Build new system → Apply across touchpoints',
  'School/Institution Branding': 'School values → Identity system → Communications → Signage → Student materials → Digital presence',
  'Custom Branding Requirement': 'Scope review → Brand direction → Materials list → Design system → Final applications',
};

const personalityOptions = ['Professional', 'Modern', 'Friendly', 'Bold', 'Minimal', 'Premium', 'Energetic', 'Trust-Oriented'];
const visualDirectionOptions = ['Clean', 'Corporate', 'Contemporary', 'Creative', 'Elegant', 'Minimalist'];
const logoStyles = ['Wordmark', 'Lettermark', 'Symbol', 'Combination Mark', 'Emblem'];
const paletteOptions = [
  { name: 'Aurora Blue', primary: '#173A9B', secondary: '#0879C9', accent: '#4917EC', bg: '#F5F7FB', text: '#0F172A' },
  { name: 'Cobalt Stone', primary: '#0F172A', secondary: '#334155', accent: '#4917EC', bg: '#F8FAFC', text: '#0F172A' },
  { name: 'Emerald Pulse', primary: '#166534', secondary: '#16A34A', accent: '#0EA5E9', bg: '#F0FDF4', text: '#0F172A' },
  { name: 'Amber Focus', primary: '#B45309', secondary: '#F59E0B', accent: '#DC2626', bg: '#FFFBEB', text: '#0F172A' },
];
const brandChecklist = [
  'Business name',
  'Business description',
  'Existing logo, if any',
  'Target audience',
  'Brand goals',
  'Preferred style',
  'Existing colors',
  'Competitor references',
  'Required brand materials',
  'Digital platforms',
  'Packaging requirements',
  'Print requirements',
  'Timeline',
  'Special requirements',
];

const faqData = [
  {
    q: 'What is business branding?',
    a: 'Branding is the combination of identity, strategy, communication and customer-facing applications that help an organization look coherent and memorable.',
  },
  {
    q: 'Can you create a logo?',
    a: 'Yes. Logo development can be part of a broader branding project depending on the business requirements and the intended applications.',
  },
  {
    q: 'Can you create a complete brand identity?',
    a: 'Yes. Complete identity work can include strategy, logo design, colors, typography, applications and visual guidelines based on the agreed scope.',
  },
  {
    q: 'Do you design business cards and brochures?',
    a: 'Yes. Marketing collateral such as business cards, brochures, posters and presentation materials can be created as part of the branding and promotional scope.',
  },
  {
    q: 'Do you design packaging and labels?',
    a: 'Packaging and label concepts can be developed when the brand needs product presentation, retail readiness or a stronger visual identity for physical goods.',
  },
  {
    q: 'Can you rebrand an existing business?',
    a: 'Yes. Existing identities can be reviewed, refreshed or repositioned depending on the goals, audience and current business direction.',
  },
  {
    q: 'Do you provide brand guidelines?',
    a: 'Brand guidelines can be developed as part of the project to define how the identity is used consistently across website, print, social media and other materials.',
  },
  {
    q: 'Can you brand schools?',
    a: 'Yes. School branding can include identity development, uniforms, signage, stationery, digital communication, event materials and other branded applications.',
  },
];

const coreBrandChecklist = [
  ['Aligned', 'Logo', 'Brand message stays consistent'],
  ['Needs Review', 'Website', 'Visual style needs closer alignment'],
  ['Not Defined', 'Packaging', 'Brand application still to be designed'],
  ['Aligned', 'Social Media', 'Profiles and visuals are in place'],
  ['Needs Review', 'Business Card', 'Brand elements need refinement'],
  ['Not Defined', 'Signage', 'Visual identity still being finalized'],
];

const galleryAssets = [
  { title: 'Logo concept board', tag: 'Sample Brand', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80' },
  { title: 'Brand board', tag: 'Concept Brand', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80' },
  { title: 'Business card mockup', tag: 'Sample Mockup', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80' },
  { title: 'Packaging concept', tag: 'Illustrative Identity', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80' },
  { title: 'Website identity', tag: 'Demo Project', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80' },
  { title: 'Social brand system', tag: 'Example Brand System', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80' },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className={light ? 'mb-3 text-xs font-black uppercase tracking-[0.24em] text-blue-100' : 'mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#0879C9]'}>
        {eyebrow}
      </p>
      <h2 className={light ? 'text-3xl font-black text-white md:text-4xl' : 'text-3xl font-black text-[#12004A] md:text-4xl'}>
        {title}
      </h2>
      {description ? <p className={light ? 'mt-4 text-base leading-7 text-blue-100/80' : 'mt-4 text-base leading-7 text-slate-600'}>{description}</p> : null}
    </div>
  );
}

export default function BusinessBranding() {
  const [activeTab, setActiveTab] = useState('Logo');
  const [selectedNeed, setSelectedNeed] = useState('Complete Brand Identity');
  const [selectedColor, setSelectedColor] = useState(paletteOptions[0]);
  const [selectedPersonality, setSelectedPersonality] = useState('Professional');
  const [selectedVisual, setSelectedVisual] = useState('Clean');
  const [selectedLogoStyle, setSelectedLogoStyle] = useState('Wordmark');
  const [selectedTouchpoint, setSelectedTouchpoint] = useState('Business Cards');
  const [selectedService, setSelectedService] = useState(0);
  const [checklist, setChecklist] = useState({
    name: true,
    description: true,
    audience: false,
    goals: true,
    style: false,
    colors: false,
    references: false,
    materials: true,
    platforms: false,
    packaging: false,
    print: false,
    timeline: false,
    requirements: false,
  });

  useEffect(() => {
    document.title = 'ILPHOTEX Brand Identity Studio | Branding Services Rwanda';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Explore ILPHOTEX branding services in Rwanda for corporate identity, logo design, brand strategy, packaging, digital branding and school identity support.'
      );
    }
  }, []);

  const activeBrandTab = touchpointTabs.find((item) => item.key === activeTab) || touchpointTabs[0];

  const toggleChecklist = (key) => {
    setChecklist((current) => ({ ...current, [key]: !current[key] }));
  };

  return (
    <div className="bg-[#F5F7FB] text-slate-800">
      <style>{`
        .brand-panel { box-shadow: 0 26px 70px rgba(73, 23, 236, 0.12); }
        .brand-card { background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(245,247,251,0.96)); }
        .soft-grid { background-image: linear-gradient(rgba(82,99,138,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(82,99,138,0.06) 1px, transparent 1px); background-size: 22px 22px; }
      `}</style>

      <section className="relative overflow-hidden bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(8,121,201,0.18),transparent_28%),radial-gradient(circle_at_left,_rgba(73,23,236,0.22),transparent_35%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-blue-100">
              <HiPaintBrush className="text-[#7dd3fc]" size={16} />
              ILPHOTEX Brand Identity Studio
            </div>
            <h1 className="max-w-xl text-4xl font-black tracking-tight text-white md:text-5xl xl:text-6xl">
              Build a Brand People Can Recognize and Remember.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Professional branding solutions that bring your business identity together—from strategy and logo design to marketing materials, packaging, and digital experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#0879C9] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#0879C9]/25 transition hover:-translate-y-0.5 hover:bg-[#0a8fe5]">
                Build Your Brand <HiArrowLongRight size={18} />
              </Link>
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
                Request a Quote
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Identity</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Strategy</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Applications</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">Consistency</span>
            </div>
          </div>

          <div className="brand-panel relative rounded-[30px] border border-white/10 bg-white/6 p-4 backdrop-blur-xl">
            <div className="soft-grid rounded-[24px] border border-slate-200/70 bg-[#F5F7FB] p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">SAMPLE BRAND SYSTEM</p>
                  <h3 className="mt-1 text-xl font-black text-[#12004A]">Northstar Studio</h3>
                </div>
                <span className="rounded-full bg-[#F5F7FB] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                  Sample Brand
                </span>
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                {touchpointTabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={
                      activeTab === tab.key
                        ? 'rounded-full bg-[#173A9B] px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-white'
                        : 'rounded-full bg-white px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
                    }
                  >
                    {tab.key}
                  </button>
                ))}
              </div>

              <div className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{activeBrandTab.badge}</p>
                    <h4 className="mt-2 text-xl font-black text-[#12004A]">{activeBrandTab.title}</h4>
                  </div>
                  <div className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                    {activeBrandTab.key}
                  </div>
                </div>

                {activeTab === 'Logo' && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1.2fr]">
                    <div className="rounded-2xl bg-[#0f172a] p-5 text-center text-white">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl font-black">N</div>
                      <p className="text-xl font-black tracking-[0.24em]">NORTHSTAR</p>
                    </div>
                    <div className="space-y-3">
                      <div className="rounded-xl bg-[#F5F7FB] p-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Brand voice</p>
                        <p className="mt-2 text-sm font-semibold text-[#12004A]">Confident, modern and clear.</p>
                      </div>
                      <div className="rounded-xl bg-[#edf6ff] p-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Visual application</p>
                        <p className="mt-2 text-sm font-semibold text-[#12004A]">Website, signage and stationery.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'Colors' && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {['#4917EC', '#173A9B', '#0879C9', '#F5F7FB', '#16A34A', '#F59E0B'].map((color) => (
                      <div key={color} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                        <div className="h-12 rounded-xl" style={{ backgroundColor: color }} />
                        <p className="mt-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">{color}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Typography' && (
                  <div className="mt-5 space-y-4">
                    <div className="rounded-2xl bg-[#F5F7FB] p-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Display heading</p>
                      <p className="mt-2 text-3xl font-black text-[#12004A]">Build the future</p>
                    </div>
                    <div className="rounded-2xl bg-[#F5F7FB] p-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Body copy</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">A thoughtful brand voice makes communication more recognizable and easier to trust.</p>
                    </div>
                  </div>
                )}

                {activeTab === 'Stationery' && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Business card</p>
                      <div className="mt-3 rounded-2xl bg-[#12004A] p-4 text-white">
                        <p className="text-lg font-black">Northstar</p>
                        <p className="mt-2 text-[11px] text-blue-100">Strategy + Design</p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Letterhead</p>
                      <div className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                        <p className="text-sm font-black text-[#12004A]">Northstar Studio</p>
                        <p className="mt-2 text-[11px] text-slate-500">Professional communication system</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'Digital' && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#0F172A] p-4 text-white">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Website</p>
                      <p className="mt-2 text-sm font-semibold">Modern service-led experience</p>
                    </div>
                    <div className="rounded-2xl bg-[#edf6ff] p-4 text-[#12004A]">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Social</p>
                      <p className="mt-2 text-sm font-semibold">Digital content in a consistent visual language</p>
                    </div>
                  </div>
                )}

                {activeTab === 'Packaging' && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#F5F7FB] p-4 ring-1 ring-slate-200">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Box concept</p>
                      <div className="mt-3 rounded-2xl bg-[#173A9B] p-4 text-white">
                        <p className="text-sm font-black">Northstar</p>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#F5F7FB] p-4 ring-1 ring-slate-200">
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Label system</p>
                      <div className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                        <p className="text-sm font-black text-[#12004A]">Premium product identity</p>
                      </div>
                    </div>
                  </div>
                )}

                <p className="mt-5 text-sm leading-6 text-slate-600">{activeBrandTab.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A brand is more than a logo"
            title="A Brand Is More Than a Logo."
            description="A complete brand identity connects the business purpose, communication style, visual system and customer experience into a clear and recognizable presence."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {[
              ['Strategy', 'What the business stands for.', HiLightBulb],
              ['Identity', 'How the business looks and feels.', HiSwatch],
              ['Communication', 'How the business speaks.', HiDocumentText],
              ['Experience', 'How customers encounter the brand.', HiGlobeAlt],
              ['Consistency', 'How the identity stays recognizable.', HiCheckCircle],
            ].map(([title, text, Icon]) => (
              <div key={title} className="brand-card rounded-[26px] border border-slate-200 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf6ff] text-[#173A9B] ring-1 ring-[#dce9ff]">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-black text-[#12004A]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Your brand touchpoints"
            title="Your Brand Touchpoints"
            description="A brand becomes more memorable when it feels consistent across both physical and digital touchpoints."
          />

          <div className="mt-10 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5">
              <div className="space-y-3">
                {Object.entries(touchpointGroups).map(([group, items]) => (
                  <div key={group}>
                    <h3 className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">{group}</h3>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {items.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSelectedTouchpoint(item)}
                          className={
                            selectedTouchpoint === item
                              ? 'rounded-2xl bg-[#173A9B] p-3 text-left text-sm font-black text-white shadow-lg shadow-[#173A9B]/15'
                              : 'rounded-2xl border border-slate-200 bg-white p-3 text-left text-sm font-semibold text-[#12004A] hover:border-[#0879C9] hover:bg-[#edf6ff]'
                          }
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] to-white p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Selected touchpoint</p>
                  <h3 className="mt-2 text-2xl font-black text-[#12004A]">{selectedTouchpoint}</h3>
                </div>
                <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample application</span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#12004A] p-4 text-white">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Application</p>
                  <p className="mt-2 text-sm font-semibold">Brand message applied consistently across the material.</p>
                </div>
                <div className="rounded-2xl bg-[#edf6ff] p-4 text-[#12004A]">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Style</p>
                  <p className="mt-2 text-sm font-semibold">Modern, professional and clear.</p>
                </div>
                <div className="rounded-2xl bg-[#F5F7FB] p-4 ring-1 ring-slate-200 sm:col-span-2">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Example usage</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">A business card, social post or signage can reinforce the same identity system when the logo, colors and typography remain consistent.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Branding service explorer"
            title="Branding Service Explorer"
            description="Brand work is not only about a logo. It includes strategy, visual language, communications and how the identity is applied across real touchpoints."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {brandServices.map((service, index) => (
              <article
                key={service.title}
                className={
                  selectedService === index
                    ? 'rounded-[28px] border border-[#173A9B] bg-gradient-to-br from-[#edf6ff] to-white p-5 shadow-[0_20px_50px_rgba(23,58,155,0.08)]'
                    : 'rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl'
                }
              >
                <button type="button" onClick={() => setSelectedService(index)} className="w-full text-left">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#173A9B] text-white">
                      {index === 0 ? <HiBuildingOffice2 size={22} /> : index === 1 ? <HiPaintBrush size={22} /> : index === 2 ? <HiMegaphone size={22} /> : index === 3 ? <HiSparkles size={22} /> : <HiPresentationChartLine size={22} />}
                    </div>
                    <span className="rounded-full bg-[#F5F7FB] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-[#12004A]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{service.text}</p>
                </button>

                <div className="mt-5 rounded-2xl bg-[#F5F7FB] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample identity system</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.bullets.map((item) => (
                      <span key={item} className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What does your business need?"
            title="What Does Your Business Need?"
            description="Select a need to explore a possible branding direction without forcing a single approach."
          />

          <div className="mt-10 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-3">
              {businessNeeds.map((need) => (
                <button
                  key={need}
                  type="button"
                  onClick={() => setSelectedNeed(need)}
                  className={
                    selectedNeed === need
                      ? 'rounded-2xl border border-[#173A9B] bg-[#173A9B] p-4 text-left text-white shadow-lg shadow-[#173A9B]/15'
                      : 'rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 text-left text-[#12004A] transition hover:border-[#0879C9] hover:bg-white'
                  }
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-sm font-black">{need}</span>
                    <HiArrowLongRight size={16} />
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-[#F5F7FB] via-white to-[#edf6ff] p-6 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <span className="inline-flex rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">
                Illustrative Branding Direction
              </span>
              <h3 className="mt-4 text-2xl font-black text-[#12004A]">{selectedNeed}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">{needDirections[selectedNeed]}</p>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap gap-2">
                  {needDirections[selectedNeed].split('→').map((item) => (
                    <span key={item} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">
                      {item.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Brand builder experience"
            title="Build a Brand Identity"
            description="Explore a concept direction and see how different brand choices shape the overall identity tone and application."
          />

          <div className="mt-10 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6 rounded-[30px] border border-slate-200 bg-[#F5F7FB] p-5">
              <div>
                <p className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Brand personality</p>
                <div className="flex flex-wrap gap-2">
                  {personalityOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedPersonality(option)}
                      className={
                        selectedPersonality === option
                          ? 'rounded-full bg-[#173A9B] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-white'
                          : 'rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-slate-600'
                      }
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Visual direction</p>
                <div className="flex flex-wrap gap-2">
                  {visualDirectionOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedVisual(option)}
                      className={
                        selectedVisual === option
                          ? 'rounded-full bg-[#0879C9] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-white'
                          : 'rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-slate-600'
                      }
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Logo style</p>
                <div className="flex flex-wrap gap-2">
                  {logoStyles.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedLogoStyle(option)}
                      className={
                        selectedLogoStyle === option
                          ? 'rounded-full bg-[#12004A] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-white'
                          : 'rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-slate-600'
                      }
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(18,0,74,0.06)]">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Interactive Brand Concept</p>
                  <h3 className="mt-2 text-2xl font-black text-[#12004A]">Northstar Studio</h3>
                </div>
                <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                  Demo
                </span>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="rounded-[26px] p-5" style={{ background: `linear-gradient(135deg, ${selectedColor.primary}, ${selectedColor.secondary})` }}>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl font-black text-white">N</div>
                  <p className="mt-5 text-2xl font-black tracking-[0.2em] text-white">NORTHSTAR</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-blue-100">{selectedLogoStyle}</p>
                </div>
                <div className="space-y-3">
                  <div className="rounded-2xl bg-[#F5F7FB] p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Personality</p>
                    <p className="mt-2 text-sm font-bold text-[#12004A]">{selectedPersonality}</p>
                  </div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Visual direction</p>
                    <p className="mt-2 text-sm font-bold text-[#12004A]">{selectedVisual}</p>
                  </div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-4 ring-1 ring-slate-200">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Typography</p>
                    <p className="mt-2 text-sm font-bold text-[#12004A]">Modern sans-serif + strong display</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Brand guideline preview"
            title="Sample Brand Guideline"
            description="A practical brand guide helps organize how the identity is used consistently across design and communication channels."
            light
          />

          <div className="mt-10 rounded-[30px] border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-7">
            <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
              <div className="space-y-3">
                {[
                  '01 — Brand Overview',
                  '02 — Logo Usage',
                  '03 — Color Palette',
                  '04 — Typography',
                  '05 — Imagery',
                  '06 — Iconography',
                  '07 — Layout',
                  '08 — Brand Voice',
                  '09 — Applications',
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white">
                    {item}
                  </div>
                ))}
              </div>

              <div className="rounded-[26px] bg-white p-6">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">Sample brand guideline</p>
                    <h3 className="mt-2 text-2xl font-black text-[#12004A]">Northstar Studio</h3>
                  </div>
                  <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                    Brand Direction
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#F5F7FB] p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Overview</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">A professional, clear and modern identity designed for audiences seeking clarity, trust and growth.</p>
                  </div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Voice</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">Straightforward, credible and focused.</p>
                  </div>
                  <div className="rounded-2xl bg-[#F5F7FB] p-4 sm:col-span-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Color palette</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {['#4917EC', '#173A9B', '#0879C9', '#F5F7FB', '#16A34A'].map((color) => (
                        <div key={color} className="flex items-center gap-2">
                          <span className="h-7 w-7 rounded-full ring-1 ring-slate-200" style={{ backgroundColor: color }} />
                          <span className="text-xs font-bold text-slate-600">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Color palette experience"
            title="Color Palette Experience"
            description="Color decisions help shape how a brand feels and how clearly it stands out in a crowded market."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {paletteOptions.map((palette) => (
              <button
                key={palette.name}
                type="button"
                onClick={() => setSelectedColor(palette)}
                className={
                  selectedColor.name === palette.name
                    ? 'rounded-[28px] border border-[#173A9B] bg-[#173A9B] p-4 text-left text-white shadow-lg shadow-[#173A9B]/15'
                    : 'rounded-[28px] border border-slate-200 bg-white p-4 text-left text-[#12004A] transition hover:-translate-y-1 hover:shadow-lg'
                }
              >
                <div className="flex gap-2">
                  {[palette.primary, palette.secondary, palette.accent, palette.bg].map((color) => (
                    <span key={color} className="h-10 flex-1 rounded-xl" style={{ backgroundColor: color }} />
                  ))}
                </div>
                <p className="mt-4 text-lg font-black">{palette.name}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] opacity-75">HEX · RGB · Application</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Typography system"
            title="Typography That Creates Hierarchy"
            description="Typography helps the brand feel organized, modern and credible. A clear system makes communication easier to understand."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Display heading</p>
              <h3 className="mt-3 text-5xl font-black text-[#12004A]">Build with clarity</h3>
              <p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Heading</p>
              <h4 className="mt-2 text-3xl font-black text-[#12004A]">Strong, confident visual hierarchy</h4>
              <p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Subheading</p>
              <p className="mt-2 text-xl font-bold text-[#12004A]">Clean, persuasive and structured</p>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Body</p>
              <p className="mt-3 text-base leading-7 text-slate-600">Brand communication works better when the typographic rhythm is consistent. Clear headlines, readable body content and stronger spacing help the audience focus on the message.</p>
              <p className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Caption</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">Small details create trust</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Before & after brand transformation"
            title="Illustrative Example"
            description="A sample before-and-after concept for demonstrating how an inconsistent brand can become a clearer, more unified identity system."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#DC2626]">Before — Inconsistent Brand</p>
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl bg-[#F5F7FB] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">Logo</p>
                  <p className="mt-2 text-lg font-black text-slate-400">Old mark</p>
                </div>
                <div className="rounded-2xl bg-[#F5F7FB] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">Colors</p>
                  <div className="mt-3 flex gap-2">
                    {['#94A3B8', '#E2E8F0', '#F8FAFC'].map((color) => (
                      <span key={color} className="h-8 flex-1 rounded-xl" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F5F7FB] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">Materials</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Mixed visual tone and inconsistent communication.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[30px] border border-[#173A9B] bg-gradient-to-br from-[#edf6ff] to-white p-5 shadow-[0_20px_50px_rgba(23,58,155,0.08)]">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">After — Unified Brand System</p>
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Logo</p>
                  <p className="mt-2 text-lg font-black text-[#12004A]">Northstar</p>
                </div>
                <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Colors</p>
                  <div className="mt-3 flex gap-2">
                    {['#4917EC', '#173A9B', '#0879C9', '#F5F7FB'].map((color) => (
                      <span key={color} className="h-8 flex-1 rounded-xl" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Materials</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Clear, consistent and more recognizable across touchpoints.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Brand consistency checker"
            title="Does Your Brand Look Consistent?"
            description="This is a demo interface used to explore the idea of brand consistency across different customer-facing materials."
          />

          <div className="mt-10 rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(18,0,74,0.06)]">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">Demo Interface</p>
                <h3 className="mt-2 text-2xl font-black text-[#12004A]">Brand Consistency Overview</h3>
              </div>
              <span className="rounded-full bg-[#F5F7FB] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample review</span>
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {coreBrandChecklist.map(([status, item, note]) => (
                <div key={item} className="rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className={status === 'Aligned' ? 'rounded-full bg-[#ecfdf5] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#166534]' : status === 'Needs Review' ? 'rounded-full bg-[#fff7ed] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#9a5800]' : 'rounded-full bg-[#fef2f2] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#991b1b]'}>{status}</span>
                    <span className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">{item}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Brand application showcase"
            title="One Brand → Many Touchpoints"
            description="The same identity can appear on a business card, social channel, packaging, corporate document, signage or website if the system remains clear and consistent."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {galleryAssets.map((asset) => (
              <div key={asset.title} className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
                <img src={asset.image} alt={asset.title} className="h-64 w-full object-cover" />
                <div className="flex items-center justify-between gap-3 p-4">
                  <span className="text-lg font-black text-[#12004A]">{asset.title}</span>
                  <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{asset.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="School & institution branding"
                title="Branding for Schools & Institutions"
                description="A school identity can extend across uniforms, stationery, signage, digital communication and event materials to become more recognizable and consistent."
              />
              <div className="mt-8 rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#173A9B]">Sample School Brand System</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {['School logo', 'Uniforms', 'Exercise books', 'Student IDs', 'Signage', 'Certificates', 'Prospectus', 'Website', 'Social media', 'Event banners', 'School bus', 'Office stationery'].map((item) => (
                    <div key={item} className="rounded-2xl bg-white p-3 text-sm font-semibold text-[#12004A] ring-1 ring-slate-200">{item}</div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="When your business is ready for a new identity"
                title="When Your Business Is Ready for a New Identity."
                description="Rebranding can be appropriate when a business direction, audience, offering or visual system has changed and the current identity no longer fits."
              />
              <div className="mt-8 rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-6">
                <div className="space-y-3">
                  {['Current identity → Brand strategy', 'New direction → Visual refinement', 'Applications → Guidelines', 'Business update → Communication consistency'].map((item) => (
                    <div key={item} className="rounded-2xl bg-white p-3 text-sm font-semibold text-[#12004A] ring-1 ring-slate-200">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Brand strategy workspace"
            title="Brand Strategy Workspace — Demo"
            description="A conceptual planning space for organizing the purpose, audience, personality and message behind a stronger brand identity."
          />

          <div className="mt-10 rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(18,0,74,0.06)] sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0879C9]">DEMO WORKSPACE</p>
                <h3 className="mt-2 text-2xl font-black text-[#12004A]">Brand direction overview</h3>
              </div>
              <span className="rounded-full bg-[#edf6ff] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample</span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[
                ['Brand Purpose', 'To provide clear, trustworthy and modern service experiences.'],
                ['Target Audience', 'Business owners, school communities and service-focused customers.'],
                ['Brand Position', 'Consistent, strategic and confident.'],
                ['Brand Personality', 'Professional, approachable and credible.'],
                ['Brand Voice', 'Clear, direct and confident.'],
                ['Key Message', 'A stronger identity helps the audience understand the value more quickly.'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Branding workflow"
            title="From Discovery to Application"
            description="A brand project often flows through a clear sequence of discovery, definition, design, rollout and refinement."
            light
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            {[
              ['Discover', 'Understand the business, audience and communication need.'],
              ['Define', 'Clarify goals, personality and positioning.'],
              ['Design', 'Develop the visual identity and design system.'],
              ['Apply', 'Extend the brand across key materials and channels.'],
              ['Document', 'Create brand guidelines and standards.'],
              ['Refine', 'Review and improve the identity system over time.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[24px] border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xs font-black text-white">{title.slice(0, 1)}</div>
                <h3 className="text-lg font-black text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Branding project planner"
            title="Branding Project Planner"
            description="A simple planning interface to shape the project direction before beginning a formal inquiry or quote request."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Step 1 — Business Type</p>
              <div className="mt-4 space-y-2">
                {['Startup', 'Small Business', 'Company', 'NGO', 'School', 'Institution', 'Product Brand', 'Event', 'Personal Brand'].map((item) => (
                  <button key={item} type="button" className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm font-semibold text-[#12004A]">{item}</button>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Step 2 — Branding Need</p>
              <div className="mt-4 space-y-2">
                {['New Brand', 'Rebrand', 'Logo', 'Identity', 'Packaging', 'Marketing Materials', 'Digital Branding'].map((item) => (
                  <button key={item} type="button" className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm font-semibold text-[#12004A]">{item}</button>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-[#edf6ff] to-white p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Step 3 — Brand Touchpoints</p>
              <div className="mt-4 space-y-2">
                {['Website', 'Social Media', 'Stationery', 'Packaging', 'Uniform', 'Signage', 'Vehicle', 'Advertising', 'Printed Materials'].map((item) => (
                  <button key={item} type="button" className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm font-semibold text-[#12004A]">{item}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Brand asset library"
            title="Brand Asset Library"
            description="Sample asset categories showing how identity elements can be organized and reused across brand applications."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Identity', 'Logos, color palette, typography'],
              ['Print', 'Business cards, flyers, brochures, posters'],
              ['Digital', 'Social media, website, email'],
              ['Physical', 'Packaging, signage, uniforms, vehicles'],
            ].map(([title, content]) => (
              <div key={title} className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf6ff] text-[#173A9B]">
                  {title === 'Identity' ? <HiPaintBrush size={22} /> : title === 'Print' ? <HiDocumentText size={22} /> : title === 'Digital' ? <HiGlobeAlt size={22} /> : <HiBuildingOffice2 size={22} />}
                </div>
                <h3 className="text-xl font-black text-[#12004A]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Branding package concepts"
            title="Sample Package Structure"
            description="These are conceptual package structures and not fixed pricing or commercial packages unless officially defined by the business."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Identity Starter', 'Logo + Color Direction + Typography + Basic Applications'],
              ['Complete Brand Identity', 'Strategy + Logo + Visual Identity + Brand Guidelines + Core Applications'],
              ['Brand Refresh', 'Existing Brand Review + Visual Refinement + Updated Applications'],
              ['Business Launch Identity', 'Brand Strategy + Identity + Marketing Materials + Digital Assets'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="inline-flex rounded-full bg-[#edf6ff] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample package</span>
                <h3 className="mt-4 text-xl font-black text-[#12004A]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Before starting your project"
            title="What We Need From You"
            description="A few basic inputs help shape the branding direction and project scope."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {brandChecklist.map((item, index) => (
              <label key={item} className="flex cursor-pointer items-start gap-3 rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-4">
                <input type="checkbox" checked={Object.values(checklist)[index]} onChange={() => toggleChecklist(Object.keys(checklist)[index])} className="mt-1 h-4 w-4 rounded border-slate-300 text-[#173A9B] focus:ring-[#173A9B]" />
                <span className="text-sm font-medium text-[#12004A]">{item}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(18,0,74,0.06)] sm:p-8">
          <SectionHeading
            eyebrow="Brand discovery questions"
            title="A Clearer Brand Conversation"
            description="This discovery interface helps gather the key information needed to shape a strong brand direction."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              'What does your business do?',
              'Who are you trying to reach?',
              'What should customers feel when they see your brand?',
              'What makes your business different?',
              'Where will the brand be used?',
              'What materials do you need?',
            ].map((question) => (
              <div key={question} className="rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-4 text-sm font-semibold text-[#12004A]">
                {question}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#12004A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Branding gallery"
            title="Branding Concepts in Context"
            description="A visual preview of how branding assets can appear across identity, digital and product-facing experiences."
            light
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {galleryAssets.map((asset) => (
              <div key={asset.title} className="overflow-hidden rounded-[26px] border border-white/10 bg-white/5">
                <img src={asset.image} alt={asset.title} className="h-64 w-full object-cover" />
                <div className="flex items-center justify-between gap-3 p-4">
                  <span className="text-lg font-black text-white">{asset.title}</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-blue-100">{asset.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Neutral service comparison"
            title="Choosing the Right Branding Scope"
            description="Different organizations need different combinations of identity work depending on their goal, audience and communication requirements."
          />

          <div className="mt-10 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="bg-[#F5F7FB] text-[#173A9B]">
                  <tr>
                    <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Service</th>
                    <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Main Focus</th>
                    <th className="px-5 py-4 text-xs font-black uppercase tracking-[0.2em]">Typical Deliverables</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Corporate Identity', 'Consistent business identity', 'Logo, colors, typography, stationery'],
                    ['Logo Development', 'Core visual mark', 'Logo concepts and applications'],
                    ['Marketing Collateral', 'Promotional materials', 'Flyers, brochures, posters, banners'],
                    ['Packaging & Labels', 'Product presentation', 'Packaging and label concepts'],
                    ['Brand Strategy', 'Strategic direction', 'Audience, positioning, personality, messaging'],
                  ].map(([service, focus, deliverables]) => (
                    <tr key={service} className="border-t border-slate-200">
                      <td className="px-5 py-4 text-sm font-black text-[#12004A]">{service}</td>
                      <td className="px-5 py-4 text-sm text-slate-600">{focus}</td>
                      <td className="px-5 py-4 text-sm text-slate-600">{deliverables}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Branding and marketing connection"
            title="Your Brand Becomes the Foundation for Your Marketing."
            description="Brand identity creates the visual and strategic foundation that helps content, communications and campaigns feel coherent."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-7">
            {['Brand Identity', 'Content', 'Marketing Materials', 'Website', 'Social Media', 'Advertising', 'Customer Experience'].map((item, index) => (
              <div key={item} className="rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-4 text-center text-sm font-black text-[#12004A]">
                {item}
                {index < 6 ? <div className="mt-3 text-center text-[#173A9B]">↓</div> : null}
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/business/marketing-promotion" className="inline-flex items-center gap-2 text-sm font-black text-[#173A9B] underline">
              Explore ILPHOTEX Marketing & Promotion <HiArrowLongRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Branding and website connection"
                title="Brand Identity → Website Design"
                description="A defined brand identity helps a website feel coherent, memorable and more aligned with its audience."
              />
              <div className="mt-8 rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-6">
                <div className="flex flex-wrap gap-2">
                  {['Logo', 'Colors', 'Typography', 'Photography Style', 'Messaging', 'UI Components', 'Website'].map((item) => (
                    <span key={item} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 ring-1 ring-slate-200">{item}</span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Branding and printing connection"
                title="Take Your Brand From Screen to Print."
                description="Brand consistency becomes especially useful when identity elements are translated into business materials, brochures, posters and branded documents."
              />
              <div className="mt-8 rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-6">
                <div className="flex flex-wrap gap-2">
                  {['Brand Identity', 'Business Cards', 'Brochures', 'Posters', 'Banners', 'School Materials', 'Packaging'].map((item) => (
                    <span key={item} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 ring-1 ring-slate-200">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why ILPHOTEX"
            title="Integrated Digital + Creative Services"
            description="Branding can work naturally with ILPHOTEX’s broader digital, printing and business services to help a business present itself more clearly across channels."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Practical Brand Systems', 'Focus on creating identities that can be applied across real-world touchpoints.'],
              ['Flexible Scope', 'Customers can request individual branding services or a broader identity project.'],
              ['One Connected Ecosystem', 'Branding can support websites, marketing, school services and other digital needs.'],
              ['Clearer Identity', 'Brand design can help a business communicate more consistently and confidently.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf6ff] text-[#173A9B]">
                  {title === 'Practical Brand Systems' ? <HiAcademicCap size={22} /> : title === 'Flexible Scope' ? <HiArrowTrendingUp size={22} /> : title === 'One Connected Ecosystem' ? <HiUsers size={22} /> : <HiSparkles size={22} />}
                </div>
                <h3 className="text-lg font-black text-[#12004A]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#12004A] via-[#173A9B] to-[#0879C9] p-8 text-white shadow-[0_30px_80px_rgba(23,58,155,0.25)] sm:p-10">
          <SectionHeading
            eyebrow="Request a branding quote"
            title="Ready to Build a Stronger Brand Identity?"
            description="Tell us about your business, your audience and the brand materials you need. We can help structure a branding solution around your requirements."
            light
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#173A9B] transition hover:-translate-y-0.5 hover:bg-[#edf6ff]">
              Request a Quote <HiArrowLongRight size={18} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
              Start a Brand Conversation
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[30px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(18,0,74,0.06)] sm:p-8">
          <SectionHeading
            eyebrow="Branding request form"
            title="Tell Us About Your Branding Project"
            description="This form helps collect the basic project information needed to explore a branding direction."
          />

          <form className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              ['Name', 'text'],
              ['Business/Organization', 'text'],
              ['Email', 'email'],
              ['Phone', 'tel'],
              ['Business Type', 'text'],
              ['Branding Need', 'text'],
            ].map(([label, type]) => (
              <label key={label} className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">{label}</span>
                <input type={type} className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
              </label>
            ))}

            <label className="block md:col-span-2">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Existing Brand?</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Required Deliverables</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Digital Requirements</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Print Requirements</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Packaging Requirements</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Preferred Style</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Timeline</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Additional Requirements</span>
              <input type="text" className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3.5 text-sm text-slate-700 outline-none transition focus:border-[#173A9B]" />
            </label>

            <div className="md:col-span-2 mt-2 flex justify-end">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 text-sm font-black text-white transition hover:bg-[#12004A]">
                Send Request <HiArrowLongRight size={18} />
              </Link>
            </div>
          </form>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions About Branding Support"
            description="Helpful answers for customers thinking about identity design, brand strategy and communication consistency."
          />

          <div className="mt-10 space-y-3">
            {faqData.map(({ q, a }) => (
              <details key={q} className="group rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm open:bg-[#F5F7FB]">
                <summary className="cursor-pointer list-none text-left text-lg font-black text-[#12004A]">{q}</summary>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0B0F1A] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0ea5e9] p-7 text-white sm:p-10">
          <SectionHeading
            eyebrow="Final brand message"
            title="A strong brand is not only something people see. It is a consistent identity that connects strategy, design, communication, and customer experience."
            light
          />

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-[#173A9B] transition hover:-translate-y-0.5 hover:bg-[#edf6ff]">
              Request a Quote <HiArrowLongRight size={18} />
            </Link>
            <Link to="/services" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/10">
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
