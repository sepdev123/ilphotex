import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiBuildingOffice2,
  HiCheckCircle,
  HiChevronDown,
  HiCircleStack,
  HiClipboardDocumentList,
  HiCodeBracket,
  HiDevicePhoneMobile,
  HiDocumentText,
  HiEye,
  HiFlag,
  HiGlobeAlt,
  HiPaintBrush,
  HiPencilSquare,
  HiShieldCheck,
  HiShoppingBag,
  HiSparkles,
  HiStar,
  HiTruck,
  HiUserGroup,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';

const heroMaterials = [
  { key: 'Logo', label: 'Logo', theme: 'from-[#4917EC] to-[#173A9B]', tone: '#f4f7ff' },
  { key: 'Business Card', label: 'Business Card', theme: 'from-[#173A9B] to-[#0879C9]', tone: '#edf7ff' },
  { key: 'Flyer', label: 'Flyer', theme: 'from-[#f59e0b] to-[#0879C9]', tone: '#fff7ed' },
  { key: 'Social Media', label: 'Social Media', theme: 'from-[#0879C9] to-[#4917EC]', tone: '#eff6ff' },
  { key: 'Packaging', label: 'Packaging', theme: 'from-[#173A9B] to-[#4917EC]', tone: '#f5f3ff' },
];

const designServices = [
  {
    title: 'Logo & Brand Identity Design',
    description: 'Creative logo and identity solutions designed to give your organization a clear and recognizable visual presence.',
    cta: 'Explore Identity',
    accent: 'from-[#4917EC] to-[#173A9B]',
    preview: 'identity',
  },
  {
    title: 'Corporate Branding Solutions',
    description: 'Consistent visual materials that help your organization present a professional identity across its communication channels.',
    cta: 'View Branding',
    accent: 'from-[#173A9B] to-[#0879C9]',
    preview: 'corp',
  },
  {
    title: 'Marketing Collateral Design',
    description: 'Professional marketing materials designed to communicate your products, services, campaigns and messages effectively.',
    cta: 'See Collateral',
    accent: 'from-[#0879C9] to-[#4ec3ff]',
    preview: 'marketing',
  },
  {
    title: 'Digital Brand Assets',
    description: 'Visual content designed for websites, social media, digital campaigns and other online platforms.',
    cta: 'Explore Assets',
    accent: 'from-[#0d7fe0] to-[#4917EC]',
    preview: 'digital',
  },
  {
    title: 'Brand Style Guide Creation',
    description: 'A practical guide that defines how your brand should look and communicate consistently.',
    cta: 'View Guide',
    accent: 'from-[#173A9B] to-[#4917EC]',
    preview: 'guide',
  },
];

const designCategories = [
  ['Logo', 'Unique logo directions for brands, schools, institutions and products.', 'logo'],
  ['Business Card', 'Professional cards that leave a strong, memorable first impression.', 'card'],
  ['Letterhead', 'Strong stationery for formal communication and business credibility.', 'letterhead'],
  ['Flyer', 'Campaign flyers that turn attention into action.', 'flyer'],
  ['Poster', 'Bold visual communication for announcements, events and promotions.', 'poster'],
  ['Brochure', 'Well-structured brand storytelling in print and digital formats.', 'brochure'],
  ['Banner', 'Large-format graphics for events, storefronts and activations.', 'banner'],
  ['Social Media Graphics', 'Consistent social assets designed for online visibility and engagement.', 'social'],
  ['Presentation', 'Corporate presentations with branded visuals and clear storytelling.', 'presentation'],
  ['Certificate', 'Professional recognition materials for schools and institutions.', 'certificate'],
  ['Packaging', 'Packaging visuals that improve product recognition and shelf appeal.', 'packaging'],
  ['Uniform Branding', 'Branded apparel and uniforms that strengthen organization identity.', 'uniform'],
  ['T-Shirt Design', 'Promotional and team apparel graphics with practical branding use.', 'shirt'],
  ['School Branding', 'School identity systems for students, staff, communication and events.', 'school'],
  ['Vehicle Branding', 'On-the-road branding for visibility, recognition and trust.', 'vehicle'],
  ['Signage', 'Visible brand communication for entrances, offices, shops and events.', 'signage'],
];

const brandSteps = [
  ['STEP 1', 'Logo', 'A distinct mark that expresses the brand character and positioning.', 'logo'],
  ['STEP 2', 'Color Palette', 'A consistent palette that supports recognition and visual balance.', 'colors'],
  ['STEP 3', 'Typography', 'Fonts and hierarchy that keep communication clear and professional.', 'typography'],
  ['STEP 4', 'Business Card', 'Primary contact materials aligned with the brand system.', 'card'],
  ['STEP 5', 'Social Media', 'Digital content that keeps the brand visible and consistent online.', 'social'],
  ['STEP 6', 'Packaging / Uniform', 'Real-world applications that carry the identity beyond the screen.', 'packaging'],
];

const faqList = [
  ['Can you design a logo from scratch?', 'Yes. We can create a custom logo based on your brand values, audience and communication goals.'],
  ['Can you redesign an existing logo?', 'Yes. We can refresh, modernize or restructure a logo while preserving elements that still support the brand.'],
  ['Can you create a complete brand identity?', 'Yes. We can build a full identity system including logo, colors, typography, stationery and digital assets based on your scope.'],
  ['Can you design school branding?', 'Yes. We design school identities, uniforms, certificates, reports, banners and communication materials for schools and institutions.'],
  ['Can you design social media graphics?', 'Yes. We create branded social content for posts, campaigns, announcements, and profile visuals.'],
  ['Can you design flyers and brochures?', 'Yes. We design print and digital marketing materials for events, services, promotions and organized messaging.'],
  ['Can you design uniforms and T-shirts?', 'Yes. We can create apparel branding for teams, schools, events and organizations.'],
  ['Can you prepare designs for printing?', 'Yes. We prepare print-ready artwork and production-friendly layouts depending on the agreed scope and file requirements.'],
  ['Can you create a brand style guide?', 'Yes. We can create a practical guide covering logo usage, colors, typography, spacing and brand application examples.'],
  ['Can you work with an existing brand identity?', 'Yes. We can support and extend an existing brand system while keeping it consistent and polished.'],
  ['How much do graphic design services cost?', 'The cost depends on the scope, deliverables, revisions and usage requirements. We can discuss the most suitable package for your needs.'],
];

const portfolioProjects = [
  ['Corporate Brand', 'A modern corporate identity system for a professional service-focused business.', 'corporate'],
  ['School Brand', 'A confident identity for a school with a clear communication and community presence.', 'school'],
  ['Restaurant Brand', 'A warm, memorable identity designed to stand out in a competitive market.', 'restaurant'],
  ['Retail Brand', 'A retail brand system built to support product presentation and customer recognition.', 'retail'],
  ['Technology Brand', 'A sleek identity system designed for a digital-first business offering.', 'technology'],
  ['NGO Brand', 'A mission-driven identity created to communicate trust, clarity and action.', 'ngo'],
  ['Personal Brand', 'A refined visual system for a professional personal brand and service offering.', 'personal'],
  ['Product Brand', 'Packaging and visual branding designed to support product appeal and shelf recognition.', 'product'],
];

const packageOptions = [
  {
    name: 'Starter Brand',
    items: ['Logo', 'Basic color palette', 'Business card'],
    accent: 'border-[#E2E8F0]',
  },
  {
    name: 'Business Brand',
    items: ['Logo', 'Color system', 'Typography', 'Business stationery', 'Social media assets'],
    accent: 'border-[#0879C9]/40',
    highlight: true,
  },
  {
    name: 'Complete Brand',
    items: ['Full identity', 'Brand guide', 'Marketing materials', 'Digital assets', 'Print-ready materials'],
    accent: 'border-[#173A9B]/40',
  },
];

const brandKitTabs = ['Logo', 'Colors', 'Typography', 'Business Card', 'Social Media', 'Packaging'];

const valuePoints = [
  ['Professional', HiStar],
  ['Consistent', HiCheckCircle],
  ['Recognizable', HiFlag],
  ['Ready to Grow', HiSparkles],
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${light ? 'text-white' : ''}`}>
      <p className={`text-xs font-black uppercase tracking-[0.2em] ${light ? 'text-blue-100' : 'text-[#0879C9]'}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className={`mt-4 text-base leading-7 ${light ? 'text-blue-100' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

function BrandPreview({ active, section = 'hero' }) {
  const styleMap = {
    Logo: { label: 'ILPHOTEX', sub: 'LTD', theme: 'bg-[linear-gradient(135deg,#4917EC,#173A9B)]', fill: 'text-white' },
    'Business Card': { label: 'ILPHOTEX', sub: 'Graphic Design & Branding', theme: 'bg-[linear-gradient(135deg,#0f172a,#173A9B)]', fill: 'text-white' },
    Flyer: { label: 'SUMMER', sub: 'Campaign 2026', theme: 'bg-[linear-gradient(135deg,#f59e0b,#ef4444)]', fill: 'text-white' },
    'Social Media': { label: 'Connect', sub: 'Build your brand', theme: 'bg-[linear-gradient(135deg,#0879C9,#4917EC)]', fill: 'text-white' },
    Packaging: { label: 'Fresh', sub: 'Signature Collection', theme: 'bg-[linear-gradient(135deg,#e2e8f0,#ffffff)]', fill: 'text-[#173A9B]' },
  };

  const current = styleMap[active] || styleMap.Logo;

  if (section === 'hero') {
    return (
      <div className="relative overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-sm">
        <div className={`relative overflow-hidden rounded-[24px] ${current.theme} p-6 text-white shadow-xl`}>
          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-white/80">
            <span>Brand board</span>
            <span className="rounded-full bg-white/20 px-2 py-1">Sample</span>
          </div>
          <div className="mt-8 rounded-[22px] bg-white/10 p-5 backdrop-blur-sm">
            <div className="text-3xl font-black tracking-tight">{current.label}</div>
            <div className="mt-2 text-sm text-white/80">{current.sub}</div>
          </div>
          <div className="mt-7 grid grid-cols-3 gap-3 text-center text-[10px] font-black uppercase tracking-[0.15em] text-white/80">
            <div className="rounded-2xl bg-white/10 p-3">Logo</div>
            <div className="rounded-2xl bg-white/10 p-3">Print</div>
            <div className="rounded-2xl bg-white/10 p-3">Digital</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-[#f8fafc] p-6 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Sample Brand Concept</span>
      </div>
      <div className="mt-6 flex gap-4">
        <div className={`${current.theme} w-24 rounded-2xl p-4 ${current.fill}`}>
          <div className="text-xl font-black leading-none">{current.label.split(' ')[0]}</div>
        </div>
        <div className="flex-1 space-y-3">
          <div className="h-4 w-2/3 rounded-full bg-slate-200" />
          <div className="h-3 w-1/2 rounded-full bg-slate-200" />
          <div className="h-16 rounded-2xl bg-[linear-gradient(135deg,#edf6ff,#ffffff)] p-3">
            <div className="h-7 w-20 rounded-lg bg-[#173A9B]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceVisual({ type }) {
  const visuals = {
    identity: (
      <div className="grid gap-3 rounded-[24px] bg-[#f5f7fb] p-4">
        <div className="flex items-center justify-between">
          <div className="h-7 w-20 rounded-lg bg-[#4917EC]" />
          <div className="flex gap-2">
            <div className="h-2 w-2 rounded-full bg-[#173A9B]" />
            <div className="h-2 w-2 rounded-full bg-[#0879C9]" />
            <div className="h-2 w-2 rounded-full bg-[#F59E0B]" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-20 rounded-2xl bg-white shadow-sm p-3">
            <div className="h-6 w-12 rounded bg-[#173A9B]" />
            <div className="mt-3 h-2 rounded bg-slate-200" />
            <div className="mt-2 h-2 w-2/3 rounded bg-slate-200" />
          </div>
          <div className="h-20 rounded-2xl bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-3 text-white">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Palette</div>
            <div className="mt-3 flex gap-2">
              <span className="h-5 w-5 rounded-full bg-[#4917EC]" />
              <span className="h-5 w-5 rounded-full bg-[#173A9B]" />
              <span className="h-5 w-5 rounded-full bg-[#0879C9]" />
            </div>
          </div>
        </div>
      </div>
    ),
    corp: (
      <div className="rounded-[24px] bg-[#f8fafc] p-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#173A9B]" />
              <div>
                <div className="h-3 w-16 rounded bg-slate-200" />
                <div className="mt-2 h-2 w-10 rounded bg-slate-200" />
              </div>
            </div>
            <div className="h-8 w-20 rounded-full bg-[#edf6ff]" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="h-16 rounded-xl bg-[#F5F7FB] p-2">
              <div className="h-3 w-12 rounded bg-[#0879C9]" />
              <div className="mt-3 h-2 rounded bg-slate-200" />
              <div className="mt-2 h-2 w-2/3 rounded bg-slate-200" />
            </div>
            <div className="h-16 rounded-xl bg-[#173A9B] p-2 text-white">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Letterhead</div>
            </div>
          </div>
        </div>
      </div>
    ),
    marketing: (
      <div className="rounded-[24px] bg-[#f5f7fb] p-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[linear-gradient(135deg,#4917EC,#173A9B)] p-4 text-white shadow-lg">
            <div className="text-[9px] font-black uppercase tracking-[0.18em] text-blue-100">Spring</div>
            <div className="mt-5 text-xl font-black">Offer</div>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="h-3 w-16 rounded bg-[#0879C9]" />
            <div className="mt-4 h-14 rounded-xl bg-[linear-gradient(135deg,#edf6ff,#ffffff)]" />
          </div>
          <div className="col-span-2 rounded-2xl bg-white p-4 shadow-sm">
            <div className="h-3 w-24 rounded bg-slate-200" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-16 rounded-xl bg-[#F5F7FB]" />
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    digital: (
      <div className="rounded-[24px] bg-[#f5f7fb] p-4">
        <div className="grid gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
            <div className="h-12 w-12 rounded-xl bg-[linear-gradient(135deg,#0879C9,#4917EC)]" />
            <div className="flex-1">
              <div className="h-2.5 w-2/3 rounded-full bg-slate-200" />
              <div className="mt-2 h-2 w-1/2 rounded-full bg-slate-200" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-16 rounded-xl bg-[#edf6ff]" />
            ))}
          </div>
        </div>
      </div>
    ),
    guide: (
      <div className="rounded-[24px] bg-[#f5f7fb] p-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Brand Guide</div>
            <div className="h-2.5 w-10 rounded-full bg-[#4917EC]" />
          </div>
          <div className="mt-5 grid gap-2">
            <div className="flex gap-2">
              <span className="h-8 w-8 rounded-full bg-[#4917EC]" />
              <span className="h-8 w-8 rounded-full bg-[#173A9B]" />
              <span className="h-8 w-8 rounded-full bg-[#0879C9]" />
            </div>
            <div className="h-3 w-3/4 rounded bg-slate-200" />
            <div className="h-3 w-1/2 rounded bg-slate-200" />
          </div>
        </div>
      </div>
    ),
  };

  return visuals[type] || visuals.identity;
}

function DesignCategoryPreview({ type }) {
  const base = {
    logo: { label: 'ILP', box: 'bg-[#173A9B]', text: 'text-white' },
    card: { label: 'CARD', box: 'bg-[#edf6ff]', text: 'text-[#173A9B]' },
    letterhead: { label: 'LTR', box: 'bg-white', text: 'text-[#173A9B]' },
    flyer: { label: 'FLYER', box: 'bg-[linear-gradient(135deg,#f59e0b,#f97316)]', text: 'text-white' },
    poster: { label: 'POSTER', box: 'bg-[#0f172a]', text: 'text-white' },
    brochure: { label: 'BRO', box: 'bg-[#173A9B]', text: 'text-white' },
    banner: { label: 'BANNER', box: 'bg-[linear-gradient(135deg,#0879C9,#4917EC)]', text: 'text-white' },
    social: { label: 'SOCIAL', box: 'bg-[#fdf2f8]', text: 'text-[#173A9B]' },
    presentation: { label: 'PPT', box: 'bg-[#e0f2fe]', text: 'text-[#173A9B]' },
    certificate: { label: 'CERT', box: 'bg-[#fef3c7]', text: 'text-[#173A9B]' },
    packaging: { label: 'PACK', box: 'bg-[#ede9fe]', text: 'text-[#173A9B]' },
    uniform: { label: 'UNIFORM', box: 'bg-[#dbeafe]', text: 'text-[#173A9B]' },
    shirt: { label: 'T-SHIRT', box: 'bg-[#f3f4f6]', text: 'text-[#173A9B]' },
    school: { label: 'SCHOOL', box: 'bg-[#dbeafe]', text: 'text-[#173A9B]' },
    vehicle: { label: 'VEHICLE', box: 'bg-[#f5f3ff]', text: 'text-[#173A9B]' },
    signage: { label: 'SIGN', box: 'bg-[#e2e8f0]', text: 'text-[#173A9B]' },
  };

  const current = base[type] || base.logo;
  return (
    <div className={`h-32 rounded-[22px] ${current.box} ${current.text} p-4 shadow-sm`}>
      <div className="flex h-full items-center justify-center text-sm font-black tracking-[0.12em] uppercase">
        {current.label}
      </div>
    </div>
  );
}

function BrandKitPanel({ tab }) {
  if (tab === 'Colors') {
    return (
      <div className="rounded-[28px] bg-[#f5f7fb] p-5 shadow-inner">
        <div className="grid gap-4 sm:grid-cols-3">
          {['#4917EC', '#173A9B', '#0879C9', '#F5F7FB', '#F59E0B', '#16A34A'].map((color) => (
            <div key={color} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="h-16 rounded-xl" style={{ background: color }} />
              <div className="mt-3 text-xs font-black uppercase tracking-[0.18em] text-[#173A9B]">{color}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'Typography') {
    return (
      <div className="rounded-[28px] bg-[#f5f7fb] p-5 shadow-inner">
        <div className="space-y-4">
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Heading</div>
            <div className="mt-2 text-4xl font-black text-[#173A9B]">Build a stronger brand</div>
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Body</div>
            <p className="mt-2 max-w-md text-base leading-7 text-slate-600">
              Professional, clear and consistent communication gives your brand a stronger visual presence across every channel.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'Business Card') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[26px] bg-[linear-gradient(135deg,#173A9B,#4917EC)] p-6 text-white shadow-xl">
          <div className="text-2xl font-black tracking-tight">ILPHOTEX</div>
          <div className="mt-2 text-xs uppercase tracking-[0.2em] text-blue-100">Graphic Design & Branding</div>
          <div className="mt-8 h-px bg-white/30" />
          <div className="mt-5 text-sm text-blue-100">hello@ilphotex.com</div>
        </div>
        <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-lg">
          <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Back</div>
          <div className="mt-4 space-y-2">
            <div className="h-3 w-2/3 rounded bg-slate-200" />
            <div className="h-3 w-1/2 rounded bg-slate-200" />
            <div className="h-3 w-1/3 rounded bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'Social Media') {
    return (
      <div className="rounded-[28px] bg-[linear-gradient(135deg,#1d4ed8,#4f46e5)] p-5 text-white shadow-xl">
        <div className="rounded-[22px] bg-white/10 p-5">
          <div className="flex items-center justify-between">
            <div className="text-lg font-black">@ILPHOTEX</div>
            <div className="rounded-full bg-white/15 px-2 py-1 text-[10px] font-black uppercase tracking-[0.18em]">Post</div>
          </div>
          <div className="mt-6 h-32 rounded-[20px] bg-white/10" />
          <div className="mt-5 space-y-2">
            <div className="h-3 w-2/3 rounded bg-white/30" />
            <div className="h-3 w-1/2 rounded bg-white/20" />
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'Packaging') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[28px] bg-[linear-gradient(135deg,#f5f7fb,#ffffff)] p-5 shadow-lg">
          <div className="mx-auto h-52 w-32 rounded-[28px] border-4 border-[#173A9B] bg-white p-4">
            <div className="h-7 w-16 rounded bg-[#173A9B]" />
            <div className="mt-8 h-3 w-full rounded bg-slate-200" />
            <div className="mt-2 h-3 w-2/3 rounded bg-slate-200" />
          </div>
        </div>
        <div className="rounded-[28px] bg-[#fef3c7] p-5 shadow-lg">
          <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">Brand-facing</div>
          <div className="mt-5 h-28 rounded-2xl bg-white p-4">
            <div className="h-5 w-20 rounded bg-[#173A9B]" />
            <div className="mt-4 h-2 w-3/4 rounded bg-slate-200" />
            <div className="mt-2 h-2 w-2/3 rounded bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] bg-[#f5f7fb] p-5 shadow-inner">
      <div className="rounded-[22px] border border-slate-200 bg-white p-5">
        <div className="text-3xl font-black text-[#173A9B]">ILPHOTEX</div>
        <div className="mt-2 text-sm text-slate-500">Design that makes your brand stand out</div>
        <div className="mt-6 h-24 rounded-2xl bg-[linear-gradient(135deg,#173A9B,#0879C9)]" />
      </div>
    </div>
  );
}

function usePageMeta() {
  useEffect(() => {
    document.title = 'Graphic Design & Branding Services | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'ILPHOTEX LTD provides professional graphic design and branding solutions including logo design, corporate branding, marketing materials, digital assets and brand guidelines.'
      );
    }
  }, []);
}

export default function GraphicDesign() {
  const [activeMaterial, setActiveMaterial] = useState('Logo');
  const [activeKitTab, setActiveKitTab] = useState('Logo');
  const [openFaq, setOpenFaq] = useState(null);
  const [beforeAfter, setBeforeAfter] = useState(52);

  usePageMeta();

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate bg-[linear-gradient(125deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.12fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-blue-100">
              Graphic Design & Branding
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-black tracking-tight sm:text-6xl">
              Design That Makes Your Brand Stand Out
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Professional graphic design and branding solutions that help businesses, schools,
              organizations and individuals build a recognizable visual identity and communicate their
              message clearly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Request a Quote <HiArrowLongRight size={19} />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/20"
              >
                Explore Our Design Services <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="relative">
            <BrandPreview active={activeMaterial} section="hero" />
            <div className="mt-5 flex flex-wrap gap-2">
              {heroMaterials.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveMaterial(key)}
                  className={`rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.16em] transition ${activeMaterial === key
                      ? 'border-white bg-white text-[#173A9B]'
                      : 'border-white/25 bg-white/10 text-white/80 hover:bg-white/15'
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {valuePoints.map(([label, Icon]) => (
            <div key={label} className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-[#F5F7FB]">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]">
                <Icon size={18} />
              </span>
              <span className="font-bold text-[#173A9B]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0879C9]">More Than Just Good-Looking Designs</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#173A9B] sm:text-4xl">
              A Brand is More Than a Visual; It Is Recognition
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Strong branding creates consistency across every place your customers see your organization.
              ILPHOTEX helps you build a visual identity that can be used across print, digital platforms,
              social media, products and everyday business communication.
            </p>
          </div>

          <div className="rounded-[28px] bg-[linear-gradient(145deg,#f4f8ff,#eaf2ff)] p-6 shadow-xl">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[22px] bg-white p-4 shadow-sm">
                <div className="h-10 w-10 rounded-xl bg-[#173A9B]" />
                <div className="mt-4 h-3 w-2/3 rounded bg-slate-200" />
                <div className="mt-2 h-3 w-1/2 rounded bg-slate-200" />
              </div>
              <div className="rounded-[22px] bg-white p-4 shadow-sm">
                <div className="h-16 rounded-2xl bg-[#edf6ff] p-2">
                  <div className="h-4 w-16 rounded bg-[#0879C9]" />
                  <div className="mt-3 flex gap-2">
                    <span className="h-6 w-6 rounded-full bg-[#173A9B]" />
                    <span className="h-6 w-6 rounded-full bg-[#0879C9]" />
                    <span className="h-6 w-6 rounded-full bg-[#F59E0B]" />
                  </div>
                </div>
              </div>
              <div className="rounded-[22px] bg-white p-4 shadow-sm">
                <div className="h-16 rounded-2xl bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-3 text-white">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Brand</div>
                  <div className="mt-3 text-lg font-black">System</div>
                </div>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {['Logo', 'Business Card', 'Website'].map((item) => (
                <div key={item} className="rounded-xl border border-slate-200 bg-white p-3 text-center text-xs font-black uppercase tracking-[0.18em] text-[#173A9B]">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {['Social Media', 'Packaging'].map((item) => (
                <div key={item} className="rounded-xl border border-slate-200 bg-white p-3 text-center text-xs font-black uppercase tracking-[0.18em] text-[#173A9B]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our Design Services"
          title="Creative Solutions That Make Your Brand Memorable"
          description="Each service is designed to support a clearer, more credible and more consistent visual presence across your organization."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {designServices.map(({ title, description, cta, accent, preview }) => (
            <article key={title} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl">
              <div className={`bg-gradient-to-br ${accent} p-4`}>
                <ServiceVisual type={preview} />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-[#173A9B]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                <button type="button" className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#0879C9] transition group-hover:gap-3">
                  {cta} <HiArrowLongRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Can ILPHOTEX Design For You?"
          title="From Brand Essentials to Full Visual Systems"
          description="The right design support should work across your printed materials, digital channels and real-world touchpoints."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {designCategories.map(([title, description, type]) => (
            <article key={title} className="group overflow-hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <DesignCategoryPreview type={type} />
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="From One Logo to a Complete Brand"
          title="A Sample Brand Identity System"
          description="Sample Brand Concept"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-3">
          {brandSteps.map(([step, title, description, type]) => (
            <div key={step} className="rounded-[26px] border border-slate-200 bg-[#f7f9ff] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{step}</div>
              <h3 className="mt-3 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                <DesignCategoryPreview type={type} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Transforming Your Visual Presence"
          title="Before & After: A Clearer Brand Identity"
        />
        <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[30px] border border-slate-200 bg-white p-4 shadow-xl">
          <div className="relative h-[420px] overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#f5f7fb,#edf6ff)]">
            <div className="absolute inset-0 transition-all duration-300" style={{ width: `${beforeAfter}%` }}>
              <div className="h-full bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black uppercase tracking-[0.16em] text-blue-100">After</span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">Consistent</span>
                </div>
                <div className="mt-10 flex items-center gap-6">
                  <div className="h-20 w-20 rounded-3xl bg-white/12" />
                  <div>
                    <div className="text-3xl font-black">ILPHOTEX</div>
                    <div className="mt-2 h-3 w-40 rounded-full bg-white/20" />
                  </div>
                </div>
                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  {['Clear identity', 'Consistent colors', 'Professional materials'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-3 text-center text-xs font-black uppercase tracking-[0.12em]">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute inset-0 bg-white p-6" style={{ width: `${100 - beforeAfter}%`, marginLeft: `${beforeAfter}%` }}>
              <div className="flex h-full flex-col justify-center">
                <div className="text-sm font-black uppercase tracking-[0.16em] text-[#0879C9]">Before</div>
                <div className="mt-8 space-y-3">
                  <div className="h-3 w-2/3 rounded-full bg-slate-200" />
                  <div className="h-3 w-1/2 rounded-full bg-slate-200" />
                  <div className="h-8 w-full rounded-2xl bg-slate-200" />
                  <div className="h-8 w-full rounded-2xl bg-slate-200" />
                  <div className="h-12 w-full rounded-2xl bg-slate-200" />
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {['Different colors', 'Unclear typography', 'Inconsistent layouts', 'Unprofessional visuals'].map((item) => (
                    <div key={item} className="rounded-xl bg-[#f5f7fb] p-3 text-xs font-bold text-slate-600">{item}</div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="absolute top-0 bottom-0 z-10 flex w-3 cursor-pointer items-center justify-center"
              style={{ left: `calc(${beforeAfter}% - 1.5px)` }}
            >
              <div className="h-20 w-10 rounded-full bg-white shadow-xl ring-4 ring-[#173A9B]/20" />
            </div>

            <input
              type="range"
              min="5"
              max="95"
              value={beforeAfter}
              onChange={(event) => setBeforeAfter(Number(event.target.value))}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              aria-label="Before and after brand comparison"
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Professional Branding for Schools"
          title="School Identity Solutions That Feel Trustworthy and Distinct"
          description="Schools can request a complete branding package that keeps communication professional and consistent across all touchpoints."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#edf6ff,#ffffff)] p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['School Logo', 'Logo'],
                ['Student Cards', 'Cards'],
                ['Certificates', 'Cert'],
                ['Uniform Branding', 'Uniform'],
                ['Brochures', 'Brochure'],
                ['Social Media', 'Social'],
              ].map(([label, type]) => (
                <div key={label} className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
                  <div className="mt-4 rounded-2xl bg-[#F5F7FB] p-3">
                    <div className="h-8 w-20 rounded bg-[#173A9B]" />
                    <div className="mt-4 h-2 w-2/3 rounded bg-slate-200" />
                    <div className="mt-2 h-2 w-1/2 rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {[
              ['School logo and colors', 'A visual identity that fits the school’s values, students and community.'],
              ['Letterhead and certificates', 'Formal documents made consistent and easy to recognize.'],
              ['Social and event visuals', 'Ready-to-use graphics for school announcements and promotions.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-1 grid h-8 w-8 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]">
                    <HiAcademicCap size={16} />
                  </span>
                  <div>
                    <h3 className="font-black text-[#173A9B]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Branding for Businesses & Organizations"
          title="Professional Identity Systems For Real-World Operations"
          description="From NGOs and institutions to shops and professional organizations, a clear brand helps the public understand who you are and what you offer."
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[32px] bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-6 text-white shadow-2xl">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['Logo', 'Brand mark'],
                ['Business Card', 'Contact'],
                ['Letterhead', 'Formal'],
                ['Social Media', 'Online'],
                ['Marketing Flyer', 'Promotions'],
                ['Uniform', 'Team'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[22px] border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">{value}</div>
                  <div className="mt-3 text-xl font-black">{label}</div>
                </div>
              ))}
            </div>
            <div className="rounded-[28px] bg-white p-5 text-[#173A9B] shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Brand kit</div>
              <div className="mt-5 text-3xl font-black">ILPHOTEX</div>
              <div className="mt-2 h-3 w-2/3 rounded bg-slate-200" />
              <div className="mt-7 grid grid-cols-3 gap-2">
                {['#4917EC', '#173A9B', '#0879C9'].map((color) => (
                  <span key={color} className="h-12 rounded-xl" style={{ background: color }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Make Your Digital Presence Look Professional"
          title="Social Media Graphics That Keep Your Brand Recognizable"
          description="We create visual content that supports your digital channels without losing consistency or clarity."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex justify-center">
            <div className="w-[280px] rounded-[34px] border-[6px] border-[#173A9B] bg-[#f5f7fb] p-3 shadow-2xl">
              <div className="rounded-[26px] bg-white p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="h-9 w-9 rounded-full bg-[#173A9B]" />
                  <div className="flex gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4917EC]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0879C9]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                  </div>
                </div>
                <div className="rounded-2xl bg-[linear-gradient(135deg,#173A9B,#0879C9)] p-4 text-white">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Brand</div>
                  <div className="mt-4 text-xl font-black">Campaign</div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {['Story', 'Post', 'Ad', 'Graphic'].map((item) => (
                    <div key={item} className="rounded-xl bg-[#edf6ff] p-3 text-center text-[10px] font-black uppercase tracking-[0.18em] text-[#173A9B]">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Instagram-style Post', 'Visual storytelling for products, announcements and campaigns.'],
              ['Facebook Creative', 'Platform-friendly assets designed to communicate your message clearly.'],
              ['WhatsApp Status', 'Quick, direct communication items designed for everyday use.'],
              ['LinkedIn Graphic', 'Professional digital content for institutions and organizations.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
                <div className="h-28 rounded-[20px] bg-[linear-gradient(135deg,#edf6ff,#dfeafe)] p-3">
                  <div className="flex h-full items-end justify-between">
                    <div className="h-8 w-8 rounded-full bg-[#173A9B]" />
                    <div className="h-16 w-20 rounded-xl bg-white/70" />
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Take Your Brand Into the Real World"
          title="Print and Physical Branding That Feels Professional"
          description="Design is not limited to screens. Strong branding extends into business cards, signage, packaging, uniforms and more."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Business Cards', 'Professional contact materials with strong visual presence.'],
            ['Brochures', 'Clear, branded storytelling in a structured printed format.'],
            ['Posters', 'High-impact visuals for communication and announcements.'],
            ['Banners', 'Large-format graphics for events, storefronts and branding.'],
            ['Certificates', 'Formal recognition materials with polished presentation.'],
            ['T-shirts', 'Branded apparel for teams, schools and promotions.'],
            ['Packaging', 'Product and service packaging that strengthens identity.'],
            ['Signage', 'Visible branding for entrances, banners and physical spaces.'],
          ].map(([title, description]) => (
            <div key={title} className="overflow-hidden rounded-[26px] border border-slate-200 bg-white p-4 shadow-sm">
              <div className="rounded-[20px] bg-[linear-gradient(135deg,#edf6ff,#f5f7fb)] p-4">
                <div className="h-32 rounded-[18px] bg-white p-3 shadow-sm">
                  <div className="h-2 w-16 rounded bg-[#173A9B]" />
                  <div className="mt-5 h-16 rounded-xl bg-[linear-gradient(135deg,#173A9B,#0879C9)]" />
                </div>
              </div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Keep Your Brand Consistent"
          title="A Brand Style Guide Helps Your Identity Stay Strong"
          description="A brand style guide gives your team and partners the rules for using your visual identity properly and consistently."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-[#f5f7fb] shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
              <div className="text-xs font-black uppercase tracking-[0.18em] text-[#173A9B]">Brand Guide</div>
              <div className="text-xs text-slate-500">ILPHOTEX</div>
            </div>
            <div className="p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Logo</div>
                  <div className="mt-4 h-8 w-20 rounded bg-[#173A9B]" />
                </div>
                <div className="rounded-[22px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Typography</div>
                  <div className="mt-4 text-lg font-black text-[#173A9B]">Heading</div>
                </div>
                <div className="rounded-[22px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Colors</div>
                  <div className="mt-4 flex gap-2">
                    {['#4917EC', '#173A9B', '#0879C9', '#F59E0B'].map((color) => (
                      <span key={color} className="h-7 w-7 rounded-full" style={{ background: color }} />
                    ))}
                  </div>
                </div>
                <div className="rounded-[22px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Spacing</div>
                  <div className="mt-4 space-y-2">
                    <div className="h-2 w-full rounded bg-slate-200" />
                    <div className="h-2 w-2/3 rounded bg-slate-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {[
              ['Logo usage', 'Clear rules for maintaining the integrity of the identity across channels.'],
              ['Primary & secondary colors', 'A defined palette that supports consistency and visual recognition.'],
              ['Typography & spacing', 'A structure that keeps communication organized and professional.'],
              ['Imagery & examples', 'Guidance on how the brand should look in real applications.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
                <h3 className="font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="How We Create Your Brand"
          title="A Clear Creative Process for Better Results"
          description="Our process keeps design decisions focused, structured and aligned with your goals."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-6">
          {[
            ['01', 'Discover', 'Understand your audience, goals and design needs.'],
            ['02', 'Concept', 'Develop visual directions and brand positioning ideas.'],
            ['03', 'Design', 'Shape the selected concept into real materials and assets.'],
            ['04', 'Review', 'Collect feedback and refine the work with clarity.'],
            ['05', 'Finalize', 'Prepare polished assets for digital and print use.'],
            ['06', 'Deliver', 'Provide final deliverables in a practical, ready-to-use format.'],
          ].map(([number, label, description]) => (
            <div key={number} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-3xl font-black text-[#0879C9]/35">{number}</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{label}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Designed for Real-World Use"
          title="Final Assets That Work Across Digital and Print"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            ['Digital', 'PNG, JPG and web-ready assets for online use.'],
            ['Print', 'PDF and high-resolution artwork for professional production.'],
            ['Editable', 'Editable source files when included in the agreed project scope.'],
          ].map(([title, description]) => (
            <div key={title} className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Interactive Brand Kit Demo"
          title="Explore a Sample Brand Identity System"
          description="Click through the tabs to see how a brand can come together across different materials."
        />
        <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[32px] border border-blue-100 bg-[#f7f9ff] p-4 shadow-2xl">
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
            {brandKitTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveKitTab(tab)}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition ${activeKitTab === tab ? 'bg-[#173A9B] text-white' : 'bg-white text-slate-600 hover:bg-[#edf6ff]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="mt-5">
            <BrandKitPanel tab={activeKitTab} />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Explore Design Concepts"
          title="Sample Brand and Design Concepts"
          description="These are concept directions created to show how different brand identities can feel across a range of business styles."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {portfolioProjects.map(([category, description, type]) => (
            <article key={category} className="overflow-hidden rounded-[26px] border border-slate-200 bg-[#f5f7fb] shadow-sm">
              <div className="p-4">
                <DesignCategoryPreview type={type} />
              </div>
              <div className="bg-white p-5">
                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Concept</span>
                <h3 className="mt-2 text-lg font-black text-[#173A9B]">{category}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Design Solutions for Different Needs"
          title="Who We Help With Branding and Design"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Businesses', HiBuildingOffice2],
            ['Schools', HiAcademicCap],
            ['NGOs', HiUserGroup],
            ['Institutions', HiGlobeAlt],
            ['Startups', HiSparkles],
            ['Shops', HiShoppingBag],
            ['Professionals', HiUserGroup],
            ['Events', HiFlag],
          ].map(([title, Icon]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf6ff] text-[#173A9B]">
                <Icon size={21} />
              </div>
              <h3 className="mt-4 font-black text-[#173A9B]">{title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Branding Packages"
          title="Possible Package Structures"
          description="These are example structures for planning a design scope. The final package depends on the client’s needs and project requirements."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">
          {packageOptions.map(({ name, items, accent, highlight }) => (
            <div
              key={name}
              className={`rounded-[28px] border bg-white p-6 shadow-sm ${accent} ${highlight ? 'ring-2 ring-[#0879C9]/40' : ''}`}
            >
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Package</div>
              <h3 className="mt-4 text-2xl font-black text-[#173A9B]">{name}</h3>
              <ul className="mt-6 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                    <HiCheckCircle className="text-green-600" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#0f2d6f]">
            Customize Your Package <HiArrowLongRight size={18} />
          </Link>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Why Work With ILPHOTEX?"
          title="Creative Design With Practical Business Value"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Business-focused design', 'We build visual systems that support communication and organizational clarity.'],
            ['Consistent visual systems', 'Design decisions are shaped around long-term recognition and usability.'],
            ['Digital & print-ready materials', 'Assets are prepared for the channels where your brand needs to perform.'],
            ['Custom creative solutions', 'We adapt design to your message, audience and operational needs.'],
            ['Support for schools and organizations', 'We understand the communication needs of institutions, communities and teams.'],
            ['Practical brand guidelines', 'We provide usable guidance so your team can apply the brand consistently.'],
          ].map(([title, description]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <HiShieldCheck className="text-[#0879C9]" size={22} />
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions About Our Design Services" />
          <div className="mt-10 space-y-3">
            {faqList.map(([question, answer], index) => (
              <div key={question} className="rounded-xl border border-slate-200 bg-[#f5f7fb]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B] focus:outline-none focus:ring-2 focus:ring-[#0879C9]"
                >
                  {question}
                  <HiChevronDown className={`shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} size={19} />
                </button>
                {openFaq === index && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24">
        <div className="relative mx-auto max-w-4xl text-center">
          <HiPaintBrush className="mx-auto text-blue-200" size={32} />
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to Give Your Brand a Professional Look?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Tell us what you want to create, refresh or improve, and ILPHOTEX can help turn your ideas into a consistent visual identity.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a Quote <HiArrowLongRight size={19} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Contact ILPHOTEX <HiArrowLongRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
