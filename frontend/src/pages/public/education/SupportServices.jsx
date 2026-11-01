import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    HiAcademicCap,
    HiArrowLongRight,
    HiBookOpen,
    HiBriefcase,
    HiCheckCircle,
    HiChevronDown,
    HiDocumentText,
    HiHeart,
    HiLightBulb,
    HiPhone,
    HiSparkles,
    HiUserGroup,
    HiUsers,
} from 'react-icons/hi2';

const supportAreas = {
    Learning: {
        headline: 'Help learners stay engaged and supported.',
        description: 'Explore practical learning strategies, study support and resource recommendations that fit your school context.',
        activities: ['Learning needs discussions', 'Study and organization strategies', 'Teacher support approaches'],
        next: 'Discuss the learners, subjects and support context with your school team.',
    },
    Inclusion: {
        headline: 'Build more inclusive learning environments.',
        description: 'Consider classroom approaches and accessible materials that can help learners participate in different ways.',
        activities: ['Inclusive classroom approaches', 'Learning accommodation concepts', 'Accessible material review'],
        next: 'Explore the learning environment and relevant professional requirements together.',
    },
    Guidance: {
        headline: 'Help learners explore their future.',
        description: 'Create space for interest exploration, skills reflection, career awareness and personal goal setting.',
        activities: ['Interest and skills reflection', 'Career area exploration', 'Study pathway conversations'],
        next: 'Identify learners’ age groups and the guidance questions they want to explore.',
    },
    Resources: {
        headline: 'Turn educational needs into useful resources.',
        description: 'Develop and organize learning materials that reflect the school’s subjects, learners and teaching needs.',
        activities: ['Worksheets and activities', 'Teacher guides and templates', 'Digital learning materials'],
        next: 'Share the topic, audience and format of the resource you need.',
    },
    Administration: {
        headline: 'Help schools organize work more effectively.',
        description: 'Review administrative workflows, communication processes, documents and practical school templates.',
        activities: ['Workflow mapping', 'Document and form organization', 'Administrative template planning'],
        next: 'Choose one process that your school would like to understand or organize.',
    },
};

const services = [
    {
        id: 'learning', label: 'Learning Support', title: 'Help Learners Stay Engaged and Supported', icon: HiAcademicCap,
        intro: 'Practical learning support can bring teachers, learners and families together around clear needs and appropriate next steps.',
        items: ['Learning needs identification', 'Study support and learning strategies', 'Academic organization', 'Learner progress discussions', 'Teacher and parent communication support', 'Learning resource recommendations'],
        flow: ['Identify', 'Plan', 'Support', 'Review'],
        note: 'Support is educational in focus and does not replace clinical, medical or psychological services.',
        image: 'photo-1503676260728-1c00da094a0b', alt: 'Learners working together in a classroom',
    },
    {
        id: 'inclusion', label: 'Inclusion', title: 'Build More Inclusive Learning Environments', icon: HiHeart,
        intro: 'Work with school teams to explore participation, accessible learning materials and classroom approaches for different needs.',
        items: ['Inclusive classroom approaches', 'Learning accommodation concepts', 'Teacher awareness and planning', 'Parent-school communication', 'Accessible learning materials', 'Referral considerations where appropriate'],
        flow: ['Understand Needs', 'Plan Support', 'Adapt Learning', 'Review'],
        note: 'Support approaches depend on the learner, school environment and professional requirements. ILPHOTEX does not diagnose or provide medical treatment.',
        image: 'photo-1544717305-2782549b5136', alt: 'Teacher supporting learners during a classroom activity',
    },
    {
        id: 'guidance', label: 'Career Guidance', title: 'Help Learners Explore Their Future', icon: HiLightBulb,
        intro: 'A guided space to reflect on interests, skills, subjects, possible career areas and personal goals.',
        items: ['Interest and skills reflection', 'Career awareness and information', 'Study pathways', 'Goal setting and personal development', 'Decision-support conversations'],
        flow: ['Discover', 'Explore', 'Compare', 'Plan'],
        note: 'Career examples support exploration; they are not individualized professional advice or a promise of employment or admission.',
        image: 'photo-1523240795612-9a054b0db644', alt: 'Students discussing future study options',
    },
    {
        id: 'resources', label: 'Learning Resources', title: 'Turn Educational Needs Into Useful Resources', icon: HiBookOpen,
        intro: 'Create and organize materials that help teachers prepare, students practice and school teams communicate clearly.',
        items: ['Worksheets and revision materials', 'Teacher guides and lesson support sheets', 'Student activities and assessment materials', 'School forms and educational templates', 'Digital learning resources', 'Customized school materials'],
        flow: ['Need', 'Content', 'Design', 'Review', 'Resource'],
        note: 'Document previews and materials shown on this page are sample concepts.',
        image: 'photo-1456513080510-7bf3a84b82f8', alt: 'Books and study materials arranged on a desk',
    },
    {
        id: 'administration', label: 'Administration', title: 'Help Schools Organize Work More Effectively', icon: HiBriefcase,
        intro: 'Explore practical ways to structure administrative processes, documents and communication across a school.',
        items: ['Administrative workflow organization', 'Document and record organization', 'School forms and templates', 'Communication process planning', 'Digital workflow concepts', 'Process improvement discussions'],
        flow: ['Request', 'Review', 'Approve', 'Record', 'Report'],
        note: 'Workflow visuals are illustrative concepts and are not an active deployed school system or automatic integration.',
        image: 'photo-1521737711867-e3b97375f902', alt: 'School team planning administrative work together',
    },
];

const faq = [
    ['What education support services does ILPHOTEX provide?', 'Support areas include learning support programs, inclusive education approaches, career guidance, educational resource development and school administration support.'],
    ['Can support be customized for our school?', 'Yes. Requirements, participants, school context and preferred approach can be discussed to shape a relevant proposal.'],
    ['Do you support students with different learning needs?', 'We can discuss inclusive classroom approaches, learning materials and school support planning. We do not diagnose disabilities or provide medical or clinical treatment.'],
    ['Can ILPHOTEX help develop educational resources?', 'Yes. Resource development can include worksheets, teacher guides, student activities, revision materials, forms and digital learning resources.'],
    ['Can you support school administration?', 'We can discuss administrative workflows, document organization, school templates and process improvement concepts.'],
    ['Can career guidance be included?', 'Career exploration, interest reflection, skills conversations and study pathway awareness can be discussed as part of an appropriate program.'],
    ['How do we request support?', 'Complete the support request form or contact ILPHOTEX directly. The request opens an email draft for your review before sending.'],
];

const resourceLibrary = [
    { title: 'Learning worksheet', category: 'Learning Resources', kind: 'WORKSHEET', color: 'bg-sky-50' },
    { title: 'Teacher support guide', category: 'Teacher Resources', kind: 'TEACHER GUIDE', color: 'bg-indigo-50' },
    { title: 'Student activity card', category: 'Student Resources', kind: 'ACTIVITY', color: 'bg-emerald-50' },
    { title: 'Career reflection sheet', category: 'Guidance Materials', kind: 'GUIDANCE', color: 'bg-amber-50' },
    { title: 'School request form', category: 'Administrative Templates', kind: 'TEMPLATE', color: 'bg-rose-50' },
    { title: 'Support planning page', category: 'School Planning Tools', kind: 'PLANNING TOOL', color: 'bg-cyan-50' },
];

const scenarios = [
    { title: 'Learning Support', goal: 'A school identifies learners who may benefit from additional learning support.', flow: ['Identify', 'Plan', 'Support', 'Review'] },
    { title: 'Inclusion', goal: 'A school wants to explore classroom inclusion practices and accessible materials.', flow: ['Understand', 'Adapt', 'Support', 'Review'] },
    { title: 'Career Guidance', goal: 'Students want a structured way to explore future study and career areas.', flow: ['Discover', 'Explore', 'Compare', 'Plan'] },
    { title: 'Administration', goal: 'A school wants to review and organize an administrative workflow.', flow: ['Map', 'Organize', 'Digitize', 'Review'] },
];

const planningItems = [
    'Identify the support need', 'Identify who needs support', 'Define the priority',
    'Gather relevant information', 'Choose a support approach', 'Prepare resources',
    'Plan implementation', 'Review progress', 'Plan follow-up',
];

const imageUrl = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

function Photo({ id, alt, className = '' }) {
    const [failed, setFailed] = useState(false);
    return (
        <div className={`relative overflow-hidden bg-[linear-gradient(135deg,#dbeafe,#e0f2fe)] ${className}`}>
            {!failed ? (
                <img src={imageUrl(id)} alt={alt} className="h-full w-full object-cover" loading="lazy" onError={() => setFailed(true)} />
            ) : (
                <div aria-label={alt} role="img" className="grid h-full w-full place-items-center text-[#173A9B]"><HiAcademicCap size={42} /></div>
            )}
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

function Flow({ steps, compact = false }) {
    return (
        <div className={`grid gap-2 ${compact ? 'grid-cols-2 sm:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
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

export default function SupportServices() {
    const [activeArea, setActiveArea] = useState('Learning');
    const [activeService, setActiveService] = useState(services[0].id);
    const [assessment, setAssessment] = useState({ audience: 'Students', area: 'Learning', priority: 'Short-term improvement', approach: 'Consultation', timeline: 'Planning / review' });
    const [workflowStage, setWorkflowStage] = useState(0);
    const [careerStage, setCareerStage] = useState(0);
    const [resourceFilter, setResourceFilter] = useState('All resources');
    const [scenarioIndex, setScenarioIndex] = useState(0);
    const [checkedItems, setCheckedItems] = useState([]);
    const [activePlanStep, setActivePlanStep] = useState(0);
    const [openFaq, setOpenFaq] = useState(0);

    useEffect(() => {
        document.title = 'Education Support Services in Rwanda | ILPHOTEX LTD';
        const description = 'Explore education support services in Kigali, Rwanda, including learning support, inclusive education, career guidance, educational resources and school administration support.';
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'description';
            document.head.appendChild(meta);
        }
        meta.content = description;
    }, []);

    const selectedService = services.find((service) => service.id === activeService) ?? services[0];
    const filteredResources = useMemo(
        () => resourceFilter === 'All resources' ? resourceLibrary : resourceLibrary.filter((resource) => resource.category === resourceFilter),
        [resourceFilter]
    );
    const completedPercent = Math.round((checkedItems.length / planningItems.length) * 100);
    const planSteps = ['Audience', 'Need', 'Support type', 'Timeline', 'Review'];
    const currentScenario = scenarios[scenarioIndex];

    const setAssessmentField = (field, value) => setAssessment((current) => ({ ...current, [field]: value }));
    const toggleCheck = (item) => setCheckedItems((current) => current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]);

    const submitSupportRequest = (event) => {
        event.preventDefault();
        const values = Object.fromEntries(new FormData(event.currentTarget).entries());
        const body = Object.entries(values).map(([key, value]) => `${key}: ${value}`).join('\n');
        window.location.href = `mailto:ilphotechltd@gmail.com?subject=${encodeURIComponent('Education Support Proposal Request')}&body=${encodeURIComponent(body)}`;
    };

    return (
        <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
            <section className="relative overflow-hidden bg-[linear-gradient(125deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-5 py-16 text-white sm:px-6 sm:py-24">
                <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,.9)_1px,transparent_1px)] [background-size:24px_24px]" />
                <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
                            <HiHeart size={15} /> Education support · Kigali, Rwanda
                        </div>
                        <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.08] sm:text-5xl lg:text-6xl">Support Every Learner. Strengthen Every School.</h1>
                        <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">Practical education support services designed to help schools address learning needs, support inclusion, guide learners, develop educational resources, and strengthen school operations.</p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="#request-support" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 font-black text-[#173A9B] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">Request Support <HiArrowLongRight size={19} /></a>
                            <a href="#support-areas" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 font-black text-white transition hover:bg-white/15">Explore Support Areas <HiArrowLongRight size={19} /></a>
                        </div>
                        <p className="mt-8 text-xs font-semibold text-blue-100">ILPHOTEX LTD · Innovate · Connect · Grow</p>
                    </div>

                    <div className="relative mx-auto w-full max-w-2xl rounded-[28px] border border-white/20 bg-white/10 p-3 shadow-[0_35px_90px_rgba(10,18,38,.35)] backdrop-blur-sm sm:p-5">
                        <div className="rounded-[22px] bg-white p-4 text-[#172033] shadow-xl sm:p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                                <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0879C9]">Sample Support Dashboard</p><h2 className="mt-1 text-lg font-black text-[#173A9B]">School Support Hub</h2></div>
                                <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-amber-700">Demo Interface</span>
                            </div>
                            <div className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {[
                                    ['Learning Support', 'Active plan', HiAcademicCap], ['Student Guidance', 'Session planning', HiLightBulb],
                                    ['Inclusion', 'Approach review', HiHeart], ['Resources', 'Materials ready', HiBookOpen],
                                    ['Administration', 'Support workflow', HiBriefcase],
                                ].map(([label, status, Icon], index) => (
                                    <div key={label} className={`relative z-10 min-h-[94px] rounded-[16px] border border-slate-200 bg-[#F5F7FB] p-3 transition hover:-translate-y-1 hover:shadow-md ${index === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
                                        <Icon size={20} className="text-[#0879C9]" aria-hidden="true" />
                                        <p className="mt-2 text-xs font-black text-[#173A9B]">{label}</p><p className="mt-1 text-[10px] text-slate-500">{status}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-4 border-t border-slate-200 pt-3 text-[10px] text-slate-500">Illustrative interface only. Not real-time school or learner data.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-20">
                <SectionHeading eyebrow="Start with your school" title="What Kind of Support Does Your School Need?" description="Choose an area to explore possible support activities and a useful next discussion. Suggestions are examples, not guaranteed outcomes." />
                <div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                    <div role="tablist" aria-label="Education support areas" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                        {Object.keys(supportAreas).map((area) => (
                            <button key={area} type="button" role="tab" aria-selected={activeArea === area} aria-controls="support-area-panel" onClick={() => setActiveArea(area)} className={`min-h-12 rounded-xl border px-4 py-3 text-left text-sm font-black transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0879C9] ${activeArea === area ? 'border-[#173A9B] bg-[#173A9B] text-white shadow-md' : 'border-slate-200 bg-[#F5F7FB] text-[#173A9B] hover:border-[#0879C9]'}`}>{area}</button>
                        ))}
                    </div>
                    <div id="support-area-panel" role="tabpanel" className="rounded-[26px] border border-slate-200 bg-[#F5F7FB] p-6 sm:p-8">
                        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{activeArea} support</p>
                        <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{supportAreas[activeArea].headline}</h3>
                        <p className="mt-3 max-w-2xl leading-7 text-slate-600">{supportAreas[activeArea].description}</p>
                        <div className="mt-5 grid gap-2 sm:grid-cols-3">{supportAreas[activeArea].activities.map((activity) => <div key={activity} className="rounded-xl border border-slate-200 bg-white p-3 text-sm font-semibold text-[#173A9B]">{activity}</div>)}</div>
                        <p className="mt-5 border-l-2 border-[#16A34A] pl-3 text-sm leading-6 text-slate-700"><strong>Suggested next step:</strong> {supportAreas[activeArea].next}</p>
                    </div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="People at the center" title="A Connected Approach to Education Support" description="Different support areas can work together depending on a school’s needs, the people involved and the available professional guidance." />
                <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-5 shadow-xl sm:p-8">
                    <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr_1fr] lg:items-center">
                        <div className="grid gap-3 sm:grid-cols-2">
                            {['Teacher', 'Parent / Guardian', 'School Leadership'].map((person) => <div key={person} className="flex min-h-16 items-center gap-3 rounded-2xl bg-[#edf6ff] p-4 text-sm font-black text-[#173A9B]"><HiUsers size={20} className="shrink-0 text-[#0879C9]" />{person}</div>)}
                        </div>
                        <div className="relative grid min-h-48 place-items-center rounded-full border-2 border-dashed border-[#93c5fd] bg-[radial-gradient(circle,#eff6ff_0%,#fff_70%)] p-5 text-center">
                            <div className="absolute inset-4 rounded-full border border-[#dbeafe]" />
                            <div className="relative rounded-2xl bg-[#173A9B] px-6 py-5 text-white shadow-lg"><HiAcademicCap size={28} className="mx-auto" /><div className="mt-2 font-black">Learner</div><div className="mt-1 text-[10px] text-blue-100">At the center of support</div></div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {['Administrative Team', 'Learning Resources', 'School Community'].map((person) => <div key={person} className="flex min-h-16 items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-black text-[#173A9B]"><HiUserGroup size={20} className="shrink-0 text-[#16A34A]" />{person}</div>)}
                        </div>
                    </div>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">{['Learning Support', 'Guidance', 'Inclusion', 'Resources', 'Administration'].map((area) => <span key={area} className="rounded-full border border-slate-200 bg-[#F5F7FB] px-4 py-2 text-xs font-bold text-[#173A9B]">{area}</span>)}</div>
                </div>
            </section>

            <section id="support-areas" className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Explore the service areas" title="Support shaped around real school needs" description="Select a service to explore possible activities, a sample workflow and relevant context. Scope can be discussed for each school." />
                <div className="mx-auto mt-10 max-w-7xl">
                    <div role="tablist" aria-label="Education support services" className="flex gap-2 overflow-x-auto pb-3">
                        {services.map((service) => {
                            const Icon = service.icon;
                            return <button key={service.id} role="tab" aria-selected={activeService === service.id} aria-controls="service-panel" onClick={() => setActiveService(service.id)} className={`flex min-h-12 shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm font-black transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0879C9] ${activeService === service.id ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-[#F5F7FB] text-[#173A9B]'}`} type="button"><Icon size={18} />{service.label}</button>;
                        })}
                    </div>
                    <article id="service-panel" role="tabpanel" className="mt-5 grid overflow-hidden rounded-[30px] border border-slate-200 bg-[#F5F7FB] shadow-lg lg:grid-cols-[1.05fr_0.95fr]">
                        <div className="p-6 sm:p-9">
                            <div className="flex items-center gap-3"><selectedService.icon size={26} className="text-[#0879C9]" /><span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{selectedService.label}</span></div>
                            <h3 className="mt-4 text-2xl font-black leading-tight text-[#173A9B] sm:text-3xl">{selectedService.title}</h3>
                            <p className="mt-4 leading-7 text-slate-600">{selectedService.intro}</p>
                            <ul className="mt-5 grid gap-2 sm:grid-cols-2">{selectedService.items.map((item) => <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-700"><HiCheckCircle className="mt-1 shrink-0 text-[#16A34A]" />{item}</li>)}</ul>
                            <div className="mt-7"><p className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Illustrative support flow</p><Flow steps={selectedService.flow} compact /></div>
                            <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">{selectedService.note}</p>
                        </div>
                        <Photo id={selectedService.image} alt={selectedService.alt} className="min-h-64 lg:min-h-full" />
                    </article>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Understand your school’s support needs" title="Build a clear starting point for discussion" description="Select the people, priority and preferred approach. The summary is a planning aid, not a price or a promise of outcomes." />
                <div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.85fr]">
                    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-lg sm:p-7">
                        <div className="grid gap-5 sm:grid-cols-2">
                            {[
                                ['audience', 'Who needs support?', ['Students', 'Teachers', 'School Leaders', 'Administrative Staff', 'Mixed School Community']],
                                ['area', 'Main area', ['Learning', 'Inclusion', 'Guidance', 'Resources', 'Administration', 'Multiple Areas']],
                                ['priority', 'Priority', ['Immediate support', 'Short-term improvement', 'Ongoing support', 'Planning / review']],
                                ['approach', 'Preferred approach', ['Consultation', 'Workshop', 'Resource development', 'School support program', 'Custom support']],
                                ['timeline', 'Preferred timeline', ['Immediate discussion', 'Short-term', 'Ongoing', 'Planning / review']],
                            ].map(([field, label, options]) => <label key={field} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}</span><select value={assessment[field]} onChange={(event) => setAssessmentField(field, event.target.value)} className="min-h-12 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] px-3 text-sm text-[#172033] outline-none focus:border-[#0879C9]">{options.map((option) => <option key={option}>{option}</option>)}</select></label>)}
                        </div>
                        <div className="mt-7 border-t border-slate-200 pt-5">
                            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Support plan steps">{planSteps.map((step, index) => <button key={step} type="button" role="tab" aria-selected={activePlanStep === index} onClick={() => setActivePlanStep(index)} className={`min-h-10 rounded-full px-3 text-xs font-black ${activePlanStep === index ? 'bg-[#173A9B] text-white' : 'bg-[#F5F7FB] text-slate-600'}`}>{index + 1}. {step}</button>)}</div>
                            <div className="mt-4 rounded-xl bg-[#edf6ff] p-4 text-sm leading-6 text-slate-700"><strong className="text-[#173A9B]">Step {activePlanStep + 1} · {planSteps[activePlanStep]}:</strong> {activePlanStep === 4 ? 'Review the selected audience, support need, approach and timeline with your school team.' : `Set the ${planSteps[activePlanStep].toLowerCase()} for your school’s support discussion using the selections above.`}</div>
                        </div>
                    </div>
                    <div className="rounded-[28px] bg-[#173A9B] p-6 text-white shadow-xl sm:p-8">
                        <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-blue-100">Your Support Focus · Planning Summary</span>
                        <h3 className="mt-5 text-2xl font-black">A starting point for a tailored discussion</h3>
                        <dl className="mt-6 space-y-4">{[['Audience', assessment.audience], ['Main area', assessment.area], ['Priority', assessment.priority], ['Preferred approach', assessment.approach], ['Timeline', assessment.timeline]].map(([key, value]) => <div key={key} className="flex justify-between gap-4 border-b border-white/15 pb-3"><dt className="text-sm text-blue-100">{key}</dt><dd className="text-right text-sm font-black">{value}</dd></div>)}</dl>
                        <p className="mt-5 text-xs leading-5 text-blue-100">Suggested discussion points: current context, people involved, available resources and how a suitable next step could be reviewed.</p>
                        <a href="#request-support" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 font-black text-[#173A9B]">Discuss This With ILPHOTEX <HiArrowLongRight /></a>
                    </div>
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="A practical process" title="How We Can Approach a Support Requirement" description="Each stage can be discussed and adapted to the school’s requirements and agreed scope." />
                <div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[0.75fr_1.25fr]">
                    <div className="space-y-2" role="tablist" aria-label="Support process stages">{['Understand', 'Identify', 'Plan', 'Prepare', 'Implement', 'Review'].map((stage, index) => <button key={stage} type="button" role="tab" aria-selected={workflowStage === index} onClick={() => setWorkflowStage(index)} className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-4 text-left font-black transition ${workflowStage === index ? 'bg-[#173A9B] text-white' : 'bg-[#F5F7FB] text-[#173A9B]'}`}><span className="text-xs opacity-70">0{index + 1}</span>{stage}</button>)}</div>
                    <div className="flex min-h-72 flex-col justify-between rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-6 sm:p-8">
                        <div><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Stage 0{workflowStage + 1}</p><h3 className="mt-3 text-3xl font-black text-[#173A9B]">{['Understand', 'Identify', 'Plan', 'Prepare', 'Implement', 'Review'][workflowStage]}</h3><p className="mt-4 max-w-xl leading-7 text-slate-600">{['Review the school’s requirements, context and the people involved.', 'Clarify the main support area and what the school would like to address.', 'Discuss an appropriate approach, scope and practical next steps.', 'Prepare agreed resources, sessions or workflow materials.', 'Deliver the support activities agreed with the school.', 'Discuss progress, learning and possible follow-up steps.'][workflowStage]}</p></div>
                        <div className="mt-7 flex justify-between"><button type="button" disabled={workflowStage === 0} onClick={() => setWorkflowStage((stage) => stage - 1)} className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-bold text-[#173A9B] disabled:opacity-40">Previous</button><button type="button" disabled={workflowStage === 5} onClick={() => setWorkflowStage((stage) => stage + 1)} className="min-h-11 rounded-lg bg-[#173A9B] px-4 text-sm font-bold text-white disabled:opacity-40">Next stage</button></div>
                    </div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                    <div><SectionHeading centered={false} eyebrow="Sample interface · Demo content" title="A learning support view, designed around the learner" description="A fictional dashboard concept can help schools picture how support activities and reviews might be organized." /><p className="mt-4 text-xs font-bold text-amber-800">No real learner records or live school data are shown.</p></div>
                    <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-xl">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#173A9B] px-5 py-4 text-white"><div className="font-black">Sample Learning Support Dashboard</div><span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase">Sample Data</span></div>
                        <div className="grid sm:grid-cols-[150px_1fr]">
                            <nav aria-label="Sample dashboard navigation" className="grid grid-cols-2 gap-1 bg-[#F5F7FB] p-3 text-xs font-bold text-[#173A9B] sm:block sm:space-y-1">{['Dashboard', 'Learners', 'Support Plans', 'Resources', 'Activities', 'Reviews', 'Reports'].map((item) => <div key={item} className="rounded-lg px-3 py-2 hover:bg-white">{item}</div>)}</nav>
                            <div className="p-4 sm:p-5"><div className="grid gap-3 sm:grid-cols-2">{[['Support Focus', 'Reading skills'], ['Current Activity', 'Learning practice'], ['Next Review', 'To be scheduled'], ['Resources', 'Sample materials']].map(([title, value]) => <div key={title} className="rounded-xl border border-slate-200 bg-[#F5F7FB] p-4"><div className="text-[10px] font-black uppercase tracking-wider text-[#0879C9]">{title}</div><div className="mt-2 font-black text-[#173A9B]">{value}</div></div>)}</div><div className="mt-4 rounded-xl bg-sky-50 p-4"><div className="text-xs font-black text-[#173A9B]">Illustrative support flow</div><div className="mt-3"><Flow steps={['Discuss', 'Plan', 'Activity', 'Review']} compact /></div></div></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_1fr]">
                    <Photo id="photo-1544776193-352d25ca82cd" alt="Teacher guiding a small group of learners" className="h-72 rounded-[28px] shadow-lg sm:h-96" />
                    <div><SectionHeading centered={false} eyebrow="Inclusive education" title="Design Learning Around Different Needs" description="One classroom can support different ways of learning. Schools can explore a mix of approaches, materials and participation options without labeling or stereotyping learners." />
                        <div className="mt-6 grid grid-cols-2 gap-3">{['Visual learning', 'Practical learning', 'Group learning', 'Individual practice', 'Digital resources', 'Accessible materials'].map((item) => <div key={item} className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-[#F5F7FB] px-3 text-sm font-bold text-[#173A9B]"><HiCheckCircle className="shrink-0 text-[#16A34A]" />{item}</div>)}</div>
                        <p className="mt-4 text-xs leading-5 text-slate-500">Approaches depend on each learner’s situation, school environment and any relevant professional advice.</p>
                    </div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Sample Career Exploration Concept" title="A thoughtful path from interests to personal goals" description="Examples help learners explore possibilities. This concept is not personalized career or admissions advice." />
                <div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                    <div className="rounded-[26px] bg-[#173A9B] p-5 text-white sm:p-7"><div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Explore a stage</div><div className="mt-5 space-y-2" role="tablist" aria-label="Career exploration stages">{['Interests', 'Skills', 'Subjects', 'Career Areas', 'Study Pathways', 'Personal Goals'].map((stage, index) => <button key={stage} type="button" role="tab" aria-selected={careerStage === index} onClick={() => setCareerStage(index)} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-bold ${careerStage === index ? 'bg-white text-[#173A9B]' : 'bg-white/10 text-white hover:bg-white/15'}`}><span className="text-xs opacity-70">0{index + 1}</span>{stage}</button>)}</div></div>
                    <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-lg sm:p-7"><div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Stage {careerStage + 1} of 6</div><h3 className="mt-2 text-2xl font-black text-[#173A9B]">{['Interests', 'Skills', 'Subjects', 'Career Areas', 'Study Pathways', 'Personal Goals'][careerStage]}</h3><p className="mt-3 leading-7 text-slate-600">Use reflection and discussion to help learners explore this part of their learning and future planning journey.</p><div className="mt-6 flex flex-wrap gap-2">{['Technology', 'Education', 'Business', 'Engineering', 'Health', 'Creative fields', 'Agriculture', 'Tourism', 'Public service'].map((area) => <span key={area} className="rounded-full border border-slate-200 bg-[#F5F7FB] px-3 py-2 text-xs font-bold text-[#173A9B]">{area}</span>)}</div><div className="mt-6"><Flow steps={['Discover', 'Explore', 'Compare', 'Plan']} compact /></div><p className="mt-4 text-xs text-slate-500">Career areas shown are examples for exploration only.</p></div>
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Resource development studio" title="From Educational Need to Learning Resource" description="A sample production flow for developing useful, school-relevant learning materials." />
                <div className="mx-auto mt-10 max-w-7xl rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 sm:p-8">
                    <Flow steps={['Need', 'Content', 'Design', 'Review', 'Resource', 'Classroom Use']} />
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[['WORKSHEET', 'Fractions practice', '02 pages'], ['TEACHER GUIDE', 'Lesson support sheet', 'Planning notes'], ['ACTIVITY CARD', 'Team discussion', 'Class activity'], ['REVISION', 'Topic review', 'Practice set'], ['RESOURCE', 'Teacher reference', 'Quick guide'], ['DIGITAL', 'Learning material', 'Screen-ready']].map(([type, title, detail]) => <div key={title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex items-center justify-between gap-2"><HiDocumentText className="text-[#0879C9]" size={22} /><span className="rounded-full bg-sky-50 px-2 py-1 text-[9px] font-black tracking-wider text-[#0879C9]">SAMPLE RESOURCE</span></div><p className="mt-4 text-[9px] font-black tracking-[0.15em] text-slate-500">{type}</p><h3 className="mt-1 font-black text-[#173A9B]">{title}</h3><p className="mt-1 text-xs text-slate-500">{detail}</p></div>)}</div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-[0.65fr_1.35fr]">
                    <div><SectionHeading centered={false} eyebrow="Sample Interface" title="A school support workspace" description="A conceptual admin view can help teams picture how requests and school tasks might be organized." /><p className="mt-3 text-xs font-bold text-amber-800">Illustrative only. Not an active deployed ILPHOTEX system.</p></div>
                    <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-xl"><div className="flex flex-wrap items-center justify-between gap-3 bg-[#173A9B] px-5 py-4 text-white"><div className="font-black">Sample School Support Workspace</div><span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase">Sample Interface</span></div><div className="grid grid-cols-2 gap-2 border-b border-slate-200 bg-[#F5F7FB] p-3 sm:grid-cols-3">{['Tasks', 'Documents', 'Requests', 'Approvals', 'Communication', 'Reports'].map((item) => <span key={item} className="rounded-lg bg-white px-3 py-2 text-center text-xs font-bold text-[#173A9B]">{item}</span>)}</div><div className="p-5"><div className="text-xs font-black text-[#173A9B]">Illustrative request status</div><div className="mt-4 grid gap-2 sm:grid-cols-4">{['New Request', 'Assigned', 'Under Review', 'Completed'].map((item, index) => <div key={item} className="rounded-xl border border-slate-200 p-3"><span className={`mb-3 block h-2 w-2 rounded-full ${['bg-sky-500', 'bg-amber-500', 'bg-indigo-500', 'bg-emerald-500'][index]}`} /><div className="text-xs font-black text-[#173A9B]">{item}</div><div className="mt-1 text-[10px] text-slate-500">Sample workflow</div></div>)}</div></div></div>
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[28px] bg-[#173A9B] p-6 text-white sm:p-8"><div className="flex items-center justify-between gap-3"><h2 className="text-2xl font-black">School Leadership Overview</h2><span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase">Demo Data</span></div><p className="mt-3 text-sm leading-6 text-blue-100">A sample leadership view can group topics for discussion and planning.</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{['Support areas', 'Pending requests', 'Training needs', 'Resource needs', 'Follow-up items', 'Administrative priorities'].map((item) => <div key={item} className="rounded-xl bg-white/10 p-4"><div className="text-sm font-black">{item}</div><div className="mt-2 text-xs text-blue-100">For school review</div></div>)}</div><Link to="/education/school-management-system" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-white underline">Explore School Management System <HiArrowLongRight /></Link></div>
                    <div className="flex flex-col justify-center"><SectionHeading centered={false} eyebrow="Support for school leaders" title="A clearer view of support priorities" description="Education support discussions can connect with the school’s broader planning and management context." /><p className="mt-4 text-sm leading-6 text-slate-600">The dashboard shown is a concept. Education Support Services are not automatically integrated with the ILPHOTEX School Management System.</p></div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Parent and school communication" title="Support Works Better When Schools and Families Communicate" description="A conceptual communication flow can help clarify who may need to be part of a support discussion." />
                <div className="mx-auto mt-10 max-w-6xl rounded-[28px] border border-slate-200 bg-white p-5 shadow-lg sm:p-8"><div className="grid gap-3 sm:grid-cols-4">{['School', 'Teacher', 'Parent / Guardian', 'Learner'].map((person, index) => <div key={person} className="flex min-h-20 items-center justify-center gap-2 rounded-2xl bg-[#edf6ff] p-4 text-center font-black text-[#173A9B]"><span className="grid h-9 w-9 place-items-center rounded-full bg-white"><HiUsers className="text-[#0879C9]" /></span>{person}{index < 3 && <span className="hidden text-[#0879C9] sm:block">↔</span>}</div>)}</div><div className="mt-5 flex flex-wrap justify-center gap-2">{['Learning support', 'Attendance concerns', 'Resource needs', 'Guidance', 'Follow-up'].map((topic) => <span key={topic} className="rounded-full border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600">{topic}</span>)}</div><p className="mt-5 text-center text-xs text-slate-500">Communication channels such as WhatsApp, SMS or email are possible options to discuss, not claimed integrations.</p></div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Education support resource library" title="Sample tools for different school needs" description="Filter illustrative resources by audience and use. These previews are examples, not downloadable official documents." />
                <div className="mx-auto mt-8 max-w-7xl"><label className="mx-auto flex max-w-sm items-center gap-3 rounded-xl border border-slate-200 bg-[#F5F7FB] px-4"><span className="shrink-0 text-xs font-black text-[#173A9B]">Filter</span><select value={resourceFilter} onChange={(event) => setResourceFilter(event.target.value)} className="min-h-12 w-full bg-transparent text-sm outline-none">{['All resources', ...new Set(resourceLibrary.map((resource) => resource.category))].map((category) => <option key={category}>{category}</option>)}</select></label>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filteredResources.map((resource) => <article key={resource.title} className={`min-h-48 rounded-2xl border border-slate-200 ${resource.color} p-5`}><div className="flex justify-between"><HiDocumentText size={24} className="text-[#173A9B]" /><span className="text-[9px] font-black tracking-wider text-[#0879C9]">SAMPLE RESOURCE</span></div><div className="mt-6 border-t border-slate-300/60 pt-3"><p className="text-[9px] font-black tracking-widest text-slate-500">{resource.kind}</p><h3 className="mt-1 text-lg font-black text-[#173A9B]">{resource.title}</h3><p className="mt-1 text-xs text-slate-600">{resource.category}</p></div></article>)}</div>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Plan the next steps" title="School Support Planning Checklist" description="Use this interactive checklist as a local planning aid. Your selections are not saved or sent." />
                <div className="mx-auto mt-10 max-w-5xl rounded-[28px] border border-slate-200 bg-white p-5 shadow-lg sm:p-8"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-black text-[#173A9B]">Planning progress</h3><span className="text-sm font-black text-[#0879C9]">{checkedItems.length} of {planningItems.length} · {completedPercent}%</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label="Planning checklist completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={completedPercent}><div className="h-full rounded-full bg-[#16A34A] transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${completedPercent}%` }} /></div><div className="mt-5 grid gap-2 sm:grid-cols-2">{planningItems.map((item) => <label key={item} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#F5F7FB] px-4 py-3 text-sm font-semibold text-[#173A9B]"><input type="checkbox" checked={checkedItems.includes(item)} onChange={() => toggleCheck(item)} className="h-4 w-4 accent-[#16A34A]" />{item}</label>)}</div></div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="A structured approach" title="From unclear needs to planned next steps" description="This is a conceptual process comparison, not a claim of guaranteed or measured results." />
                <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-2"><div className="rounded-[24px] border border-slate-200 bg-[#F5F7FB] p-6"><p className="text-xs font-black uppercase tracking-widest text-slate-500">Before a structured discussion</p><ul className="mt-5 space-y-3">{['Needs may be unclear', 'Resources may be scattered', 'Follow-up may be inconsistent', 'Administrative tasks may feel disconnected'].map((item) => <li key={item} className="flex gap-3 text-sm text-slate-600"><span className="text-rose-600">•</span>{item}</li>)}</ul></div><div className="rounded-[24px] border border-emerald-200 bg-emerald-50 p-6"><p className="text-xs font-black uppercase tracking-widest text-emerald-800">With a planned support approach</p><ul className="mt-5 space-y-3">{['Needs can be identified', 'Priorities can be discussed', 'Resources can be organized', 'Actions and follow-up can be planned'].map((item) => <li key={item} className="flex gap-3 text-sm text-slate-700"><HiCheckCircle className="shrink-0 text-[#16A34A]" />{item}</li>)}</ul></div></div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Illustrative Scenarios" title="Different schools, different support questions" description="These fictional scenarios show how the support process might be discussed. They are examples only." />
                <div className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-[0.75fr_1.25fr]"><div className="grid grid-cols-2 gap-2">{scenarios.map((scenario, index) => <button key={scenario.title} type="button" onClick={() => setScenarioIndex(index)} className={`min-h-16 rounded-xl px-3 text-sm font-black ${scenarioIndex === index ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-white text-[#173A9B]'}`}>{scenario.title}</button>)}</div><div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-lg"><p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Illustrative scenario · 0{scenarioIndex + 1}</p><h3 className="mt-3 text-2xl font-black text-[#173A9B]">{currentScenario.title}</h3><p className="mt-3 leading-7 text-slate-600">{currentScenario.goal}</p><div className="mt-6"><Flow steps={currentScenario.flow} compact /></div></div></div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Part of a wider school ecosystem" title="Support That Connects With Your School Ecosystem" description="Related services can be explored as separate areas of support. These links represent conceptual connections, not automatic integrations." />
                <div className="mx-auto mt-10 grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">{[
                    ['Education Support', '/education/support-services'], ['Teacher & Student Training', '/education/training'], ['School Management System', '/education/school-management-system'], ['School Website', '/education/school-website'], ['School Branding', '/education/school-branding'], ['Educational Resources', '/education/books-supplies'], ['Printing & Customized Materials', '/education/printing-materials'],
                ].map(([name, path]) => <Link key={name} to={path} className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F5F7FB] p-4 text-sm font-black text-[#173A9B] transition hover:border-[#0879C9] hover:bg-white">{name}<HiArrowLongRight className="shrink-0" /></Link>)}</div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Who this service is for" title="Support for different school communities" />
                <div className="mx-auto mt-10 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-5">{[
                    ['Nursery & ECD', 'Learning foundations and classroom support.'], ['Primary Schools', 'Learning development, digital skills and learner support.'], ['Secondary Schools', 'Guidance, leadership, learning and career exploration.'], ['Private Schools', 'School-specific support and resource development.'], ['Educational Organizations', 'Support programs and educational resource development.'],
                ].map(([title, text], index) => <div key={title} className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-sm"><Photo id={['photo-1503454537195-1dcabb73ffb9', 'photo-1503676260728-1c00da094a0b', 'photo-1523240795612-9a054b0db644', 'photo-1544717305-2782549b5136', 'photo-1521737711867-e3b97375f902'][index]} alt={`${title} learners and educators`} className="h-36" /><div className="p-4"><h3 className="font-black text-[#173A9B]">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{text}</p></div></div>)}</div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                    <div><SectionHeading centered={false} eyebrow="Why ILPHOTEX" title="Practical Support for Modern Schools" description="A school-focused perspective that brings people, learning, resources and operations into the same conversation." /><div className="mt-6 grid gap-2">{['School-focused approach', 'Education and technology perspective', 'Practical resource concepts', 'Flexible support discussions', 'Teacher and learner development', 'School administration awareness', 'Connected education services'].map((item) => <div key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700"><HiCheckCircle className="text-[#16A34A]" />{item}</div>)}</div></div>
                    <Photo id="photo-1529390079861-591de354faf5" alt="School community working together in a learning environment" className="h-72 rounded-[28px] shadow-lg sm:h-96" />
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="School support in context" title="Learning, people and school operations" description="A few views of learning environments and education work. External photos load from Unsplash and fall back to a local visual if unavailable." />
                <div className="mx-auto mt-10 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
                    ['photo-1509062522246-3755977927d7', 'Classroom learning'], ['photo-1529390079861-591de354faf5', 'Teacher and learner support'], ['photo-1523240795612-9a054b0db644', 'Students collaborating'], ['photo-1544717305-2782549b5136', 'Inclusive education'], ['photo-1516321318423-f06f85e504b3', 'Digital learning'], ['photo-1521737711867-e3b97375f902', 'School planning'], ['photo-1456513080510-7bf3a84b82f8', 'Educational resources'], ['photo-1524177375743-3f0f52f8c3f4', 'Teacher development'],
                ].map(([image, alt]) => <figure key={alt} className="overflow-hidden rounded-[20px] border border-slate-200 bg-white"><Photo id={image} alt={alt} className="h-48" /><figcaption className="p-3 text-xs font-bold text-[#173A9B]">{alt}</figcaption></figure>)}</div>
            </section>

            <section id="request-support" className="bg-white px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Tell us what your school needs" title="Request an Education Support Proposal" description="Share a few details so we can understand the support area and discuss a suitable next step. Submitting opens a prepared email for you to review and send." />
                <form onSubmit={submitSupportRequest} className="mx-auto mt-10 max-w-5xl rounded-[28px] border border-slate-200 bg-[#F5F7FB] p-5 shadow-xl sm:p-8">
                    <div className="grid gap-4 sm:grid-cols-2">{[
                        ['name', 'Name', 'text', true], ['school', 'School / Organization', 'text', true], ['role', 'Role', 'text', false], ['phone', 'Phone', 'tel', false], ['email', 'Email', 'email', true], ['people', 'Number of people involved', 'text', false], ['timeline', 'Preferred timeline', 'text', false],
                    ].map(([name, label, type, required]) => <label key={name} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}{required && <span aria-hidden="true"> *</span>}</span><input name={label} type={type} required={required} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#0879C9]" /></label>)}
                        {[
                            ['Support audience', ['Students', 'Teachers', 'School Leaders', 'Administrative Staff', 'Mixed School Community']],
                            ['Main support area', ['Learning', 'Inclusion', 'Guidance', 'Resources', 'Administration', 'Multiple Areas']],
                            ['Preferred support format', ['Consultation', 'Workshop', 'Resource development', 'School support program', 'Custom support']],
                        ].map(([label, options]) => <label key={label} className="block"><span className="mb-2 block text-xs font-black text-[#173A9B]">{label}</span><select name={label} className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#0879C9]">{options.map((option) => <option key={option}>{option}</option>)}</select></label>)}
                        <label className="block sm:col-span-2"><span className="mb-2 block text-xs font-black text-[#173A9B]">Additional requirements</span><textarea name="Additional requirements" rows="4" className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-[#0879C9]" /></label>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3"><button type="submit" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#173A9B] px-5 py-3 font-black text-white transition hover:bg-[#12004A]">Request a Support Proposal <HiArrowLongRight /></button><a href="tel:+250785635329" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-black text-[#173A9B]">Talk to ILPHOTEX <HiPhone /></a></div>
                    <p className="mt-4 text-xs leading-5 text-slate-500">Your email application will open with the request details. No form data is saved by this page.</p>
                </form>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-24">
                <SectionHeading eyebrow="Frequently asked questions" title="Education Support Services FAQ" />
                <div className="mx-auto mt-9 max-w-4xl space-y-3">{faq.map(([question, answer], index) => <div key={question} className="rounded-2xl border border-slate-200 bg-white"><h3><button type="button" aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-[#173A9B]">{question}<HiChevronDown className={`shrink-0 transition-transform motion-reduce:transition-none ${openFaq === index ? 'rotate-180' : ''}`} /></button></h3>{openFaq === index && <div id={`faq-answer-${index}`} className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">{answer}</div>}</div>)}</div>
            </section>

            <section className="bg-[linear-gradient(120deg,#4917EC,#173A9B)] px-5 py-16 text-white sm:px-6 sm:py-24">
                <div className="mx-auto max-w-4xl text-center"><HiSparkles className="mx-auto text-blue-100" size={30} /><p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-blue-100">ILPHOTEX LTD · Innovate · Connect · Grow</p><h2 className="mt-4 text-3xl font-black sm:text-5xl">Every School Has Different Support Needs.</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100">Tell ILPHOTEX what your school is trying to improve, and let us discuss a practical support approach around your requirements.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><a href="#request-support" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 font-black text-[#173A9B]">Request Support <HiArrowLongRight /></a><Link to="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-black text-white">Contact ILPHOTEX</Link></div><div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-blue-100"><a href="tel:+250785635329">Call +250 785 635 329</a><a href="https://wa.me/250795975339" target="_blank" rel="noreferrer">WhatsApp +250 795 975 339</a><a href="mailto:ilphotechltd@gmail.com">ilphotechltd@gmail.com</a><span>Kigali, Rwanda — Remera</span></div></div>
            </section>
        </div>
    );
}