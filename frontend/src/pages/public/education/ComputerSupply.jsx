import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    HiAcademicCap,
    HiArrowLongRight,
    HiBriefcase,
    HiCheckCircle,
    HiChevronDown,
    HiComputerDesktop,
    HiCpuChip,
    HiDeviceTablet,
    HiGlobeAlt,
    HiPhone,
    HiPrinter,
    HiServerStack,
    HiSparkles,
    HiSquare3Stack3D,
    HiWifi,
} from 'react-icons/hi2';

const categoryData = {
    Computers: {
        icon: HiComputerDesktop,
        title: 'Computers for classrooms, offices and labs',
        description: 'Explore desktop and laptop requirements around intended use, environment, quantity and connectivity.',
        options: ['Desktop computers', 'Laptops', 'Monitors', 'Computer lab equipment'],
        image: 'photo-1496181133206-80ce9b88a853',
        alt: 'Laptop computer on a clean desk',
    },
    Tablets: {
        icon: HiDeviceTablet,
        title: 'Mobile devices for digital learning',
        description: 'Discuss tablets and mobile learning devices for reading, activities, research and classroom use.',
        options: ['Tablets', 'Learning devices', 'Protective accessories', 'Charging accessories'],
        image: 'photo-1544244015-0df4b3ffc6b0',
        alt: 'Tablet device on a desk',
    },
    Printing: {
        icon: HiPrinter,
        title: 'Printing and document equipment',
        description: 'Review print and scan requirements for learning materials, school administration and office workflows.',
        options: ['Printers', 'Scanners', 'Multifunction devices', 'Printing accessories'],
        image: 'photo-1612815154858-60aa4c59eaa6',
        alt: 'Printer on an office desk',
    },
    Networking: {
        icon: HiWifi,
        title: 'Networking equipment for connected spaces',
        description: 'Plan equipment around coverage, connected devices, existing infrastructure and potential expansion.',
        options: ['Routers', 'Network switches', 'Wi-Fi access points', 'Structured network components'],
        image: 'photo-1558494949-ef010cbdcc31',
        alt: 'Network infrastructure equipment',
    },
    Software: {
        icon: HiCpuChip,
        title: 'Software requirements alongside hardware',
        description: 'Discuss software categories, license needs and vendor requirements as part of a technology request.',
        options: ['Productivity software', 'Educational applications', 'Security software', 'Design and collaboration tools'],
        image: 'photo-1516321318423-f06f85e504b3',
        alt: 'Digital workspace showing software on computer screens',
    },
    Accessories: {
        icon: HiSquare3Stack3D,
        title: 'Accessories to complete a technology setup',
        description: 'Identify compatible accessories that may be needed for users, devices, power and connectivity.',
        options: ['Keyboards and mice', 'Storage and cables', 'Monitors and headsets', 'Power accessories'],
        image: 'photo-1587829741301-dc798b83add3',
        alt: 'Computer keyboard and accessories',
    },
};

const audienceInfo = {
    Schools: 'Computer labs, administration, digital learning and networking requirements.',
    'Training Centers': 'Computers, display concepts, printing and connectivity for training environments.',
    Offices: 'Workstations, printers, networking and accessories for daily operations.',
    'NGOs & Organizations': 'Technology equipment planning based on project requirements and operating context.',
    'Individual Customers': 'Computers, tablets, accessories and related technology requirements where applicable.',
};

const supportLinks = [
    ['Computer Repair & IT Support', '/ict/computer-repair'],
    ['Networking & CCTV Installation', '/ict/networking-cctv'],
    ['Website Development', '/ict/website-development'],
    ['Software Development', '/ict/software-development'],
    ['Hosting & Maintenance', '/ict/hosting-maintenance'],
    ['ICT Training', '/ict/ict-training'],
];

const technologyLinks = [
    ['School Management System', '/education/school-management-system'],
    ['School Website', '/education/school-website'],
    ['Teacher & Student Training', '/education/training'],
    ['Printing & Customized Materials', '/education/printing-materials'],
];

const checklistItems = [
    'Identify the users', 'Define the intended use', 'Estimate quantity', 'Check available power',
    'Consider network requirements', 'Consider software requirements', 'Consider accessories',
    'Consider installation / setup', 'Define delivery requirements', 'Request a quotation',
];

const faqItems = [
    ['What technology products does ILPHOTEX supply?', 'Technology requirements can include computers, tablets, printers and scanners, networking equipment, software requirements and compatible accessories. Current availability is confirmed through a quotation.'],
    ['Can schools request computers for a computer laboratory?', 'Yes. Schools can discuss computer lab equipment based on their users, intended activities, quantities, site context and connectivity needs. Any lab arrangement shown on this page is a sample concept.'],
    ['Can ILPHOTEX help us choose specifications?', 'You can discuss intended use, environment, quantities and preferred requirements before requesting a quotation. Product specifications depend on current sourcing and the agreed requirement.'],
    ['Do you supply networking equipment?', 'Networking equipment can be included depending on the requirement. Equipment supply is distinct from network design or installation, which may be handled as a separate service.'],
    ['Do you supply printers and scanners?', 'Printing and scanning equipment can be discussed around print type, usage, color, scan and connectivity needs. Specific models and availability are confirmed in the quotation.'],
    ['Can you provide software licenses?', 'Software availability depends on licensing, vendor requirements and the requested product. ILPHOTEX does not claim authorization or partnership with any vendor unless explicitly confirmed.'],
    ['Can technology be delivered to a school?', 'Delivery or collection arrangements can be discussed and confirmed as part of the quotation. Timing depends on the agreed arrangement and sourcing.'],
    ['Do you install the equipment?', 'Installation or configuration may be discussed separately where applicable. It is not automatically included with every equipment request.'],
    ['How do we request a quotation?', 'Use the technology request form below or contact ILPHOTEX. The form opens a prepared email so you can review the details before sending.'],
];

const imageUrl = (id, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

function handleTabNavigation(event, values, activeValue, setValue) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const currentIndex = values.indexOf(activeValue);
    const nextIndex = (currentIndex + direction + values.length) % values.length;
    setValue(values[nextIndex]);
    event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[nextIndex]?.focus();
}

function Photo({ id, alt, className = '' }) {
    const [failed, setFailed] = useState(false);
    return (
        <div className={`overflow-hidden bg-[linear-gradient(135deg,#dbeafe,#e0f2fe)] ${className}`}>
            {!failed ? <img src={imageUrl(id)} alt={alt} loading="lazy" className="h-full w-full object-cover" onError={() => setFailed(true)} /> : <div role="img" aria-label={alt} className="grid h-full w-full place-items-center text-[#173A9B]"><HiComputerDesktop size={44} /></div>}
        </div>
    );
}

function SectionHeading({ eyebrow, title, description, centered = true }) {
    return (
        <div className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl`}>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-[#172033] sm:text-4xl">{title}</h2>
            {description && <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>}
        </div>
    );
}

function Flow({ steps, vertical = false }) {
    return (
        <div className={`grid gap-2 ${vertical ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
            {steps.map((step, index) => (
                <div key={step} className="flex min-w-0 items-center gap-2">
                    <div className="flex min-h-12 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#edf6ff] text-xs font-black text-[#173A9B]">{index + 1}</span>
                        <span className="text-xs font-bold text-[#173A9B]">{step}</span>
                    </div>
                    {index < steps.length - 1 && <HiArrowLongRight className="hidden shrink-0 text-slate-300 sm:block" aria-hidden="true" />}
                </div>
            ))}
        </div>
    );
}

export default function ComputerSupply() {
    const [activeCategory, setActiveCategory] = useState('Computers');
    const [schoolType, setSchoolType] = useState('Primary');
    const [mainRequirement, setMainRequirement] = useState('Computer Lab');
    const [scale, setScale] = useState('Medium setup');
    const [deviceUse, setDeviceUse] = useState('Student learning');
    const [deviceCompare, setDeviceCompare] = useState('Laptop vs Desktop');
    const [networkEnvironment, setNetworkEnvironment] = useState('School');
    const [networkNeed, setNetworkNeed] = useState('Wi-Fi coverage');
    const [printType, setPrintType] = useState('Multifunction');
    const [printColor, setPrintColor] = useState('Color and monochrome');
    const [printVolume, setPrintVolume] = useState('Regular school use');
    const [printScan, setPrintScan] = useState('To be discussed');
    const [quoteCategory, setQuoteCategory] = useState('Computer');
    const [quoteQuantity, setQuoteQuantity] = useState('20');
    const [quoteUse, setQuoteUse] = useState('Computer lab');
    const [quoteSpecification, setQuoteSpecification] = useState('To be discussed');
    const [quoteOrganization, setQuoteOrganization] = useState('');
    const [quoteExtra, setQuoteExtra] = useState('');
    const [checklist, setChecklist] = useState([]);
    const [audience, setAudience] = useState('Schools');
    const [assessment, setAssessment] = useState({ users: 'Small group', use: 'Learning and office work', site: 'Existing school building', network: 'Not sure yet', power: 'To be discussed', software: 'To be discussed', setup: 'To be discussed' });
    const [openFaq, setOpenFaq] = useState(0);

    useEffect(() => {
        document.title = 'Computer Supply & School ICT Equipment Rwanda | ILPHOTEX LTD';
        const description = 'Plan computer, tablet, printer, networking and educational technology requirements for schools and organizations in Kigali, Rwanda with ILPHOTEX LTD.';
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'description';
            document.head.appendChild(meta);
        }
        meta.content = description;
    }, []);

    const selectedCategory = categoryData[activeCategory];
    const selectedIcon = selectedCategory.icon;
    const checkedPercent = Math.round((checklist.length / checklistItems.length) * 100);
    const networkNodes = useMemo(() => {
        const devices = networkEnvironment === 'Computer lab'
            ? ['Lab Computers', 'Teacher Device', 'Printer', 'Wi-Fi Access Point']
            : networkEnvironment === 'Multi-building environment'
                ? ['Building Links', 'Staff Devices', 'Student Devices', 'Printers']
                : networkEnvironment === 'Small office'
                    ? ['Office Computers', 'Printer', 'Staff Wi-Fi']
                    : ['Administration', 'Computer Lab', 'Tablets', 'Printers'];
        return ['Internet', 'Router', 'Network Switch', ...devices];
    }, [networkEnvironment]);

    const updateAssessment = (field, value) => setAssessment((current) => ({ ...current, [field]: value }));
    const toggleChecklist = (item) => setChecklist((current) => current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]);

    const requestMailto = (values) => {
        const body = Object.entries(values).map(([label, value]) => `${label}: ${value || 'Not specified'}`).join('\n');
        window.location.href = `mailto:ilphotechltd@gmail.com?subject=${encodeURIComponent('Technology Supply Quote Request')}&body=${encodeURIComponent(body)}`;
    };

    const submitBuilder = (event) => {
        event.preventDefault();
        requestMailto({
            'Product Category': quoteCategory,
            Quantity: quoteQuantity,
            'Intended Use': quoteUse,
            'Preferred Specification': quoteSpecification,
            'School / Organization': quoteOrganization,
            'Additional Requirements': quoteExtra,
        });
    };

    const submitQuote = (event) => {
        event.preventDefault();
        requestMailto(Object.fromEntries(new FormData(event.currentTarget).entries()));
    };

    return (
        <main className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
            <section className="relative overflow-hidden bg-[linear-gradient(125deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-5 py-16 text-white sm:px-6 sm:py-24">
                <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,.9)_1px,transparent_1px)] [background-size:24px_24px]" />
                <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                    <div>
                        <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Technology supply · Kigali, Rwanda</span>
                        <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.08] sm:text-5xl lg:text-6xl">Technology That Fits the Way You Work and Learn.</h1>
                        <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">Computers, devices, printing equipment, networking solutions and educational technology products for schools, institutions and organizations.</p>
                        <div className="mt-8 flex flex-wrap gap-3"><a href="#request-quote" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 font-black text-[#173A9B] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">Request Technology Quote <HiArrowLongRight /></a><a href="#products" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 font-black text-white hover:bg-white/15">Explore Products <HiArrowLongRight /></a></div>
                        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-blue-100"><span>ILPHOTEX LTD</span><span>Innovate · Connect · Grow</span><span>Kigali, Rwanda — Remera</span></div>
                    </div>

                    <div className="rounded-[28px] border border-white/20 bg-white/10 p-3 shadow-[0_35px_90px_rgba(10,18,38,.35)] backdrop-blur-sm sm:p-5">
                        <div className="rounded-[22px] bg-white p-4 text-[#172033] shadow-xl sm:p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4"><div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0879C9]">Sample Technology Setup</p><h2 className="mt-1 text-lg font-black text-[#173A9B]">Connected learning workspace</h2></div><span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-amber-700">Concept · Not stock</span></div>
                            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                <div className="relative min-h-40 overflow-hidden rounded-2xl bg-[#edf6ff]"><Photo id="photo-1496181133206-80ce9b88a853" alt="Sample laptop concept for a school or office setup" className="absolute inset-0 opacity-85" /><span className="absolute bottom-2 left-2 rounded-lg bg-white/95 px-3 py-2 text-xs font-black text-[#173A9B]">Devices · Laptop + Desktop</span></div>
                                <div className="grid gap-3">
                                    <div className="flex min-h-16 items-center gap-3 rounded-xl bg-[#F5F7FB] p-3"><HiPrinter className="text-[#0879C9]" size={22} /><div><div className="text-xs font-black text-[#173A9B]">Printing</div><div className="text-[10px] text-slate-500">Printer + scanner concept</div></div></div>
                                    <div className="flex min-h-16 items-center gap-3 rounded-xl bg-[#F5F7FB] p-3"><HiWifi className="text-[#0879C9]" size={22} /><div><div className="text-xs font-black text-[#173A9B]">Network</div><div className="text-[10px] text-slate-500">Wi-Fi + switching concept</div></div></div>
                                    <div className="flex min-h-16 items-center gap-3 rounded-xl bg-[#F5F7FB] p-3"><HiCpuChip className="text-[#0879C9]" size={22} /><div><div className="text-xs font-black text-[#173A9B]">Software</div><div className="text-[10px] text-slate-500">Productivity + education</div></div></div>
                                </div>
                            </div>
                            <p className="mt-4 border-t border-slate-200 pt-3 text-[10px] leading-5 text-slate-500">Illustrative technology concept. Displayed equipment is not a representation of current inventory or a specific product model.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white px-5 py-7 sm:px-6"><div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">{['Explore', 'Compare', 'Plan', 'Specify · Request · Procure'].map((item, index) => <div key={item} className="flex items-center gap-3 rounded-xl bg-[#F5F7FB] px-4 py-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#173A9B] text-xs font-black text-white">0{index + 1}</span><span className="text-sm font-black text-[#173A9B]">{item}</span></div>)}</div></section>

            <section id="products" className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Product category explorer" title="Start with the technology category" description="Explore common product requirements. Models, specifications and availability are confirmed through a tailored quotation." />
                <div className="mx-auto mt-10 max-w-7xl">
                    <div role="tablist" aria-label="Technology product categories" className="flex gap-2 overflow-x-auto pb-3">{Object.keys(categoryData).map((category) => { const Icon = categoryData[category].icon; return <button key={category} role="tab" aria-selected={activeCategory === category} aria-controls="category-panel" tabIndex={activeCategory === category ? 0 : -1} type="button" onKeyDown={(event) => handleTabNavigation(event, Object.keys(categoryData), activeCategory, setActiveCategory)} onClick={() => setActiveCategory(category)} className={`flex min-h-12 shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm font-black transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0879C9] ${activeCategory === category ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-white text-[#173A9B]'}`}><Icon size={18} />{category}</button>; })}</div>
                    <div id="category-panel" role="tabpanel" className="mt-4 grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lg lg:grid-cols-[1fr_1fr]">
                        <Photo id={selectedCategory.image} alt={selectedCategory.alt} className="min-h-64 lg:min-h-full" />
                        <div className="p-6 sm:p-8"><div className="flex items-center gap-3"><selectedIcon size={26} className="text-[#0879C9]" /><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{activeCategory} · Product category</p></div><h3 className="mt-4 text-2xl font-black text-[#173A9B] sm:text-3xl">{selectedCategory.title}</h3><p className="mt-3 leading-7 text-slate-600">{selectedCategory.description}</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{selectedCategory.options.map((item) => <div key={item} className="flex items-center gap-2 rounded-xl bg-[#F5F7FB] p-3 text-sm font-bold text-[#173A9B]"><HiCheckCircle className="shrink-0 text-[#16A34A]" />{item}</div>)}</div><p className="mt-5 text-xs font-semibold text-slate-500">Request current availability · No live stock catalogue is connected.</p></div>
                    </div>
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="School technology planner" title="Plan the Technology Your School Needs" description="Create a starting point for a product discussion. This planning concept does not calculate prices or guarantee a final specification." />
                <div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.85fr]">
                    <div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-7"><div className="grid gap-4 sm:grid-cols-2">{[
                        ['School / organization type', schoolType, setSchoolType, ['Nursery / ECD', 'Primary', 'Secondary', 'Training Center', 'College / Institution', 'Office / Organization']],
                        ['Main requirement', mainRequirement, setMainRequirement, ['Computer Lab', 'Administration', 'Classroom Technology', 'Printing', 'Networking', 'Digital Learning', 'Mixed Requirement']],
                        ['Approximate scale', scale, setScale, ['Small setup', 'Medium setup', 'Large setup', 'Custom']],
                    ].map(([label, value, onChange, options]) => <label key={label} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#0879C9]">{options.map((option) => <option key={option}>{option}</option>)}</select></label>)}</div></div>
                    <div className="rounded-[28px] bg-[#173A9B] p-6 text-white shadow-lg sm:p-7"><span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-wider">Planning Concept</span><h3 className="mt-4 text-2xl font-black">Sample Technology Plan</h3><p className="mt-2 text-sm text-blue-100">{schoolType} · {mainRequirement} · {scale}</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{['Computing devices', 'Printing', 'Networking', 'Accessories', 'Software'].map((item) => <div key={item} className="rounded-xl bg-white/10 p-3 text-sm font-bold">{item}<span className="ml-2 text-xs text-blue-100">To discuss</span></div>)}</div><p className="mt-5 text-xs leading-5 text-blue-100">Final specifications depend on assessment, current sourcing and customer requirements.</p></div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
                    <div><SectionHeading centered={false} eyebrow="Computing for classrooms, offices and labs" title="Choose a device direction around the work" description="The right device depends on where it will be used, by whom and for which tasks. The frameworks below are sample specification considerations, not exact products." /><div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Compare device types">{['Laptop vs Desktop', 'Printer types'].map((view) => <button key={view} type="button" role="tab" aria-selected={deviceCompare === view} aria-controls="comparison-panel" tabIndex={deviceCompare === view ? 0 : -1} onKeyDown={(event) => handleTabNavigation(event, ['Laptop vs Desktop', 'Printer types'], deviceCompare, setDeviceCompare)} onClick={() => setDeviceCompare(view)} className={`min-h-11 rounded-full px-4 text-sm font-black ${deviceCompare === view ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-white text-[#173A9B]'}`}>{view}</button>)}</div>
                        <div id="comparison-panel" role="tabpanel" className="mt-4">{deviceCompare === 'Laptop vs Desktop' ? <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full min-w-[480px] text-left text-xs"><thead className="bg-[#edf6ff] text-[#173A9B]"><tr><th className="p-3">Sample Specification</th><th className="p-3">Laptop</th><th className="p-3">Desktop</th></tr></thead><tbody>{[['Typical environment', 'Mobile work', 'Fixed location'], ['Portability', 'Portable', 'Stationary'], ['Space requirements', 'Compact footprint', 'Dedicated desk space'], ['Upgrade considerations', 'Model-dependent', 'Model-dependent'], ['Power considerations', 'Battery and power', 'Direct power'], ['Connectivity', 'Review required ports', 'Review required ports']].map(([row, laptop, desktop]) => <tr key={row} className="border-t border-slate-100"><th className="p-3 font-bold text-slate-700">{row}</th><td className="p-3 text-slate-600">{laptop}</td><td className="p-3 text-slate-600">{desktop}</td></tr>)}</tbody></table></div> : <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full min-w-[480px] text-left text-xs"><thead className="bg-[#edf6ff] text-[#173A9B]"><tr><th className="p-3">Sample Specification</th><th className="p-3">Single-function</th><th className="p-3">Multifunction</th></tr></thead><tbody>{[['Intended use', 'Print documents', 'Print and scan'], ['Color', 'Mono or color options', 'Mono or color options'], ['Volume category', 'Match expected use', 'Match expected use'], ['Scanning', 'Separate scanner as needed', 'Integrated scan options'], ['Connectivity', 'Review environment', 'Review environment']].map(([row, first, second]) => <tr key={row} className="border-t border-slate-100"><th className="p-3 font-bold text-slate-700">{row}</th><td className="p-3 text-slate-600">{first}</td><td className="p-3 text-slate-600">{second}</td></tr>)}</tbody></table></div>}</div>
                    </div>
                    <Photo id="photo-1517336714731-489689fd1ca8" alt="Laptop as an example of a device type for work and learning" className="h-72 rounded-[28px] shadow-lg sm:h-[420px]" />
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Device selector" title="Which Device Fits Your Requirement?" description="Select an intended use to see a neutral direction for a product discussion, not a definitive recommendation." />
                <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-[0.9fr_1.1fr]"><label className="block rounded-[26px] border border-slate-200 bg-[#F5F7FB] p-6"><span className="mb-3 block text-sm font-black text-[#173A9B]">I need a device for:</span><select value={deviceUse} onChange={(event) => setDeviceUse(event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 outline-none focus:border-[#0879C9]">{['Student learning', 'Teacher work', 'School administration', 'Computer laboratory', 'Graphic / design work', 'Business operations', 'General office use'].map((option) => <option key={option}>{option}</option>)}</select><p className="mt-3 text-xs text-slate-500">Consider software, environment, users and connectivity before specifying.</p></label><div className="rounded-[26px] bg-[#edf6ff] p-6"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Possible Direction</p><h3 className="mt-3 text-2xl font-black text-[#173A9B]">{deviceUse === 'Student learning' ? 'Tablet / Laptop / Lab Device' : deviceUse === 'Teacher work' || deviceUse === 'Business operations' ? 'Laptop / Desktop' : deviceUse === 'Computer laboratory' ? 'Desktop Lab / Shared Device Setup' : deviceUse === 'Graphic / design work' ? 'Performance-focused Workstation Assessment' : 'Laptop / Desktop / Custom Assessment'}</h3><p className="mt-3 text-sm leading-6 text-slate-600">This direction is a conversation starter only. Product choice depends on the requested use and confirmed specifications.</p></div></div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]"><Photo id="photo-1509062522246-3755977927d7" alt="Digital learning environment with students and classroom technology" className="h-72 rounded-[28px] shadow-lg sm:h-96" /><div><SectionHeading centered={false} eyebrow="Tablets and mobile learning" title="Bring Digital Learning Into More Classrooms" description="Mobile devices can support activities such as reading, educational applications, class activities, assessments, research and teacher resources." /><div className="mt-6 rounded-2xl bg-white p-4 shadow-sm"><Flow steps={['Device', 'Learning Content', 'Classroom Activity', 'Student Engagement']} /></div><p className="mt-4 text-xs text-slate-500">Use cases are examples. Access to specific learning platforms is not implied.</p></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]"><div><SectionHeading centered={false} eyebrow="Printers and scanners" title="Printing That Supports School Operations" description="Explore print and scan equipment around document types, usage, color needs, connectivity and intended environment." /><div className="mt-6 grid gap-3 sm:grid-cols-2">{['Exams and worksheets', 'Report documents', 'Administrative forms', 'Certificates and notices', 'Learning materials', 'Scanning and records'].map((item) => <div key={item} className="rounded-xl bg-[#F5F7FB] p-3 text-sm font-bold text-[#173A9B]">{item}</div>)}</div><div className="mt-6"><Flow steps={['Digital File', 'Print', 'Review', 'Distribute']} /></div></div><div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-7"><div className="flex items-center gap-3"><HiPrinter size={27} className="text-[#0879C9]" /><h3 className="text-xl font-black text-[#173A9B]">Sample Printer Specification</h3></div><div className="mt-5 grid gap-4 sm:grid-cols-2">{[['Print type', printType, setPrintType, ['Single-function', 'Multifunction', 'To be discussed']], ['Color', printColor, setPrintColor, ['Color', 'Monochrome', 'Color and monochrome', 'To be discussed']], ['Approximate usage', printVolume, setPrintVolume, ['Occasional use', 'Regular school use', 'High-volume environment', 'To be discussed']], ['Scan requirement', printScan, setPrintScan, ['Required', 'Not required', 'To be discussed']]].map(([label, value, onChange, options]) => <label key={label} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm">{options.map((option) => <option key={option}>{option}</option>)}</select></label>)}</div><p className="mt-4 text-xs text-slate-500">This is a planning aid. No page-per-minute rate, price or model is implied.</p></div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Networking equipment" title="Connect Your School" description="Networking equipment can connect users and devices across a learning or working environment. Equipment supply is separate from networking installation." /><div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]"><div className="rounded-[26px] bg-[#173A9B] p-5 text-white sm:p-7"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Concept · Equipment architecture</p><div className="mt-5 flex flex-col items-center gap-2">{[['Internet', HiGlobeAlt], ['Router', HiWifi], ['Network Switch', HiServerStack], ['Wi-Fi Access Points', HiWifi], ['Computers · Tablets · Printers', HiComputerDesktop]].map(([label, Icon], index) => <div key={label} className="w-full max-w-sm"><div className="flex min-h-12 items-center justify-center gap-3 rounded-xl bg-white/10 px-3 text-sm font-black"><Icon size={20} />{label}</div>{index < 4 && <div className="mx-auto h-4 w-px bg-white/50" />}</div>)}</div><div className="mt-5 flex flex-wrap justify-center gap-2">{['Staff network', 'Student network', 'Administration network', 'CCTV network concept'].map((item) => <span key={item} className="rounded-full border border-white/20 px-3 py-1.5 text-[10px] font-bold">{item}</span>)}</div></div><div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample Network Design</p><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Environment</span><select value={networkEnvironment} onChange={(event) => setNetworkEnvironment(event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 text-sm">{['Small office', 'School', 'Computer lab', 'Multi-building environment'].map((option) => <option key={option}>{option}</option>)}</select></label><label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Main requirement</span><select value={networkNeed} onChange={(event) => setNetworkNeed(event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 text-sm">{['Internet connectivity', 'Wi-Fi coverage', 'Wired network', 'Device connectivity', 'Network expansion'].map((option) => <option key={option}>{option}</option>)}</select></label></div><p className="mt-4 text-sm font-bold text-[#173A9B]">{networkEnvironment} · {networkNeed}</p><div className="mt-3 flex flex-wrap gap-2">{networkNodes.map((node, index) => <span key={`${node}-${index}`} className="rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 py-2 text-xs font-semibold text-slate-700">{node}</span>)}</div><p className="mt-5 text-xs leading-5 text-slate-500">Concept only. No site survey is represented. Installation and configuration may be a separate service.</p><Link to="/ict/networking-cctv" className="mt-4 inline-flex items-center gap-2 text-sm font-black text-[#173A9B] underline">Explore Networking & CCTV Installation <HiArrowLongRight /></Link></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_0.9fr]"><div><SectionHeading centered={false} eyebrow="Educational software" title="Technology Is More Than Hardware" description="Software needs can be discussed alongside equipment as part of a school or organization’s technology requirements." /><div className="mt-6 flex flex-wrap gap-2">{['Productivity software', 'Educational applications', 'Learning tools', 'Security software', 'School administration software', 'Design software', 'Collaboration tools'].map((item) => <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#173A9B]">{item}</span>)}</div><p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold leading-6 text-amber-900">Software availability depends on licensing and vendor requirements. No official vendor partnership or license authorization is implied.</p></div><Photo id="photo-1516321318423-f06f85e504b3" alt="Digital workspace illustrating software requirements" className="h-72 rounded-[28px] shadow-lg sm:h-96" /></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Accessories" title="Complete the Setup" description="Accessories can be specified alongside devices to make a setup practical for its users and environment. Availability depends on current sourcing and quotation." /><div className="mx-auto mt-10 grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-5">{['Monitors', 'Keyboards and mice', 'Headsets and webcams', 'External storage and flash drives', 'Cables and adapters', 'Chargers and laptop bags', 'UPS and power protection', 'Other compatible accessories'].map((item, index) => <div key={item} className={`flex min-h-20 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 ${index === 6 ? 'bg-amber-50' : ''}`}><HiSquare3Stack3D className="shrink-0 text-[#0879C9]" size={20} /><span className="text-sm font-bold text-[#173A9B]">{item}</span></div>)}</div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Sample Computer Lab Concept" title="Build a Computer Lab Around Your School’s Needs" description="A lab plan can consider devices, connectivity, room context and optional components together." /><div className="mx-auto mt-10 max-w-7xl rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-8"><div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"><div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{['Student computer', 'Student computer', 'Student computer', 'Teacher workstation', 'Network switch', 'Wi-Fi access point', 'Printer', 'Display concept', 'Power protection'].map((item, index) => <div key={`${item}-${index}`} className="grid min-h-24 place-items-center rounded-xl border border-slate-200 bg-white p-3 text-center"><HiComputerDesktop className="text-[#0879C9]" size={23} /><span className="mt-2 text-xs font-bold text-[#173A9B]">{item}</span></div>)}</div><div className="mt-5"><Flow steps={['Students', 'Computers', 'Network', 'Internet', 'Learning Resources']} /></div></div><div className="rounded-2xl bg-[#173A9B] p-5 text-white"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Optional Components</p><div className="mt-4 space-y-2">{['Printing', 'Projection / display', 'Server or storage', 'CCTV', 'Backup power', 'Structured cabling'].map((item) => <div key={item} className="rounded-lg bg-white/10 p-3 text-sm font-bold">{item}</div>)}</div><p className="mt-4 text-xs leading-5 text-blue-100">Illustrative lab architecture only. This is not a claim that ILPHOTEX has installed this exact setup.</p></div></div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]"><div><SectionHeading centered={false} eyebrow="Administration technology" title="Technology for School Administration" description="A sample office setup can connect people, devices and systems around daily school operations." /><div className="mt-5"><Flow steps={['People', 'Devices', 'Systems', 'Information']} /></div><p className="mt-4 text-sm leading-6 text-slate-600">Possible components include a reception computer, finance workstation, school leader laptop, printer/scanner, network, backup and school management system.</p><Link to="/education/school-management-system" className="mt-4 inline-flex items-center gap-2 text-sm font-black text-[#173A9B] underline">Explore School Management System <HiArrowLongRight /></Link><p className="mt-3 text-xs text-slate-500">Conceptual relationship only. No automatic system integration is implied.</p></div><Photo id="photo-1497366754035-f200968a6e72" alt="Organized office workspace representing school administration technology" className="h-72 rounded-[28px] shadow-lg sm:h-96" /></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Technology procurement workflow" title="From Requirement to Delivery" description="The procurement journey can be discussed step by step. Timing and delivery arrangements are confirmed in the quotation." /><div className="mx-auto mt-10 max-w-7xl"><Flow steps={['Understand', 'Specify', 'Source', 'Quote', 'Confirm', 'Supply', 'Setup if agreed']} /><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[['Understand', 'Identify intended users and requirements.'], ['Specify', 'Discuss appropriate technical requirements.'], ['Source & quote', 'Confirm possible options and prepare a quotation.'], ['Confirm & supply', 'Arrange agreed products and delivery or collection.']].map(([title, text]) => <div key={title} className="rounded-xl border border-slate-200 bg-[#F5F7FB] p-4"><h3 className="font-black text-[#173A9B]">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{text}</p></div>)}</div><p className="mt-4 text-xs text-slate-500">Setup or configuration may be separately requested where available; it is not automatically included.</p></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Sample Request Builder" title="Build Your Technology Request" description="Create a no-price planning summary before contacting ILPHOTEX. Specifications and availability are confirmed through a quotation." /><div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.9fr]"><form onSubmit={submitBuilder} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-lg sm:p-7"><div className="grid gap-4 sm:grid-cols-2">{[
                ['Product Category', quoteCategory, setQuoteCategory, ['Computer', 'Tablet', 'Printer', 'Network', 'Software', 'Accessories']],
                ['Quantity', quoteQuantity, setQuoteQuantity, null],
                ['Intended Use', quoteUse, setQuoteUse, ['Computer lab', 'Administration', 'Classroom technology', 'Printing', 'Networking', 'Digital learning', 'Mixed requirement']],
                ['Preferred Specification', quoteSpecification, setQuoteSpecification, ['To be discussed', 'Sample specification available', 'Customer-defined requirement']],
            ].map(([label, value, onChange, options]) => <label key={label} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}</span>{options ? <select value={value} onChange={(event) => onChange(event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 text-sm">{options.map((option) => <option key={option}>{option}</option>)}</select> : <input type="number" min="1" value={value} onChange={(event) => onChange(event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 text-sm" />}</label>)}</div><label className="mt-4 block"><span className="mb-2 block text-xs font-black text-[#173A9B]">School / Organization</span><input value={quoteOrganization} onChange={(event) => setQuoteOrganization(event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 text-sm" /></label><label className="mt-4 block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Additional Requirements</span><textarea value={quoteExtra} onChange={(event) => setQuoteExtra(event.target.value)} rows="3" className="w-full rounded-lg border border-slate-200 bg-[#F5F7FB] p-3 text-sm" /></label><button type="submit" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#173A9B] px-5 py-3 font-black text-white">Request a Quote <HiArrowLongRight /></button></form><div className="rounded-[28px] bg-[#173A9B] p-6 text-white shadow-lg sm:p-7"><span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-wider">Sample Request Summary</span><h3 className="mt-4 text-2xl font-black">Your technology request</h3><dl className="mt-5 space-y-4">{[['Category', quoteCategory], ['Quantity', `${quoteQuantity || 'Not specified'} units`], ['Use', quoteUse], ['Preferred specification', quoteSpecification], ['Organization', quoteOrganization || 'Not specified'], ['Networking', mainRequirement === 'Networking' || mainRequirement === 'Computer Lab' ? 'Required / to be discussed' : 'To be discussed'], ['Printing', mainRequirement === 'Printing' || mainRequirement === 'Computer Lab' ? 'Required / to be discussed' : 'To be discussed'], ['Software', 'To be discussed']].map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-white/15 pb-2"><dt className="text-sm text-blue-100">{label}</dt><dd className="text-right text-sm font-black">{value}</dd></div>)}</dl><p className="mt-5 text-xs leading-5 text-blue-100">No prices or stock status are generated. This form opens a draft email for your review.</p></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Before you request technology" title="Technology Requirements Checklist" description="Use this local checklist to prepare for a technology discussion. Selections are not saved." /><div className="mx-auto mt-10 max-w-5xl rounded-[26px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-black text-[#173A9B]">Preparation progress</h3><span className="text-sm font-black text-[#0879C9]">{checkedPercent}% · {checklist.length}/{checklistItems.length}</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Technology requirements checklist progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={checkedPercent}><div className="h-full rounded-full bg-[#16A34A] transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${checkedPercent}%` }} /></div><div className="mt-5 grid gap-2 sm:grid-cols-2">{checklistItems.map((item) => <label key={item} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[#173A9B]"><input type="checkbox" checked={checklist.includes(item)} onChange={() => toggleChecklist(item)} className="h-4 w-4 accent-[#16A34A]" />{item}</label>)}</div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Sample Configuration" title="Technology setups can start from a clear use case" description="These are conceptual examples, not fixed ILPHOTEX packages or a guarantee of current availability." /><div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
                ['Computer Lab Setup', 'Computers + network + accessories + printing'], ['Administration Setup', 'Computers + printer + network + power accessories'], ['Digital Classroom Setup', 'Teacher device + student devices + display + connectivity'], ['Small Office Setup', 'Computers + printer + network + accessories'],
            ].map(([title, text]) => <article key={title} className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm"><span className="rounded-full bg-sky-50 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-[#0879C9]">Sample Configuration</span><h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="School Technology Ecosystem" title="Equipment is one part of the wider technology environment" description="Explore conceptual connections between devices, infrastructure and digital services. These links do not imply automatic integration." /><div className="mx-auto mt-10 grid max-w-7xl gap-5 lg:grid-cols-[1fr_0.7fr_1fr]"><div className="grid grid-cols-2 gap-3">{['Computers', 'Tablets', 'Printers', 'Network', 'Software'].map((item) => <div key={item} className="flex min-h-16 items-center gap-2 rounded-xl bg-[#edf6ff] p-3 text-sm font-black text-[#173A9B]"><HiComputerDesktop className="shrink-0 text-[#0879C9]" />{item}</div>)}</div><div className="grid place-items-center rounded-[28px] bg-[#173A9B] p-6 text-center text-white"><HiAcademicCap size={38} /><h3 className="mt-3 text-xl font-black">School Technology</h3><p className="mt-2 text-xs text-blue-100">Conceptual ecosystem</p></div><div className="grid grid-cols-2 gap-3">{[['School Management System', '/education/school-management-system'], ['School Website', '/education/school-website'], ['Digital Learning', '/education/training'], ['CCTV', '/ict/networking-cctv'], ['Technical Support', '/ict/computer-repair']].map(([item, path]) => <Link key={item} to={path} className="flex min-h-16 items-center justify-between gap-2 rounded-xl bg-emerald-50 p-3 text-sm font-black text-[#173A9B] hover:bg-emerald-100">{item}<HiArrowLongRight className="shrink-0" /></Link>)}</div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]"><div><SectionHeading centered={false} eyebrow="Separate ILPHOTEX services" title="Technology Doesn't End at Delivery" description="Related services can be requested separately depending on your needs and the agreed scope." /><p className="mt-4 text-sm leading-6 text-slate-600">Repair, installation, training and development services are not automatically included with equipment purchases.</p></div><div className="grid gap-3 sm:grid-cols-2">{supportLinks.map(([label, path]) => <Link key={label} to={path} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-black text-[#173A9B] hover:border-[#0879C9]">{label}<HiArrowLongRight className="shrink-0" /></Link>)}</div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Who we supply" title="Technology requirements for different environments" /><div className="mx-auto mt-10 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-5">{Object.entries(audienceInfo).map(([type, description]) => <button key={type} type="button" onClick={() => setAudience(type)} aria-pressed={audience === type} className={`min-h-40 rounded-[22px] border p-5 text-left transition ${audience === type ? 'border-[#173A9B] bg-[#173A9B] text-white shadow-lg' : 'border-slate-200 bg-white text-[#173A9B]'}`}><HiBriefcase size={22} /><h3 className="mt-4 font-black">{type}</h3><p className={`mt-2 text-xs leading-5 ${audience === type ? 'text-blue-100' : 'text-slate-600'}`}>{description}</p></button>)}</div><div className="mx-auto mt-4 max-w-7xl rounded-xl bg-[#edf6ff] p-4 text-sm text-[#173A9B]"><strong>Selected audience:</strong> {audience} · {audienceInfo[audience]}</div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[0.8fr_1.2fr]"><div><SectionHeading centered={false} eyebrow="Technology Assessment Concept" title="Not Sure What You Need?" description="These questions help organize the technology discussion. They do not generate a definitive product recommendation." /><a href="tel:+250785635329" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#173A9B] px-4 py-3 text-sm font-black text-white">Talk to ILPHOTEX <HiPhone /></a></div><div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-lg sm:p-7"><div className="grid gap-4 sm:grid-cols-2">{[
                ['users', 'How many users?', ['Small group', 'Medium group', 'Large group', 'Not sure']], ['use', 'What will it be used for?', ['Learning and office work', 'Administration', 'Design / specialized work', 'Mixed use']], ['site', 'Where will it be installed?', ['Existing school building', 'Office', 'Computer lab', 'Multiple locations']], ['network', 'What network already exists?', ['Wired network', 'Wi-Fi', 'Both', 'Not sure yet']], ['power', 'What power infrastructure exists?', ['Available', 'Needs review', 'To be discussed']], ['software', 'Is software required?', ['Yes', 'No', 'To be discussed']], ['setup', 'Is installation required?', ['Yes', 'No', 'To be discussed']],
            ].map(([field, label, options]) => <label key={field} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}</span><select value={assessment[field]} onChange={(event) => updateAssessment(field, event.target.value)} className="min-h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 text-sm">{options.map((option) => <option key={option}>{option}</option>)}</select></label>)}</div><div className="mt-5 rounded-xl bg-[#edf6ff] p-4"><p className="text-xs font-black uppercase tracking-widest text-[#0879C9]">Recommended Discussion Areas</p><p className="mt-2 text-sm leading-6 text-slate-700">Users: <strong>{assessment.users}</strong> · Use: <strong>{assessment.use}</strong> · Site: <strong>{assessment.site}</strong> · Network: <strong>{assessment.network}</strong> · Power: <strong>{assessment.power}</strong> · Software: <strong>{assessment.software}</strong> · Setup: <strong>{assessment.setup}</strong></p></div></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Relevant product and environment visuals" title="Technology for learning and work" description="Illustrative photos show relevant environments and equipment categories, not specific stock items or vendor models." /><div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
                ['photo-1496181133206-80ce9b88a853', 'Laptop computer'], ['photo-1517336714731-489689fd1ca8', 'Computer for learning or work'], ['photo-1544244015-0df4b3ffc6b0', 'Tablet device'], ['photo-1612815154858-60aa4c59eaa6', 'Printer equipment'], ['photo-1558494949-ef010cbdcc31', 'Network infrastructure'], ['photo-1587829741301-dc798b83add3', 'Computer accessories'], ['photo-1509062522246-3755977927d7', 'School technology environment'], ['photo-1497366754035-f200968a6e72', 'Office technology environment'],
            ].map(([id, alt]) => <figure key={alt} className="overflow-hidden rounded-[20px] border border-slate-200 bg-white"><Photo id={id} alt={alt} className="h-48" /><figcaption className="p-3 text-xs font-bold text-[#173A9B]">{alt} · Sample visual</figcaption></figure>)}</div></section>

            <section id="request-quote" className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Request current availability" title="Tell Us What Technology You Need" description="Share your requirements. Product options, specifications, availability and arrangements can then be discussed for a tailored quotation." /><form onSubmit={submitQuote} className="mx-auto mt-10 max-w-5xl rounded-[28px] border border-slate-200 bg-white p-5 shadow-xl sm:p-8"><div className="grid gap-4 sm:grid-cols-2">{[
                ['Name', 'text', true], ['School / Organization', 'text', true], ['Role', 'text', false], ['Phone', 'tel', false], ['Email', 'email', true], ['Quantity', 'text', false], ['Intended use', 'text', false], ['Preferred specification', 'text', false], ['Installation / setup requirement', 'text', false], ['Delivery / location information', 'text', false],
            ].map(([label, type, required]) => <label key={label} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}{required && <span aria-hidden="true"> *</span>}</span><input name={label} type={type} required={required} className="min-h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 text-sm outline-none focus:border-[#0879C9]" /></label>)}
                <label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Product category</span><select name="Product category" className="min-h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FB] px-3 text-sm">{['Computer', 'Tablet', 'Printer', 'Network equipment', 'Software', 'Accessories', 'Mixed requirement'].map((option) => <option key={option}>{option}</option>)}</select></label><label className="block sm:col-span-2"><span className="mb-2 block text-xs font-black text-[#173A9B]">Additional requirements</span><textarea name="Additional requirements" rows="4" className="w-full rounded-lg border border-slate-200 bg-[#F5F7FB] p-3 text-sm outline-none focus:border-[#0879C9]" /></label></div><div className="mt-6 flex flex-wrap gap-3"><button type="submit" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#173A9B] px-5 py-3 font-black text-white hover:bg-[#12004A]">Request a Technology Quote <HiArrowLongRight /></button><a href="https://wa.me/250795975339" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-black text-[#173A9B]">WhatsApp ILPHOTEX <HiPhone /></a></div><p className="mt-4 text-xs leading-5 text-slate-500">Submitting opens a prepared email for you to review and send. This page does not save form data or confirm stock, pricing or delivery.</p></form></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Frequently asked questions" title="Technology Supply FAQ" /><div className="mx-auto mt-9 max-w-4xl space-y-3">{faqItems.map(([question, answer], index) => <div key={question} className="rounded-2xl border border-slate-200 bg-[#F5F7FB]"><h3><button type="button" aria-expanded={openFaq === index} aria-controls={`supply-faq-${index}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]">{question}<HiChevronDown className={`shrink-0 transition-transform motion-reduce:transition-none ${openFaq === index ? 'rotate-180' : ''}`} /></button></h3>{openFaq === index && <div id={`supply-faq-${index}`} className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</div>}</div>)}</div></section>

            <section className="bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-5 py-16 text-white sm:px-6 sm:py-24"><div className="mx-auto max-w-4xl text-center"><HiSparkles className="mx-auto text-blue-100" size={30} /><p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">ILPHOTEX LTD · Innovate · Connect · Grow</p><h2 className="mt-4 text-3xl font-black sm:text-5xl">Build the Right Technology Setup for Your School.</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100">Tell ILPHOTEX what you need, how you plan to use it, and the scale of your environment. We can discuss the technology requirements and prepare a tailored quotation.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><a href="#request-quote" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 font-black text-[#173A9B]">Request a Technology Quote <HiArrowLongRight /></a><a href="tel:+250785635329" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-black text-white">Talk to ILPHOTEX <HiPhone /></a></div><div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-blue-100"><a href="tel:+250785635329">+250 785 635 329</a><a href="https://wa.me/250795975339" target="_blank" rel="noreferrer">WhatsApp +250 795 975 339</a><a href="mailto:ilphotechltd@gmail.com">ilphotechltd@gmail.com</a><span>Kigali, Rwanda — Remera</span></div></div></section>
        </main>
    );
}