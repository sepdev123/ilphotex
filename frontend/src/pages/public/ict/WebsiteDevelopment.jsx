import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    HiAcademicCap,
    HiArrowLongRight,
    HiArrowPath,
    HiBuildingOffice2,
    HiCheckCircle,
    HiChevronDown,
    HiCircleStack,
    HiCloud,
    HiCodeBracket,
    HiCommandLine,
    HiComputerDesktop,
    HiDevicePhoneMobile,
    HiDeviceTablet,
    HiGlobeAlt,
    HiMagnifyingGlass,
    HiPaintBrush,
    HiQuestionMarkCircle,
    HiRocketLaunch,
    HiShieldCheck,
    HiShoppingCart,
    HiSparkles,
    HiUserGroup,
    HiWrenchScrewdriver,
} from 'react-icons/hi2';

const websiteTypes = [
    { title: 'Business Websites', description: 'Professional websites for companies, entrepreneurs and growing brands.', icon: HiBuildingOffice2, accent: 'bg-[#173A9B]' },
    { title: 'School Websites', description: 'Clear, welcoming digital homes for schools, academies and education teams.', icon: HiAcademicCap, accent: 'bg-[#0879C9]' },
    { title: 'E-commerce Websites', description: 'Online stores where customers can discover, compare and purchase products.', icon: HiShoppingCart, accent: 'bg-[#4917EC]' },
    { title: 'Organization & NGO Websites', description: 'Trust-building platforms for organizations, programs and institutions.', icon: HiUserGroup, accent: 'bg-[#173A9B]' },
    { title: 'Landing Pages', description: 'Focused campaign pages for a service, product, event or announcement.', icon: HiRocketLaunch, accent: 'bg-[#0879C9]' },
    { title: 'Custom Web Applications', description: 'Purpose-built platforms shaped around your workflow and requirements.', icon: HiCommandLine, accent: 'bg-[#4917EC]' },
];

const features = [
    ['Responsive & Mobile-Friendly Design', HiDevicePhoneMobile], ['Content Management System (CMS)', HiCommandLine], ['SEO Optimization', HiMagnifyingGlass], ['Fast Performance', HiRocketLaunch], ['Secure Architecture', HiShieldCheck], ['E-commerce Integration', HiShoppingCart], ['Contact & Inquiry Forms', HiGlobeAlt], ['Social Media Integration', HiUserGroup], ['Analytics Integration', HiCircleStack], ['Maintenance & Support', HiWrenchScrewdriver],
];

const processSteps = [
    ['01', 'Discover', 'We understand your business, goals, audience and requirements.'], ['02', 'Plan', 'We define the structure, content, features and user journey.'], ['03', 'Design', 'We create the visual interface and user experience.'], ['04', 'Develop', 'We turn the approved design into a functional website.'], ['05', 'Test', 'We test performance, responsiveness, security and usability.'], ['06', 'Launch & Support', 'We launch the website and provide ongoing support.'],
];

const clientTypes = [
    ['Businesses', 'Build credibility, attract customers and explain what you do.', HiBuildingOffice2], ['Schools', 'Share programs, admissions information and community news.', HiAcademicCap], ['NGOs & Organizations', 'Make your mission, impact and opportunities easy to find.', HiUserGroup], ['Institutions', 'Present important services and information with clarity.', HiGlobeAlt], ['Startups', 'Launch a focused digital presence that can grow with you.', HiRocketLaunch], ['Professionals', 'Turn expertise and services into a trusted online profile.', HiSparkles],
];

const faqs = [
    ['How much does a website cost?', 'The cost depends on the goals, pages, features, content and integrations required. Request a quote and we will scope it with you.'],
    ['How long does website development take?', 'The timeline depends on the scope and feedback cycle. We define a practical delivery plan after understanding your requirements.'],
    ['Can you build a website for a school?', 'Yes. We build clear school websites for programs, admissions, announcements, departments and community communication.'],
    ['Can you build an online store?', 'Yes. We can create product catalogs, shopping carts, customer flows and the integrations your store needs.'],
    ['Will my website work on mobile phones?', 'Yes. Responsive behavior is planned from the start so the experience works across phones, tablets and desktops.'],
    ['Can I update my website myself?', 'We can include a CMS or an editing workflow that matches your team and the type of content you manage.'],
    ['Do you provide hosting and maintenance?', 'We can help with hosting, launch support, updates, security checks and ongoing maintenance based on your needs.'],
    ['Can you redesign an existing website?', 'Yes. We can review the current experience, identify improvements and rebuild the parts that need a stronger foundation.'],
    ['Can you connect my website to other systems?', 'Yes. We can discuss forms, APIs, analytics, payments and other integrations during the planning stage.'],
];

function SectionHeading({ eyebrow, title, description, light = false }) {
    return <div className={`mx-auto max-w-3xl text-center ${light ? 'text-white' : ''}`}><p className={`text-xs font-black uppercase tracking-[0.2em] ${light ? 'text-blue-100' : 'text-[#0879C9]'}`}>{eyebrow}</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>{description && <p className={`mt-4 text-base leading-7 ${light ? 'text-blue-100' : 'text-slate-600'}`}>{description}</p>}</div>;
}

function BrowserMockup({ compact = false }) {
    return <div className={`relative overflow-hidden rounded-[22px] border border-blue-100 bg-white shadow-2xl ${compact ? 'h-48' : 'h-72'}`}><div className="flex items-center gap-1.5 border-b border-slate-100 bg-white px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-red-300" /><span className="h-2.5 w-2.5 rounded-full bg-yellow-300" /><span className="h-2.5 w-2.5 rounded-full bg-green-300" /><div className="ml-3 h-5 flex-1 rounded-full bg-slate-100" /></div><div className="grid h-full grid-cols-[34%_66%] bg-[#f6f8ff]"><div className="bg-[#173A9B] p-4 text-white"><div className="h-3 w-16 rounded bg-white/80" /><div className="mt-8 space-y-3"><div className="h-2 w-full rounded bg-white/30" /><div className="h-2 w-4/5 rounded bg-white/30" /><div className="h-2 w-3/5 rounded bg-white/30" /></div><div className="mt-10 h-16 rounded-xl bg-[#0879C9] p-3"><div className="h-2 w-1/2 rounded bg-white/80" /><div className="mt-2 h-2 w-3/4 rounded bg-white/30" /></div></div><div className="p-5"><div className="flex items-center justify-between"><div className="h-3 w-24 rounded bg-[#4917EC]/80" /><div className="h-6 w-16 rounded-full bg-[#0879C9]/15" /></div><div className="mt-7 h-7 w-4/5 rounded bg-[#173A9B]" /><div className="mt-3 h-3 w-3/5 rounded bg-slate-200" /><div className="mt-8 grid grid-cols-3 gap-3"><div className="h-16 rounded-xl bg-white shadow-sm" /><div className="h-16 rounded-xl bg-white shadow-sm" /><div className="h-16 rounded-xl bg-white shadow-sm" /></div></div></div></div>;
}

function ResponsiveMockup() {
    return <div className="relative flex min-h-[330px] items-end justify-center gap-3 overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#eef4ff,#dce9ff)] p-6"><div className="absolute left-8 top-8 h-32 w-32 rounded-full bg-[#0879C9]/10 blur-2xl" /><div className="relative z-10 w-[72%] rounded-t-2xl border-8 border-[#173A9B] bg-[#173A9B] p-2 shadow-2xl"><div className="rounded-lg bg-white p-2"><BrowserMockup compact /></div></div><div className="relative z-20 -ml-12 w-20 rounded-t-[18px] border-4 border-[#173A9B] bg-white p-1 shadow-xl"><div className="h-40 rounded-xl bg-[#0879C9]/20 p-2"><div className="h-2 w-8 rounded bg-[#173A9B]" /><div className="mt-5 h-12 rounded bg-white" /><div className="mt-2 h-2 w-10 rounded bg-[#0879C9]" /></div></div></div>;
}

export default function WebsiteDevelopment() {
    const [openFaq, setOpenFaq] = useState(null);

    return <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
        <section className="relative isolate bg-[linear-gradient(125deg,#4917EC_0%,#173A9B_54%,#0879C9_100%)] px-6 py-16 text-white sm:py-24"><div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" /><div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.05fr]"><div className="animate-[fade-in-up_.7s_ease-out_both]"><p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-blue-100">Website Development</p><h1 className="mt-6 max-w-2xl text-4xl font-black tracking-tight sm:text-6xl">Websites That Turn Your Ideas Into Digital Growth</h1><p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">Professional, responsive and secure websites designed to help businesses, schools, organizations and institutions build a strong digital presence.</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">Request a Quote <HiArrowLongRight size={19} /></Link><a href="#solutions" className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/20">Explore Our Solutions <HiArrowLongRight size={19} /></a></div></div><div className="animate-[fade-in-up_.9s_.15s_ease-out_both]"><div className="rounded-[30px] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-sm"><BrowserMockup /></div><div className="mx-auto -mt-8 w-3/5 rounded-full border border-white/30 bg-[#0879C9] px-4 py-2 text-center text-xs font-bold shadow-xl">Responsive by design · Ready to grow</div></div></div></section>

        <section className="border-b border-blue-100 bg-white px-6 py-6"><div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['Responsive on every device', HiDevicePhoneMobile], ['Fast & secure', HiShieldCheck], ['SEO-ready', HiMagnifyingGlass], ['Easy to manage', HiCommandLine]].map(([label, Icon]) => <div key={label} className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-[#F5F7FB]"><Icon className="text-[#0879C9]" size={23} /><span className="font-bold text-[#173A9B]">{label}</span></div>)}</div></section>

        <section className="px-6 py-20 sm:py-28"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-[#0879C9]">Built around your goals</p><h2 className="mt-3 text-3xl font-black tracking-tight text-[#173A9B] sm:text-4xl">Professional Website Solutions</h2><p className="mt-5 text-lg leading-8 text-slate-600">We design and develop custom websites tailored to your business needs, from simple landing pages to complex e-commerce platforms. Our websites are built with modern technologies to deliver excellent performance, security and user experience.</p><p className="mt-4 leading-7 text-slate-600">ILPHOTEX does not simply make pages. We create digital platforms that help organizations explain their value, serve their audiences and grow with confidence.</p><Link to="/quote" className="mt-7 inline-flex items-center gap-2 font-black text-[#173A9B] hover:text-[#0879C9]">Discuss your project <HiArrowLongRight size={19} /></Link></div><BrowserMockup /></div></section>

        <section id="solutions" className="bg-white px-6 py-20 sm:py-28"><SectionHeading eyebrow="Website types" title="What Can We Build For You?" description="From a focused first impression to a complete digital platform, we shape the experience around the people who will use it." /><div className="mx-auto mt-12 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">{websiteTypes.map(({ title, description, icon: Icon, accent }) => <article key={title} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"><div className={`grid h-12 w-12 place-items-center rounded-xl ${accent} text-white shadow-lg`}><Icon size={23} /></div><h3 className="mt-6 text-xl font-black text-[#173A9B]">{title}</h3><p className="mt-3 min-h-14 text-sm leading-6 text-slate-600">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#0879C9] transition group-hover:gap-3">Learn more <HiArrowLongRight size={17} /></span></article>)}</div></section>

        <section className="px-6 py-20 sm:py-28"><SectionHeading eyebrow="Core features" title="Everything Your Website Needs" description="A polished website is more than a visual layer. We plan the foundations that make it useful, discoverable and dependable." /><div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map(([label, Icon]) => <div key={label} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#0879C9] hover:shadow-md"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#edf6ff] text-[#173A9B]"><Icon size={20} /></span><span className="font-bold text-[#173A9B]">{label}</span></div>)}</div></section>

        <section className="bg-[#173A9B] px-6 py-20 text-white sm:py-28"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-blue-200">Responsive experience</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Your Website. Every Screen. Every Customer.</h2><p className="mt-5 leading-7 text-blue-100">Your customers use different devices. We make sure your website looks and works beautifully across desktops, tablets and smartphones.</p></div><ResponsiveMockup /></div></section>

        <section className="bg-white px-6 py-20 sm:py-28"><SectionHeading eyebrow="Our process" title="How We Build Your Website" description="A clear process keeps decisions focused, feedback useful and the path to launch visible." /><div className="mx-auto mt-14 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-3">{processSteps.map(([number, title, description]) => <div key={number} className="relative rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6"><span className="text-4xl font-black text-[#0879C9]/30">{number}</span><h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></div>)}</div></section>

        <section className="px-6 py-20 sm:py-28"><div className="mx-auto max-w-7xl rounded-[28px] bg-[linear-gradient(120deg,#edf6ff,#ffffff)] p-8 sm:p-12"><div className="grid gap-12 lg:grid-cols-2"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-[#0879C9]">A practical partner</p><h2 className="mt-3 text-3xl font-black text-[#173A9B] sm:text-4xl">Why Build Your Website With ILPHOTEX?</h2><p className="mt-5 leading-7 text-slate-600">We connect design decisions to real business needs, with a focus on clarity, performance and a website your team can confidently use.</p></div><div className="grid gap-3 sm:grid-cols-2">{['Business-focused solutions', 'Modern technologies', 'Responsive design', 'Performance-focused development', 'Security-conscious architecture', 'Ongoing support'].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"><HiCheckCircle className="shrink-0 text-green-600" size={21} /><span className="font-bold text-[#173A9B]">{item}</span></div>)}</div></div></div></section>

        <section className="bg-white px-6 py-20 sm:py-28"><SectionHeading eyebrow="Quality foundations" title="Technology That Serves the Experience" description="We choose the right tools for the scope, team and future of each project instead of adding technology for its own sake." /><div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-5">{[['Frontend', HiCodeBracket], ['Backend', HiCommandLine], ['Database', HiCircleStack], ['Cloud / Hosting', HiCloud], ['Security & Analytics', HiShieldCheck]].map(([label, Icon]) => <div key={label} className="rounded-2xl border border-slate-200 p-5 text-center transition hover:-translate-y-1 hover:shadow-lg"><Icon className="mx-auto text-[#0879C9]" size={27} /><p className="mt-4 text-sm font-black text-[#173A9B]">{label}</p></div>)}</div></section>

        <section className="px-6 py-20 sm:py-28"><SectionHeading eyebrow="Who we serve" title="Solutions For Different Needs" /><div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">{clientTypes.map(([title, description, Icon]) => <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#4917EC] text-white"><Icon size={21} /></span><div><h3 className="font-black text-[#173A9B]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></div></div>)}</div></section>

        <section className="bg-white px-6 py-20 sm:py-28"><SectionHeading eyebrow="Concept showcase" title="Digital Experiences We Can Create" description="These are example concepts that show how a website can be shaped for different audiences. They are not presented as completed client work." /><div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-3">{['Business website concept', 'School website concept', 'E-commerce concept'].map((title, index) => <article key={title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="bg-[#F5F7FB] p-4"><BrowserMockup compact /></div><div className="p-5"><span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Example concept</span><h3 className="mt-2 text-xl font-black text-[#173A9B]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">A sample direction for presenting content, services and actions clearly.</p></div></article>)}</div></section>

        <section className="px-6 py-20 sm:py-28"><div className="mx-auto max-w-3xl"><SectionHeading eyebrow="Questions" title="Frequently Asked Questions" /><div className="mt-10 space-y-3">{faqs.map(([question, answer], index) => <div key={question} className="rounded-xl border border-slate-200 bg-white"><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B] focus:outline-none focus:ring-2 focus:ring-[#0879C9]">{question}<HiChevronDown className={`shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} size={19} /></button>{openFaq === index && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</p>}</div>)}</div></div></section>

        <section className="relative overflow-hidden bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-6 py-20 text-white sm:py-24"><div className="relative mx-auto max-w-4xl text-center"><HiPaintBrush className="mx-auto text-blue-200" size={32} /><h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to Build Your Digital Presence?</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">Tell us what you want to achieve, and our team will help you turn your idea into a professional digital experience.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">Request a Quote <HiArrowLongRight size={19} /></Link><Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-black text-white hover:bg-white/10">Contact ILPHOTEX <HiArrowLongRight size={19} /></Link></div></div></section>
    </div>;
}
