import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    HiAcademicCap,
    HiArrowLongRight,
    HiBellAlert,
    HiBriefcase,
    HiBuildingOffice2,
    HiCalendarDays,
    HiCheckCircle,
    HiChevronDown,
    HiClock,
    HiCube,
    HiDocumentText,
    HiExclamationTriangle,
    HiGlobeAlt,
    HiMapPin,
    HiPhone,
    HiShieldCheck,
    HiSparkles,
    HiTruck,
    HiUserGroup,
    HiUsers,
} from 'react-icons/hi2';

const serviceAreas = [
    {
        title: 'Freight Transportation',
        description: 'Discuss the movement of business goods, equipment, school supplies and other planned cargo.',
        planning: 'Origin, destination, cargo description, approximate quantity, timing and transport mode.',
        icon: HiTruck,
        status: 'Available depending on service arrangement',
    },
    {
        title: 'Warehouse & Storage Planning',
        description: 'Storage requirements can be reviewed as part of a logistics arrangement, subject to available facilities and service partners.',
        planning: 'Item type, quantity, storage duration and handling requirements.',
        icon: HiBuildingOffice2,
        status: 'Subject to facility availability',
    },
    {
        title: 'Supply Chain Planning',
        description: 'Organize a discussion around procurement, inventory, transport, storage and distribution needs.',
        planning: 'Suppliers, source points, destinations, shipment stages and dependencies.',
        icon: HiGlobeAlt,
        status: 'Planning concept',
    },
    {
        title: 'Cargo Visibility Concepts',
        description: 'Review what shipment-status information a business may need throughout a movement plan.',
        planning: 'Reference conventions, handoff points and update expectations.',
        icon: HiMapPin,
        status: 'Sample interface · Not live tracking',
    },
    {
        title: 'Customs & Border Coordination',
        description: 'Customs-related requirements can be reviewed and coordinated according to the shipment and applicable procedures.',
        planning: 'Cargo description, origin, destination and supporting-document questions.',
        icon: HiDocumentText,
        status: 'Coordination concept · No clearance license claimed',
    },
    {
        title: 'Delivery & Distribution',
        description: 'Discuss planned delivery requirements, destination groups and distribution sequence.',
        planning: 'Locations, quantities, stop sequence and delivery timing.',
        icon: HiUserGroup,
        status: 'See Delivery Services for related requests',
    },
    {
        title: 'Shipment Planning',
        description: 'Bring cargo, route, transport, storage and timing details together for a quote request.',
        planning: 'Shipment profile, special handling, documentation and contacts.',
        icon: HiCalendarDays,
        status: 'Planning support',
    },
    {
        title: 'Business Logistics Support',
        description: 'Review a business or organization’s movement requirements and possible coordination needs.',
        planning: 'Business context, operating sites and specific shipment needs.',
        icon: HiBriefcase,
        status: 'Subject to service scope',
    },
];

const logisticsStages = [
    ['Supplier', 'Identify the source or supplier connected to the shipment.'],
    ['Procurement', 'Discuss purchase timing and the information needed for movement.'],
    ['Warehouse', 'Review storage requirements, if any, subject to available facilities.'],
    ['Freight', 'Consider a transport mode based on cargo and route requirements.'],
    ['Customs / Border', 'Review shipment-related requirements under applicable procedures.'],
    ['Destination', 'Confirm the destination and intended receiving arrangement.'],
    ['Customer', 'Clarify the handoff and any follow-up needs.'],
];

const checklistItems = [
    'Cargo type identified', 'Quantity estimated', 'Origin confirmed', 'Destination confirmed',
    'Transport requirement', 'Storage requirement', 'Timing', 'Special handling',
    'Documentation', 'Contact person',
];

const faqItems = [
    ['What logistics services can I discuss with ILPHOTEX?', 'You can discuss freight and cargo movement, delivery and distribution, shipment planning, storage needs subject to available facilities, supply-chain planning concepts and customs-related coordination requirements.'],
    ['Does ILPHOTEX operate its own warehouse?', 'This page does not claim ILPHOTEX owns or operates a warehouse. Storage requests can be reviewed subject to facility availability and service partners.'],
    ['Can I track my shipment live?', 'No live tracking service is represented here. The tracking panel is a sample interface concept and does not query shipment data.'],
    ['Does ILPHOTEX provide customs clearance?', 'Customs-related requirements can be reviewed and coordinated according to the shipment and applicable procedures. This page does not claim a customs-clearing license or guarantee clearance.'],
    ['Can I request freight transport?', 'Yes. Share cargo details, origin, destination, quantity and timing to request a quotation. Modes, routes and availability depend on the arrangement.'],
    ['Can you help with school supply logistics?', 'School supply movement can be discussed for books, stationery, uniforms, ICT equipment, printed materials and related requirements. No school contracts are implied.'],
    ['Do you provide supply-chain software?', 'No supply-chain management software or ERP integration is claimed by this page. The dashboards shown are sample planning concepts.'],
    ['How do I request a logistics quote?', 'Use the planning wizard to prepare details for the existing ILPHOTEX quote form. Review the information before submitting your request.'],
    ['Are freight prices and transit times shown?', 'No. Pricing and transit timing depend on the shipment, route, service providers, requirements and quotation.'],
];

const imageUrl = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

function Photo({ id, alt, className = '' }) {
    const [failed, setFailed] = useState(false);
    return (
        <div className={`overflow-hidden bg-[linear-gradient(135deg,#dbeafe,#e0f2fe)] ${className}`}>
            {!failed ? <img src={imageUrl(id)} alt={alt} loading="lazy" className="h-full w-full object-cover" onError={() => setFailed(true)} /> : <div role="img" aria-label={alt} className="grid h-full w-full place-items-center text-[#173A9B]"><HiTruck size={42} /></div>}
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

function Flow({ steps }) {
    return (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => <div key={`${step}-${index}`} className="flex min-w-0 items-center gap-2"><div className="flex min-h-12 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#edf6ff] text-xs font-black text-[#173A9B]">{index + 1}</span><span className="text-xs font-bold text-[#173A9B]">{step}</span></div>{index < steps.length - 1 && <HiArrowLongRight className="hidden shrink-0 text-slate-300 sm:block" aria-hidden="true" />}</div>)}
        </div>
    );
}

const shipmentStages = ['Requested', 'Confirmed', 'Pickup Planned', 'In Transit', 'Arrived', 'Delivered'];

export default function LogisticsServices() {
    const navigate = useNavigate();
    const [activeService, setActiveService] = useState(0);
    const [supplyStage, setSupplyStage] = useState(0);
    const [freightMode, setFreightMode] = useState('Road Freight');
    const [trackReference, setTrackReference] = useState('');
    const [trackingNotice, setTrackingNotice] = useState('');
    const [customsChecklist, setCustomsChecklist] = useState([]);
    const [plannerChecklist, setPlannerChecklist] = useState([]);
    const [faqOpen, setFaqOpen] = useState(0);
    const [plannerStep, setPlannerStep] = useState(0);
    const [plannerError, setPlannerError] = useState('');
    const [routeEnvironment, setRouteEnvironment] = useState('School supplies');
    const [cargo, setCargo] = useState({
        type: 'General Goods', size: 'Medium', quantity: '1', handling: 'Standard',
        origin: '', destination: '', transport: 'Road Freight', storage: 'Not Required',
        date: '', documents: 'To be reviewed', special: '', notes: '',
        name: '', organization: '', phone: '', email: '',
    });

    useEffect(() => {
        document.title = 'Logistics & Freight Planning Services in Kigali | ILPHOTEX LTD';
        const description = 'Plan freight, cargo movement, storage needs, distribution and shipment requirements with ILPHOTEX in Kigali, Rwanda. Request a logistics quotation.';
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'description';
            document.head.appendChild(meta);
        }
        meta.content = description;
    }, []);

    const service = serviceAreas[activeService];
    const checklistProgress = Math.round((plannerChecklist.length / 10) * 100);
    const updateCargo = (field, value) => setCargo((current) => ({ ...current, [field]: value }));
    const toggleItem = (setter, item) => setter((current) => current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]);

    const submitTrackConcept = (event) => {
        event.preventDefault();
        setTrackingNotice(trackReference.trim()
            ? 'This tracking feature is a concept only. No shipment data was queried. Contact ILPHOTEX to discuss a shipment request.'
            : 'Enter a sample reference to view the tracking interface concept. No live shipment lookup is available.');
    };

    const advancePlanner = () => {
        if (plannerStep === 9 && (!cargo.name.trim() || !cargo.phone.trim() || !cargo.email.trim())) {
            setPlannerError('Add a contact name, phone and email before reviewing the request.');
            return;
        }
        setPlannerError('');
        setPlannerStep((step) => Math.min(step + 1, 10));
    };

    const submitLogisticsPlan = (event) => {
        event.preventDefault();
        if (!cargo.name.trim() || !cargo.phone.trim() || !cargo.email.trim()) {
            setPlannerError('Add a contact name, phone and email before continuing.');
            setPlannerStep(9);
            return;
        }
        const message = [
            `Cargo type: ${cargo.type}`,
            `Approximate size: ${cargo.size}`,
            `Quantity: ${cargo.quantity || 'To be discussed'}`,
            `Origin: ${cargo.origin || 'To be discussed'}`,
            `Destination: ${cargo.destination || 'To be discussed'}`,
            `Transport mode preference: ${cargo.transport}`,
            `Storage requirement: ${cargo.storage}`,
            `Preferred timing: ${cargo.date || 'To be discussed'}`,
            `Documentation / customs considerations: ${cargo.documents}`,
            `Handling: ${cargo.handling}`,
            `Special requirements: ${cargo.special || 'None specified'}`,
            `Additional notes: ${cargo.notes || 'None specified'}`,
        ].join('\n');
        navigate('/quote', {
            state: {
                logisticsService: {
                    name: cargo.name,
                    email: cargo.email,
                    phone: cargo.phone,
                    company: cargo.organization,
                    department: '3',
                    service: 'Logistics Services',
                    quantity: cargo.quantity,
                    location: cargo.origin,
                    preferred_start_date: /^\d{4}-\d{2}-\d{2}$/.test(cargo.date) ? cargo.date : '',
                    message,
                    additional_notes: `Destination: ${cargo.destination || 'To be discussed'}; Transport: ${cargo.transport}; Storage: ${cargo.storage}; Documentation: ${cargo.documents}`,
                },
            },
        });
    };

    const togglePlannerChecklist = (item) => toggleItem(setPlannerChecklist, item);
    const toggleCustomsChecklist = (item) => toggleItem(setCustomsChecklist, item);

    return (
        <main className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
            <section className="relative overflow-hidden bg-[linear-gradient(125deg,#173A9B_0%,#0879C9_62%,#4917EC_140%)] px-5 py-16 text-white sm:px-6 sm:py-24">
                <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,.9)_1px,transparent_1px)] [background-size:24px_24px]" />
                <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                    <div><span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Logistics planning · Kigali, Rwanda</span><h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.08] sm:text-5xl lg:text-6xl">Move Smarter. Connect the Supply Chain.</h1><p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">Flexible logistics planning for freight, cargo, business supplies, storage requirements and coordinated movement across the supply chain.</p><div className="mt-8 flex flex-wrap gap-3"><a href="#logistics-planner" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 font-black text-[#173A9B] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">Plan Your Logistics <HiArrowLongRight /></a><a href="#logistics-services" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 font-black text-white hover:bg-white/15">Explore Logistics Services <HiArrowLongRight /></a></div><div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-blue-100"><span>ILPHOTEX LTD</span><span>Innovate · Connect · Grow</span><span>Kigali, Rwanda — Remera</span></div></div>
                    <div className="rounded-[28px] border border-white/20 bg-white/10 p-3 shadow-[0_35px_90px_rgba(10,18,38,.35)] backdrop-blur-sm sm:p-5"><div className="relative overflow-hidden rounded-[22px] bg-white p-3 shadow-xl sm:p-4"><Photo id="photo-1586528116311-ad8dd3c8310d" alt="Freight and cargo handling concept for a sample supply chain" className="h-64 rounded-[18px] sm:h-[360px]" /><div className="absolute left-6 top-6 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-[#173A9B]">Sample Logistics Interface</div><div className="absolute bottom-6 right-6 w-[min(310px,calc(100%-3rem))] rounded-2xl border border-slate-200 bg-white/95 p-4 text-[#172033] shadow-xl backdrop-blur"><div className="flex items-center justify-between gap-2"><p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#0879C9]">Shipment · Sample</p><HiCube className="text-[#0879C9]" /></div><div className="mt-3 space-y-2 text-xs">{[['Reference', 'SAMPLE-001'], ['Origin', 'Sample Location'], ['Destination', 'Sample Location'], ['Mode', 'Road Freight']].map(([label, value]) => <div key={label} className="flex justify-between gap-3"><span className="text-slate-500">{label}</span><strong className="text-right text-[#173A9B]">{value}</strong></div>)}</div><span className="mt-3 inline-flex rounded-full bg-amber-50 px-3 py-1 text-[9px] font-black uppercase text-amber-800">Status: Planning · Demo</span></div></div><p className="mt-3 text-center text-[10px] text-blue-100">Sample illustration. No fleet, warehouse, live shipment or tracking data is shown.</p></div>
                </div>
            </section>

            <section className="bg-white px-5 py-7 sm:px-6"><div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">{['Cargo requirements', 'Origin & destination', 'Transport & storage', 'Quote request'].map((item, index) => <div key={item} className="flex items-center gap-3 rounded-xl bg-[#F5F7FB] px-4 py-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#173A9B] text-xs font-black text-white">0{index + 1}</span><span className="text-sm font-black text-[#173A9B]">{item}</span></div>)}</div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Supply chain planning" title="Your Supply Chain, Connected" description="A planning view can help identify which parties and stages may need to be coordinated. Some stages may involve other service providers." /><div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]"><div className="grid grid-cols-2 gap-2">{['Supplier', 'Procurement', 'Warehouse', 'Freight', 'Customs / Border', 'Destination', 'Customer'].map((stage, index) => <button key={stage} type="button" aria-pressed={supplyStage === index} onClick={() => setSupplyStage(index)} className={`flex min-h-12 items-center gap-3 rounded-xl border px-3 text-left text-xs font-black ${supplyStage === index ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-white text-[#173A9B]'}`}><span className="text-[9px] opacity-70">0{index + 1}</span>{stage}</button>)}</div><div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><p className="text-[10px] font-black uppercase tracking-wider text-[#0879C9]">Supply chain stage 0{supplyStage + 1}</p><h3 className="mt-3 text-2xl font-black text-[#173A9B]">{logisticsStages[supplyStage][0]}</h3><p className="mt-3 leading-7 text-slate-600">{logisticsStages[supplyStage][1]}</p><p className="mt-5 rounded-xl bg-[#edf6ff] p-4 text-xs leading-5 text-[#173A9B]">Planning and coordination may involve multiple service providers. ILPHOTEX does not claim direct control of every supply chain stage.</p></div></div></section>

            <section id="logistics-services" className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Logistics service explorer" title="Our Logistics Services" description="Select a service area to review its planning focus and the information that may be useful for a quotation discussion." /><div className="mx-auto mt-10 max-w-7xl"><div role="tablist" aria-label="Logistics services" className="flex gap-2 overflow-x-auto pb-3">{serviceAreas.map((item, index) => <button key={item.title} type="button" role="tab" aria-selected={activeService === index} aria-controls="logistics-service-panel" tabIndex={activeService === index ? 0 : -1} onKeyDown={(event) => { if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return; event.preventDefault(); const direction = event.key === 'ArrowRight' ? 1 : -1; const next = (activeService + direction + serviceAreas.length) % serviceAreas.length; setActiveService(next); event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next]?.focus(); }} onClick={() => setActiveService(index)} className={`min-h-12 shrink-0 rounded-xl border px-4 py-3 text-sm font-black ${activeService === index ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-[#F5F7FB] text-[#173A9B]'}`}>{item.title}</button>)}</div><article id="logistics-service-panel" role="tabpanel" className="mt-4 grid gap-6 rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-6 shadow-sm lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{service.status}</p><h3 className="mt-3 text-2xl font-black text-[#173A9B]">{service.title}</h3><p className="mt-3 leading-7 text-slate-600">{service.description}</p><a href="#logistics-planner" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#173A9B] px-4 py-3 text-sm font-black text-white">Plan This Requirement <HiArrowLongRight /></a></div><div className="rounded-2xl bg-white p-5"><div className="flex items-center gap-3"><service.icon className="text-[#0879C9]" size={26} /><h4 className="font-black text-[#173A9B]">Planning focus</h4></div><p className="mt-3 text-sm leading-6 text-slate-600">{service.planning}</p><p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">Service scope, facilities and availability depend on the actual arrangement and quotation.</p></div></article></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]"><div><SectionHeading centered={false} eyebrow="Freight planning" title="Plan Freight Around the Cargo and Route" description="Discuss business goods, equipment, school supplies, bulk materials and other commercial cargo." /><p className="mt-4 text-sm leading-6 text-slate-600">Transport mode and availability depend on cargo, origin, destination and service arrangement. No weight limits or freight rates are generated here.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{[['Origin', 'Sample Location'], ['Destination', 'Sample Location'], ['Cargo', 'Sample Goods'], ['Quantity', 'Sample · To discuss'], ['Mode', freightMode], ['Status', 'Planning']].map(([label, value]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[9px] font-black uppercase tracking-wider text-slate-500">{label}</p><p className="mt-2 text-sm font-black text-[#173A9B]">{value}</p></div>)}</div><span className="mt-4 inline-flex rounded-full bg-amber-50 px-3 py-1 text-[9px] font-black uppercase text-amber-800">Sample freight planning interface</span></div><Photo id="photo-1586528116311-ad8dd3c8310d" alt="Freight cargo in a sample transport planning visual" className="h-72 rounded-[28px] shadow-lg sm:h-[420px]" /></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Freight mode selector" title="How Should Your Cargo Move?" description="Select a planning direction to see the general considerations involved." /><div className="mx-auto mt-9 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]"><div className="grid grid-cols-2 gap-2">{['Road Freight', 'Local Delivery', 'Inter-City Movement', 'Multi-Stop Delivery', 'Other Arrangement'].map((mode) => <button key={mode} type="button" aria-pressed={freightMode === mode} onClick={() => setFreightMode(mode)} className={`min-h-12 rounded-xl border px-3 text-left text-xs font-black ${freightMode === mode ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-white text-[#173A9B]'}`}>{mode}</button>)}</div><div className="rounded-[26px] border border-slate-200 bg-[#F5F7FB] p-6"><p className="text-[10px] font-black uppercase tracking-wider text-[#0879C9]">Planning guidance</p><h3 className="mt-3 text-2xl font-black text-[#173A9B]">{freightMode}</h3><p className="mt-3 leading-7 text-slate-600">{freightMode === 'Road Freight' ? 'Useful for planned movement between locations where road transport is appropriate.' : freightMode === 'Local Delivery' ? 'Consider pickup, destination and local delivery requirements.' : freightMode === 'Inter-City Movement' ? 'Routes and service arrangements outside the local area can be reviewed on request.' : freightMode === 'Multi-Stop Delivery' ? 'Discuss stop sequence, shipment quantities and receiving locations.' : 'Describe the cargo and desired arrangement for review.'}</p><p className="mt-4 text-xs text-slate-500">No international freight forwarding or carrier network is implied.</p></div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Warehouse & storage planning" title="Review Storage Requirements as Part of the Plan" description="Storage requirements can be reviewed subject to available facilities and service partners. ILPHOTEX ownership or operation of a warehouse is not claimed." /><div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.85fr]"><div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-7"><span className="rounded-full bg-white px-3 py-1 text-[9px] font-black uppercase text-[#0879C9]">Sample Warehouse Interface</span><div className="mt-5 grid gap-3 sm:grid-cols-2">{[['Item', 'Sample Product'], ['Quantity', 'Sample'], ['Location', 'Sample Zone'], ['Status', 'Sample · Planning']].map(([label, value]) => <div key={label} className="rounded-xl bg-white p-4"><p className="text-[9px] font-black uppercase tracking-wider text-slate-500">{label}</p><p className="mt-2 text-sm font-black text-[#173A9B]">{value}</p></div>)}</div><p className="mt-4 text-xs text-slate-500">Fictional inventory interface; no actual facility or stock is shown.</p></div><div className="rounded-[28px] bg-[#173A9B] p-5 text-white sm:p-7"><p className="text-[10px] font-black uppercase tracking-wider text-blue-100">Warehouse workflow · Concept</p><div className="mt-5"><Flow steps={['Inbound', 'Receive', 'Store', 'Pick', 'Pack', 'Dispatch']} /></div><p className="mt-5 text-xs leading-5 text-blue-100">Any storage step depends on suitable facility availability and the confirmed service arrangement.</p></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><SectionHeading centered={false} eyebrow="Supply chain visibility · Sample Dashboard" title="Review Planning Areas, Not Fake Alerts" description="This dashboard is a sample concept only. It is not connected to live operational data or an ERP." /></div><div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-lg sm:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-black text-[#173A9B]">Supply Chain Visibility</h3><span className="rounded-full bg-amber-50 px-3 py-1 text-[9px] font-black uppercase text-amber-800">Sample Dashboard</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{[['Inventory', 'Normal'], ['Transportation', 'Review'], ['Supplier', 'Review'], ['Warehouse', 'Attention'], ['Delivery', 'Normal']].map(([area, status], index) => <div key={area} className="rounded-xl border border-slate-200 bg-[#F5F7FB] p-3"><p className="text-xs font-black text-[#173A9B]">{area}</p><p className="mt-2 flex items-center gap-2 text-[10px] font-bold text-slate-600"><span className={`h-2 w-2 rounded-full ${['bg-[#16A34A]', 'bg-[#F59E0B]', 'bg-[#F59E0B]', 'bg-[#DC2626]', 'bg-[#16A34A]'][index]}`} />{status} · Sample</p></div>)}</div><p className="mt-4 text-xs text-slate-500">Statuses are illustrative planning examples, not actual alerts.</p></div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]"><div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-black uppercase tracking-wider text-[#0879C9]">Sample Tracking Interface</p><h3 className="mt-1 text-xl font-black text-[#173A9B]">Shipment status concept</h3></div><span className="rounded-full bg-amber-50 px-3 py-1 text-[9px] font-black uppercase text-amber-800">Not live data</span></div><div className="mt-5 space-y-2">{shipmentStages.map((stage, index) => <div key={stage} className="flex items-center gap-3 rounded-xl bg-white p-3"><span className={`grid h-8 w-8 place-items-center rounded-full text-xs font-black text-white ${index < 2 ? 'bg-[#16A34A]' : 'bg-[#173A9B]'}`}>{index + 1}</span><span className="text-sm font-black text-[#173A9B]">{stage}</span><span className="ml-auto text-[9px] font-bold uppercase text-slate-500">Sample</span></div>)}</div><div className="mt-4 rounded-xl bg-white p-4 text-xs"><p><strong className="text-[#173A9B]">Reference:</strong> SAMPLE-001</p><p className="mt-1"><strong className="text-[#173A9B]">Route:</strong> Sample Location → Sample Location</p><p className="mt-1"><strong className="text-[#173A9B]">Current status:</strong> Example only</p></div></div><div><SectionHeading centered={false} eyebrow="Cargo visibility concept" title="Shipment Status, Not a Live Tracker" description="The timeline illustrates possible status stages. It does not query references, GPS coordinates or shipment records." /><p className="mt-4 text-sm leading-6 text-slate-600">No real-time cargo monitoring or tracking infrastructure is claimed. If you have a shipment request, use the quote form or contact ILPHOTEX.</p></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><SectionHeading centered={false} eyebrow="Tracking feature concept" title="Track a Shipment" description="This is an interface concept only. It does not search or return fabricated tracking results." /></div><form onSubmit={submitTrackConcept} className="rounded-[26px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-7"><label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Shipment reference</span><input value={trackReference} onChange={(event) => setTrackReference(event.target.value)} placeholder="Example: SAMPLE-001" className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm" /></label><button type="submit" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#173A9B] px-4 text-sm font-black text-white">Check Status <HiArrowLongRight /></button><p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">Tracking feature concept · No live shipment lookup or status data.</p>{trackingNotice && <p role="status" className="mt-3 rounded-xl bg-white p-3 text-sm leading-6 text-[#173A9B]">{trackingNotice}</p>}</form></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]"><div><SectionHeading centered={false} eyebrow="Customs & border coordination" title="Review Shipment Requirements Under Applicable Procedures" description="Customs-related requirements can be reviewed and coordinated according to the shipment. This page does not claim a clearing license or guarantee clearance." /><p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">This is not legal advice. Requirements vary by cargo, route and applicable regulations. Customs coordination may involve other providers.</p><div className="mt-5"><Flow steps={['Documents', 'Shipment Review', 'Requirements', 'Coordination', 'Status', 'Next Transport']} /></div></div><div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-lg sm:p-7"><h3 className="text-xl font-black text-[#173A9B]">Customs document checklist · Concept</h3><div className="mt-5 space-y-2">{['Shipment details', 'Commercial documentation', 'Cargo description', 'Quantity', 'Origin', 'Destination', 'Required supporting documents', 'Special requirements'].map((item) => <label key={item} className="flex min-h-11 items-center gap-3 rounded-lg bg-[#F5F7FB] px-3 text-sm font-semibold text-[#173A9B]"><input type="checkbox" checked={customsChecklist.includes(item)} onChange={() => toggleCustomsChecklist(item)} className="h-4 w-4 accent-[#173A9B]" />{item}</label>)}</div><p className="mt-4 text-xs text-slate-500">Requirements vary by shipment and applicable regulations. This is not a complete compliance list.</p></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Logistics route concept" title="Origin. Hub. Border. Destination." description="A stylized route diagram to support planning discussions; no live map or customer shipment is represented." /><div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-[28px] border border-slate-200 bg-[#eaf3ed] p-5 sm:p-8"><div className="absolute inset-0 opacity-50 [background-image:linear-gradient(30deg,transparent_48%,#cfe0d5_49%,#cfe0d5_51%,transparent_52%),linear-gradient(150deg,transparent_48%,#cfe0d5_49%,#cfe0d5_51%,transparent_52%)] [background-size:66px_66px]" /><div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[['ORIGIN', 'Sample Location', HiMapPin], ['WAREHOUSE / HUB', 'Possible planning stop', HiBuildingOffice2], ['CUSTOMS / BORDER', 'Requirements to review', HiDocumentText], ['DESTINATION', 'Sample Location', HiGlobeAlt]].map(([label, detail, Icon]) => <div key={label} className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm"><Icon className="text-[#0879C9]" size={23} /><p className="mt-4 text-[9px] font-black uppercase tracking-wider text-[#0879C9]">{label}</p><p className="mt-1 text-sm font-black text-[#173A9B]">{detail}</p></div>)}</div><p className="relative mt-5 text-center text-xs font-bold text-[#173A9B]">Example logistics route · Sample only</p></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><SectionHeading centered={false} eyebrow="Business logistics" title="Plan the Movement Behind Daily Operations" description="Potential requests may include stock movement, equipment, office supplies, business goods, event materials and multi-location distribution." /></div><div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-lg"><div className="flex items-center justify-between gap-3 bg-[#173A9B] px-5 py-4 text-white"><h3 className="font-black">Business Logistics Dashboard</h3><span className="rounded-full bg-white/15 px-3 py-1 text-[9px] font-black uppercase">Sample</span></div><div className="grid gap-3 p-5 sm:grid-cols-2">{[['Shipment', 'Sample business goods'], ['Origin', 'Sample location'], ['Destination', 'Sample location'], ['Transport', 'To be discussed'], ['Storage', 'Optional planning need'], ['Status', 'Planning concept']].map(([label, value]) => <div key={label} className="rounded-xl bg-[#F5F7FB] p-4"><p className="text-[9px] font-black uppercase tracking-wider text-slate-500">{label}</p><p className="mt-2 text-sm font-black text-[#173A9B]">{value}</p></div>)}</div><p className="px-5 pb-5 text-xs text-slate-500">Fictional interface. No company, shipment or client records are shown.</p></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]"><div><SectionHeading centered={false} eyebrow="Education supply logistics" title="Connect School Supplies to Their Destination" description="Discuss logistics requirements for school materials without implying existing school contracts." /><div className="mt-5 flex flex-wrap gap-2">{['Books', 'Stationery', 'Uniforms', 'Sportswear', 'Graduation gowns', 'ICT equipment', 'Desks / chairs', 'Printed materials'].map((item) => <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#173A9B]">{item}</span>)}</div><div className="mt-5 flex flex-wrap gap-4">{[['Computer Supply', '/education/computer-supply'], ['School Supplies', '/education/books-supplies'], ['Printing', '/education/printing-materials'], ['School Branding', '/education/school-branding'], ['School Transport', '/transport/school-transport']].map(([label, path]) => <Link key={label} to={path} className="text-sm font-black text-[#173A9B] underline">{label} <HiArrowLongRight className="inline" /></Link>)}</div></div><div className="rounded-[26px] bg-[#173A9B] p-5 text-white sm:p-7"><span className="rounded-full bg-white/15 px-3 py-1 text-[9px] font-black uppercase">Supply flow · Concept</span><div className="mt-5 space-y-2">{['Books', 'Stationery', 'Uniforms', 'ICT Equipment', 'Printing', 'School'].map((item, index) => <div key={item} className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3"><span className="text-sm font-black">{item}</span><span className="text-[9px] font-bold text-blue-100">0{index + 1}</span></div>)}</div></div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><SectionHeading centered={false} eyebrow="Multi-location distribution" title="Plan Goods for Multiple Destinations" description="Use a sample table to think about delivery grouping. It is not a live distribution platform." /><p className="mt-4 text-xs text-slate-500">Sample distribution planning interface · Fictional locations and shipments.</p></div><div className="overflow-x-auto rounded-[24px] border border-slate-200 bg-white shadow-sm"><table className="w-full min-w-[560px] text-left text-xs"><thead className="bg-[#173A9B] text-white"><tr>{['Destination', 'Shipment', 'Quantity', 'Status'].map((item) => <th key={item} className="p-4">{item}</th>)}</tr></thead><tbody>{[['Sample Destination A', 'School supplies', 'Sample', 'Planning'], ['Sample Destination B', 'Business goods', 'Sample', 'Quote Requested'], ['Sample Destination C', 'Equipment', 'Sample', 'Planning'], ['Sample Destination D', 'Printed materials', 'Sample', 'Planning']].map((row) => <tr key={row[0]} className="border-t border-slate-100">{row.map((item, index) => <td key={`${row[0]}-${index}`} className={`p-4 ${index === 0 ? 'font-bold text-[#173A9B]' : 'text-slate-600'}`}>{item}</td>)}</tr>)}</tbody></table></div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Shipment documentation · Sample Interface" title="Keep Shipment Records in View" description="Document categories are examples for planning. This page does not process legal documents or store confidential files." /><div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['Shipment Request', 'Draft concept'], ['Delivery Note', 'To discuss'], ['Commercial Documentation', 'Requirements vary'], ['Supporting Documents', 'To review']].map(([title, detail]) => <article key={title} className="rounded-[22px] border border-slate-200 bg-[#F5F7FB] p-5"><HiDocumentText size={25} className="text-[#0879C9]" /><span className="mt-3 inline-flex rounded-full bg-white px-2.5 py-1 text-[8px] font-black uppercase text-[#0879C9]">Sample</span><h3 className="mt-3 font-black text-[#173A9B]">{title}</h3><p className="mt-2 text-xs text-slate-600">{detail}</p></article>)}</div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Logistics Command Center" title="A Dashboard Concept for Shipment Planning" description="Fictional dashboard only; not connected to live operations, inventory, tracking or software integrations." /><div className="mx-auto mt-10 max-w-7xl overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-xl"><div className="flex flex-wrap items-center justify-between gap-3 bg-[#173A9B] px-5 py-4 text-white"><h3 className="font-black">Logistics Command Center</h3><span className="rounded-full bg-white/15 px-3 py-1 text-[9px] font-black uppercase">Sample Command Center</span></div><div className="grid gap-3 bg-[#F5F7FB] p-4 sm:grid-cols-2 lg:grid-cols-3">{['Active Shipments', 'Pending Requests', 'Warehouse Items', 'Freight Plans', 'Documentation', 'Delivery Status'].map((item) => <div key={item} className="rounded-xl bg-white p-4"><p className="text-[9px] font-black uppercase tracking-wider text-[#0879C9]">{item}</p><p className="mt-2 text-sm font-black text-[#173A9B]">Sample data</p></div>)}</div><div className="overflow-x-auto p-4"><table className="w-full min-w-[680px] text-left text-xs"><thead className="bg-[#edf6ff] text-[#173A9B]"><tr>{['Reference', 'Cargo', 'Origin', 'Destination', 'Mode', 'Status'].map((item) => <th key={item} className="p-3">{item}</th>)}</tr></thead><tbody>{[['SAMPLE-001', 'Sample goods', 'Sample location', 'Sample location', 'Road Freight', 'Planning'], ['SAMPLE-002', 'School supplies', 'Sample location', 'Sample location', 'To discuss', 'Quote Requested'], ['SAMPLE-003', 'Equipment', 'Sample location', 'Sample location', 'To discuss', 'Confirmed']].map((row) => <tr key={row[0]} className="border-t border-slate-100">{row.map((item, index) => <td key={`${row[0]}-${index}`} className={`p-3 ${index === 0 ? 'font-bold text-[#173A9B]' : 'text-slate-600'}`}>{item}</td>)}</tr>)}</tbody></table></div><p className="px-5 pb-4 text-xs text-slate-500">All records and statuses are illustrative sample data.</p></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><SectionHeading centered={false} eyebrow="Logistics for businesses & organizations" title="One Planning Conversation for a Complex Movement" description="Discuss stock movement, equipment, office supplies, school orders, event materials and distribution to multiple sites." /></div><div className="rounded-[26px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-7"><p className="text-[10px] font-black uppercase tracking-wider text-[#0879C9]">Shipment lifecycle</p><div className="mt-5"><Flow steps={['Requirement', 'Assessment', 'Logistics Plan', 'Quote', 'Confirmation', 'Pickup / Receiving', 'Transport / Storage', 'Delivery', 'Completion']} /></div><p className="mt-4 text-xs text-slate-500">Operational steps depend on the confirmed service arrangement.</p></div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Logistics requirements checklist" title="Prepare for a Logistics Discussion" description="An interactive planning aid; selections remain in this browser session and are not submitted automatically." /><div className="mx-auto mt-10 max-w-5xl rounded-[26px] border border-slate-200 bg-white p-5 sm:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-black text-[#173A9B]">Planning progress</h3><span className="text-sm font-black text-[#0879C9]">{plannerChecklist.length}/10 · {checklistProgress}%</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Logistics requirements checklist progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={checklistProgress}><div className="h-full rounded-full bg-[#16A34A] transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${checklistProgress}%` }} /></div><div className="mt-5 grid gap-2 sm:grid-cols-2">{checklistItems.map((item) => <label key={item} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#F5F7FB] px-4 text-sm font-semibold text-[#173A9B]"><input type="checkbox" checked={plannerChecklist.includes(item)} onChange={() => togglePlannerChecklist(item)} className="h-4 w-4 accent-[#16A34A]" />{item}</label>)}</div></div></section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Logistics service comparison" title="Compare the Planning Focus" description="A neutral summary of what each service area may involve. No rankings or prices are shown." /><div className="mx-auto mt-9 max-w-7xl overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full min-w-[680px] text-left text-xs"><thead className="bg-[#173A9B] text-white"><tr>{['Service', 'Primary purpose', 'Typical requirement', 'Planning focus', 'Possible supporting information'].map((item) => <th key={item} className="p-4">{item}</th>)}</tr></thead><tbody>{[['Freight Transportation', 'Move cargo', 'Origin and destination', 'Route and mode', 'Cargo description'], ['Warehouse Storage', 'Review storage need', 'Quantity and duration', 'Facility availability', 'Item details'], ['Supply Chain Planning', 'Coordinate stages', 'Supplier and customer needs', 'Movement and dependencies', 'Stage information'], ['Cargo Tracking', 'Discuss status visibility', 'Reference conventions', 'Updates and handoffs', 'Not live on this page'], ['Customs Coordination', 'Review shipment requirements', 'Cargo and route details', 'Applicable procedures', 'Supporting documents']].map((row) => <tr key={row[0]} className="border-t border-slate-100">{row.map((item, index) => <td key={`${row[0]}-${index}`} className={`p-4 ${index === 0 ? 'font-bold text-[#173A9B]' : 'text-slate-600'}`}>{item}</td>)}</tr>)}</tbody></table></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Logistics + ILPHOTEX services" title="Connect Freight, Storage, Distribution and Delivery" description="These are conceptual service connections. Requests are handled according to the specific service and quotation." /><div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[0.75fr_1.25fr]"><div className="rounded-[26px] bg-[#173A9B] p-6 text-white"><p className="text-[10px] font-black uppercase tracking-wider text-blue-100">Planning chain</p><div className="mt-5 space-y-2">{['Logistics', 'Freight', 'Warehouse / Storage', 'Distribution', 'Delivery', 'Customer'].map((item, index) => <div key={item} className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3"><span className="text-sm font-black">{item}</span><span className="text-[9px] font-bold text-blue-100">0{index + 1}</span></div>)}</div></div><div className="grid gap-3 sm:grid-cols-2">{[['Delivery Services', '/transport/delivery-services'], ['Car & Bus Hire', '/transport/vehicle-hire'], ['School Transport', '/transport/school-transport'], ['Tours & Travel', '/transport/tours-travel'], ['Computer Supply', '/education/computer-supply'], ['School Supplies', '/education/books-supplies'], ['Printing', '/education/printing-materials'], ['School Branding', '/education/school-branding']].map(([label, path]) => <Link key={label} to={path} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-black text-[#173A9B] hover:border-[#0879C9]">{label}<HiArrowLongRight className="shrink-0" /></Link>)}</div></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Logistics visuals" title="Cargo, Transport and Supply Chain Context" description="Online photos illustrate logistics categories only; they do not represent an ILPHOTEX fleet, warehouse, client or shipment." /><div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['photo-1586528116311-ad8dd3c8310d', 'Freight cargo concept'], ['photo-1553413077-190dd305871c', 'Warehouse storage concept'], ['photo-1494412519320-aa613dfb7738', 'Cargo shipment planning'], ['photo-1580674285054-bed31e145f59', 'Delivery planning concept'], ['photo-1519003722824-194d4455a60c', 'Transport and distribution'], ['photo-1601584115197-04ecc0da31d7', 'Freight vehicle example'], ['photo-1578575437130-527eed3abbec', 'Supply chain movement'], ['photo-1553413077-190dd305871c', 'Storage workflow inspiration']].map(([id, alt]) => <figure key={alt} className="overflow-hidden rounded-[20px] border border-slate-200 bg-white"><Photo id={id} alt={alt} className="h-48" /><figcaption className="p-3 text-xs font-bold text-[#173A9B]">{alt} · Sample visual</figcaption></figure>)}</div></section>

            <section id="logistics-planner" className="bg-white px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Logistics planning wizard" title="Build Your Logistics Plan" description="Prepare a request with shipment details. It will continue to the existing quote form; this wizard does not confirm a booking or calculate cost." /><div className="mx-auto mt-10 max-w-7xl"><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">{['Cargo', 'Origin', 'Destination', 'Transport', 'Storage', 'Timing', 'Documents', 'Requirements', 'Contact', 'Review'].map((label, index) => <button key={label} type="button" aria-current={plannerStep === index ? 'step' : undefined} onClick={() => setPlannerStep(index)} className={`flex min-h-12 items-center gap-2 rounded-xl border px-3 py-2 text-left ${plannerStep === index ? 'border-[#173A9B] bg-[#173A9B] text-white' : index < plannerStep ? 'border-emerald-200 bg-emerald-50 text-[#173A9B]' : 'border-slate-200 bg-white text-[#173A9B]'}`}><span className="text-[10px] font-black">{String(index + 1).padStart(2, '0')}</span><span className="text-xs font-black">{label}</span></button>)}</div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Logistics request progress" aria-valuemin={0} aria-valuemax={10} aria-valuenow={plannerStep + 1}><div className="h-full rounded-full bg-[#16A34A] transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${((plannerStep + 1) / 10) * 100}%` }} /></div>
                <form onSubmit={submitLogisticsPlan} className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.82fr]"><div className="rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-7"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Step {String(plannerStep + 1).padStart(2, '0')} · {['Cargo', 'Origin', 'Destination', 'Transport', 'Storage', 'Timing', 'Documents', 'Requirements', 'Contact', 'Review'][plannerStep]}</p><h3 className="mt-3 text-2xl font-black text-[#173A9B]">{['What are you moving?', 'Where is the cargo coming from?', 'Where does it need to go?', 'How should the cargo move?', 'Do you need storage?', 'When is it needed?', 'Are there documentation considerations?', 'What special requirements apply?', 'How can we contact you?', 'Review your logistics request'][plannerStep]}</h3>
                    {plannerStep === 0 && <div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Cargo type</span><select value={cargo.type} onChange={(event) => updateCargo('type', event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">{['General Goods', 'Documents', 'Equipment', 'School Supplies', 'Electronics', 'Business Stock', 'Fragile Items', 'Other'].map((item) => <option key={item}>{item}</option>)}</select></label><label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Approximate size</span><select value={cargo.size} onChange={(event) => updateCargo('size', event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">{['Small', 'Medium', 'Large', 'To be discussed'].map((item) => <option key={item}>{item}</option>)}</select></label><label className="block sm:col-span-2"><span className="mb-2 block text-xs font-black text-[#173A9B]">Quantity</span><input type="number" min="1" value={cargo.quantity} onChange={(event) => updateCargo('quantity', event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm" /></label></div>}
                    {plannerStep === 1 && <label className="mt-5 block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Origin</span><input required value={cargo.origin} onChange={(event) => updateCargo('origin', event.target.value)} placeholder="General origin location" className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm" /><p className="mt-2 text-xs text-slate-500">Use a general business or collection location; avoid private personal addresses.</p></label>}
                    {plannerStep === 2 && <label className="mt-5 block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Destination</span><input required value={cargo.destination} onChange={(event) => updateCargo('destination', event.target.value)} placeholder="General destination" className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm" /></label>}
                    {plannerStep === 3 && <label className="mt-5 block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Preferred transport mode</span><select value={cargo.transport} onChange={(event) => updateCargo('transport', event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">{['Road Freight', 'Local Delivery', 'Inter-City Movement', 'Multi-Stop Delivery', 'Other Arrangement', 'To be discussed'].map((item) => <option key={item}>{item}</option>)}</select><p className="mt-2 text-xs text-slate-500">Mode and availability depend on the shipment and route.</p></label>}
                    {plannerStep === 4 && <label className="mt-5 block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Storage requirement</span><select value={cargo.storage} onChange={(event) => updateCargo('storage', event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">{['Not Required', 'Temporary', 'To Be Discussed'].map((item) => <option key={item}>{item}</option>)}</select><p className="mt-2 text-xs text-slate-500">Storage is subject to facility and service partner availability.</p></label>}
                    {plannerStep === 5 && <label className="mt-5 block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Preferred timing</span><input type="date" value={cargo.date} onChange={(event) => updateCargo('date', event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm" /></label>}
                    {plannerStep === 6 && <label className="mt-5 block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Documentation considerations</span><select value={cargo.documents} onChange={(event) => updateCargo('documents', event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">{['To be reviewed', 'Commercial documents', 'Cargo supporting documents', 'Customs-related questions', 'None known yet'].map((item) => <option key={item}>{item}</option>)}</select><p className="mt-2 text-xs text-slate-500">This is not legal advice or a complete regulatory checklist.</p></label>}
                    {plannerStep === 7 && <div className="mt-5 grid gap-4"><label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Handling</span><select value={cargo.handling} onChange={(event) => updateCargo('handling', event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">{['Standard', 'Special Requirement', 'Fragile', 'Keep Upright', 'To be discussed'].map((item) => <option key={item}>{item}</option>)}</select></label><label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Special requirements</span><textarea value={cargo.special} onChange={(event) => updateCargo('special', event.target.value)} rows="3" className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm" /></label><label className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">Additional notes</span><textarea value={cargo.notes} onChange={(event) => updateCargo('notes', event.target.value)} rows="3" className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm" /></label></div>}
                    {plannerStep === 8 && <div className="mt-5 grid gap-4 sm:grid-cols-2">{[['name', 'Contact name', 'text'], ['organization', 'Organization', 'text'], ['phone', 'Phone', 'tel'], ['email', 'Email', 'email']].map(([field, label, type]) => <label key={field} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}{field !== 'organization' && <span aria-hidden="true"> *</span>}</span><input type={type} required={field !== 'organization'} value={cargo[field]} onChange={(event) => updateCargo(field, event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm" /></label>)}</div>}
                    {plannerStep === 9 && <div className="mt-5 grid gap-3 sm:grid-cols-2">{[['Cargo', `${cargo.type} · ${cargo.size} · Qty ${cargo.quantity || 'To discuss'}`], ['Origin', cargo.origin || 'To be discussed'], ['Destination', cargo.destination || 'To be discussed'], ['Transport', cargo.transport], ['Storage', cargo.storage], ['Timing', cargo.date || 'To be discussed'], ['Documentation', cargo.documents], ['Handling', cargo.handling]].map(([label, value]) => <div key={label} className="rounded-xl bg-white p-3"><p className="text-[9px] font-black uppercase text-slate-500">{label}</p><p className="mt-1 text-sm font-bold text-[#173A9B]">{value}</p></div>)}</div>}
                    {plannerError && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">{plannerError}</p>}
                    <div className="mt-7 flex justify-between gap-3 border-t border-slate-200 pt-5"><button type="button" disabled={plannerStep === 0} onClick={() => { setPlannerError(''); setPlannerStep((step) => Math.max(step - 1, 0)); }} className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-bold text-[#173A9B] disabled:opacity-40">Previous</button>{plannerStep < 9 ? <button type="button" onClick={advancePlanner} className="min-h-11 rounded-lg bg-[#173A9B] px-5 text-sm font-bold text-white">Next Step</button> : <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#173A9B] px-5 text-sm font-bold text-white">Request Logistics Quote <HiArrowLongRight /></button>}</div>
                </div><aside className="rounded-[28px] bg-[#173A9B] p-6 text-white shadow-lg sm:p-7"><span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-wider">Planning Concept</span><h3 className="mt-4 text-2xl font-black">Logistics request summary</h3><dl className="mt-5 space-y-3">{[['Cargo', cargo.type], ['Quantity', cargo.quantity || 'To discuss'], ['Origin', cargo.origin || 'To discuss'], ['Destination', cargo.destination || 'To discuss'], ['Transport', cargo.transport], ['Storage', cargo.storage], ['Timing', cargo.date || 'To discuss'], ['Handling', cargo.handling]].map(([label, value]) => <div key={label} className="flex justify-between gap-3 border-b border-white/15 pb-2"><dt className="text-sm text-blue-100">{label}</dt><dd className="max-w-[60%] text-right text-sm font-black">{value}</dd></div>)}</dl><p className="mt-5 text-xs leading-5 text-blue-100">No price, live tracking, storage availability or customs clearance result is generated.</p></aside></form></div></section>

            <section className="px-5 py-16 sm:px-6 sm:py-24"><SectionHeading eyebrow="Frequently asked questions" title="Logistics Services FAQ" /><div className="mx-auto mt-9 max-w-4xl space-y-3">{faqItems.map(([question, answer], index) => <div key={question} className="rounded-2xl border border-slate-200 bg-white"><h3><button type="button" aria-expanded={faqOpen === index} aria-controls={`logistics-faq-${index}`} onClick={() => setFaqOpen(faqOpen === index ? -1 : index)} className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]">{question}<HiChevronDown className={`shrink-0 transition-transform motion-reduce:transition-none ${faqOpen === index ? 'rotate-180' : ''}`} /></button></h3>{faqOpen === index && <div id={`logistics-faq-${index}`} className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</div>}</div>)}</div></section>

            <section className="bg-[linear-gradient(120deg,#173A9B,#0879C9)] px-5 py-16 text-white sm:px-6 sm:py-24"><div className="mx-auto max-w-4xl text-center"><HiSparkles className="mx-auto text-blue-100" size={30} /><p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">ILPHOTEX LTD · Innovate · Connect · Grow</p><h2 className="mt-4 text-3xl font-black sm:text-5xl">Tell Us What Your Supply Chain Needs.</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100">Share what is moving, where it is coming from, where it needs to go and what the shipment requires.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><a href="#logistics-planner" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 font-black text-[#173A9B]">Request Logistics Quote <HiArrowLongRight /></a><a href="https://wa.me/250795975339" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-black text-white">WhatsApp ILPHOTEX <HiPhone /></a></div><div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-blue-100"><a href="tel:+250785635329">+250 785 635 329</a><a href="mailto:ilphotechltd@gmail.com">ilphotechltd@gmail.com</a><span>Kigali, Rwanda — Remera</span></div></div></section>
        </main>
    );
}