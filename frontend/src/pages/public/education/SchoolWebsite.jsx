import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLongRight,
  HiBookOpen,
  HiCalendarDays,
  HiChatBubbleLeftRight,
  HiCheckCircle,
  HiChevronDown,
  HiComputerDesktop,
  HiDocumentText,
  HiGlobeAlt,
  HiMapPin,
  HiMegaphone,
  HiNewspaper,
  HiPhone,
  HiShieldCheck,
  HiSparkles,
  HiUserGroup,
} from 'react-icons/hi2';

const previewTabs = ['Home', 'About', 'Academics', 'Admissions', 'News', 'Contact'];

const ecosystem = [
  ['School Profile', 'Overview of the school, vision, values and leadership.'],
  ['Admissions', 'Requirements, application steps and school intake information.'],
  ['Academics', 'Subjects, curriculum and school learning information.'],
  ['News', 'Announcements, updates and important school notices.'],
  ['Events', 'School events, open days and key calendar activities.'],
  ['Gallery', 'Classrooms, activities, sports and school life visuals.'],
  ['Downloads', 'Forms, prospectus, policies and useful documents.'],
  ['Parent Information', 'Key updates and communication for families.'],
  ['Contact', 'Phone, email, address and inquiry form.'],
  ['Staff', 'School leadership and staff information.'],
  ['Student Info', 'Important student life and support information.'],
  ['Portal Access', 'Possible access to relevant information areas.'],
];

const featureData = {
  'School Profile': {
    description: 'Schools can present their mission, vision, values, leadership and key information in a welcoming professional layout.',
    items: ['About the school', 'Mission & vision', 'Leadership', 'Values & facilities'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80',
  },
  Admissions: {
    description: 'Admission information can be presented in a clear and parent-friendly way, with application steps and contact information.',
    items: ['Application information', 'Requirements', 'Important dates', 'Contact admissions'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
  },
  Academics: {
    description: 'Academic sections can organize curriculum, class levels, subjects and relevant learning information for families and students.',
    items: ['Class levels', 'Subjects', 'Curriculum', 'Academic calendar'],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
  },
  News: {
    description: 'News and announcements help the school communicate important events, updates and school life in a structured way.',
    items: ['Announcements', 'Notices', 'Updates', 'Published stories'],
    image: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1000&q=80',
  },
  Events: {
    description: 'Events, school meetings, activities and key dates can be organized into a clear timetable or event grid.',
    items: ['Open days', 'Sports', 'Graduation', 'School trips'],
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80',
  },
  Gallery: {
    description: 'School gallery sections help visitors connect with the school through photos of facilities, students and activities.',
    items: ['School life', 'Facilities', 'Activities', 'Campus moments'],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
  },
  Downloads: {
    description: 'Readable downloads for forms, documents, school information and important notices can be organized in one place.',
    items: ['Forms', 'Policies', 'Calendar', 'Prospectus'],
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
  },
  Contact: {
    description: 'A clear contact page helps visitors understand how to reach the school and request information.',
    items: ['Phone', 'Email', 'Address', 'Map/contact form'],
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80',
  },
};

const digitalEcosystem = [
  ['School Website', 'A digital home for the school and its public information.'],
  ['School Management System', 'Possible connection for internal records and school administration.'],
  ['Parent Communication', 'Information updates for families and guardians.'],
  ['Online Admissions', 'Application information flow and inquiry process.'],
  ['School Finance', 'Relevant information and finance communication could be connected.'],
  ['School Ordering', 'School-related ordering and procurement communication could be linked.'],
  ['Digital Learning', 'Learning resources and school digital content could be connected.'],
  ['Social Media', 'School channels can support brand awareness and updates.'],
  ['Email', 'Communication and contact points for parents and staff.'],
  ['WhatsApp Communication', 'Useful for fast school communication where supported.'],
];

const faqItems = [
  ['What is included in a school website?', 'A school website typically includes a homepage, about information, admissions, news, events, contact details, downloads and other relevant public pages based on the school’s needs.'],
  ['Can the website be customized to our school branding?', 'Yes, the website can be designed around the school’s colors, logo, tone and communications style.'],
  ['Can our school manage news and announcements?', 'A website can include content management features for publishing and updating announcements, news and events based on the chosen setup.'],
  ['Can parents access information through the website?', 'Yes, the website can present key information for parents, including school updates, contact information and general institutional details.'],
  ['Can you add an online admissions form?', 'Online admissions and inquiry flows can be considered depending on the selected functionality and the school’s actual requirements.'],
  ['Can a school website include a parent portal?', 'This depends on the actual portal functionality and technical setup selected for the project.'],
  ['Can the website connect with a school management system?', 'This is possible only where technically supported and where the school has the relevant systems or integration requirements.'],
  ['Can you provide hosting and maintenance?', 'Hosting and maintenance can be discussed as part of the overall website solution, depending on the agreed setup.'],
  ['Will the website work on phones?', 'Responsive design can be implemented so the website works across mobile, tablet and desktop screens.'],
  ['Can an existing school website be redesigned?', 'Yes, an existing site can be reviewed and redesigned to improve usability, branding and visitor experience.'],
  ['How do we request a quotation?', 'Use the quote flow or contact the team with your school’s website goals and requirements.'],
];

const pageBlueprint = [
  'Home',
  'About',
  'Academics',
  'Admissions',
  'News',
  'Events',
  'Gallery',
  'Contact',
  'Downloads',
  'Staff',
  'Parent Information',
  'Student Information',
];

const audienceCards = [
  ['Nursery / ECD Schools', 'Warm, welcoming digital presentation for early learning institutions.'],
  ['Primary Schools', 'Clear information for parents, students and school communication.'],
  ['Secondary Schools', 'Academic and admissions-focused information presentation.'],
  ['Combined Schools', 'Flexible content layouts for multiple school stages.'],
  ['Private Schools', 'Professional, polished presentation aligned to institutional identity.'],
  ['Educational Organizations', 'Information-sharing and communication for structured learning groups.'],
  ['Training Institutions', 'Institutional communication and programme information.'],
];

const starterPackages = [
  ['School Starter', 'School profile, core pages, contact details and responsive design.'],
  ['School Professional', 'Core pages, news, admissions, events, gallery and CMS features.'],
  ['School Digital Ecosystem', 'Website, CMS, optional portals, digital integrations and hosted setup support.'],
];

const websiteChecks = [
  'School logo',
  'School name',
  'Motto',
  'About information',
  'Leadership information',
  'Academic information',
  'Admissions information',
  'Contact information',
  'School photos',
  'News',
  'Events',
  'Documents',
  'Social media',
  'Domain',
  'Hosting',
];

const processSteps = [
  ['Discover', 'Understand the school’s goals, audience and communication needs.'],
  ['Plan', 'Define pages, content and the website structure.'],
  ['Design', 'Create a visual experience aligned with school branding.'],
  ['Develop', 'Build the site in a responsive and usable format.'],
  ['Review', 'Check layout, content, usability and structure.'],
  ['Launch', 'Deploy according to the agreed setup.'],
  ['Support', 'Ongoing maintenance can be discussed based on the scope.'],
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
    document.title = 'School Website Design & Development | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'Modern, responsive school websites designed for education institutions, with school information, admissions, communication, CMS capabilities and optional digital integrations.'
      );
    }
  }, []);
}

export default function SchoolWebsite() {
  const [selectedTab, setSelectedTab] = useState('Home');
  const [selectedFeature, setSelectedFeature] = useState('School Profile');
  const [selectedDevice, setSelectedDevice] = useState('Desktop');
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [checkedItems, setCheckedItems] = useState([]);

  usePageMeta();

  const featureInfo = featureData[selectedFeature];

  const heroPreview = useMemo(() => {
    if (selectedDevice === 'Tablet') return 'max-w-[760px]';
    if (selectedDevice === 'Mobile') return 'max-w-[420px]';
    return 'max-w-[980px]';
  }, [selectedDevice]);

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
              School Digital Presence Studio
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Give Your School a Digital Home Parents Can Trust.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Modern, responsive school websites designed to showcase your school’s identity, communicate clearly with families, support admissions and connect your digital presence to wider school operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Build My School Website <HiArrowLongRight size={19} />
              </Link>
              <a href="#experience" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Explore the Experience <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="relative rounded-[30px] border border-white/15 bg-white/10 p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)] backdrop-blur-sm">
            <div className="flex justify-end gap-2 pb-3">
              {['Desktop', 'Tablet', 'Mobile'].map((device) => (
                <button
                  key={device}
                  type="button"
                  onClick={() => setSelectedDevice(device)}
                  className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] transition ${selectedDevice === device ? 'bg-white text-[#173A9B]' : 'bg-white/10 text-white'}`}
                >
                  {device}
                </button>
              ))}
            </div>

            <div className={`mx-auto rounded-[22px] border border-slate-200 bg-white p-3 shadow-xl transition-all duration-300 ${heroPreview}`}>
              <div className="overflow-hidden rounded-[18px] border border-slate-200 bg-[#f5f7fb]">
                <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-[#fb7185]" />
                  <span className="h-3 w-3 rounded-full bg-[#fbbf24]" />
                  <span className="h-3 w-3 rounded-full bg-[#34d399]" />
                </div>

                <div className="bg-[#173A9B] px-4 py-3 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-black">A</div>
                      <div>
                        <div className="text-sm font-black">Academy of Excellence</div>
                        <div className="text-[10px] uppercase tracking-[0.12em] text-blue-100">Sample concept</div>
                      </div>
                    </div>
                    <div className="hidden gap-5 text-[11px] font-bold sm:flex">
                      {['Home', 'About', 'Academics', 'Admissions', 'News', 'Contact'].map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white p-4">
                  <div className="rounded-[20px] bg-[linear-gradient(135deg,#edf6ff_0%,#e0f2fe_100%)] p-4">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Welcome</div>
                    <div className="mt-2 text-xl font-black text-[#173A9B]">Nurturing tomorrow’s leaders</div>
                    <div className="mt-2 flex gap-2">
                      <button type="button" className="rounded-full bg-[#173A9B] px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-white">Apply Now</button>
                      <button type="button" className="rounded-full border border-slate-200 bg-white px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-[#173A9B]">Contact School</button>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {['Latest announcements', 'Upcoming events', 'School information'].map((item) => (
                      <div key={item} className="rounded-[16px] bg-[#f5f7fb] p-3 text-[11px] font-black text-[#173A9B]">{item}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['School Identity', 'A clear digital identity that reflects the school’s values and presence.'],
            ['Parent-Friendly', 'Information designed to help parents quickly understand key details.'],
            ['Admissions Ready', 'Application and information points shown clearly for prospective families.'],
            ['Communication Hub', 'News, events and notices can be shared in one place.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Your School’s Digital Front Door"
          title="The website is often the first place families meet the school"
          description="Parents, students and visitors often begin with the website — it becomes the digital front door that communicates trust, information and school culture."
        />

        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-5">
          {['Search', 'School Website', 'Explore', 'Learn', 'Contact / Apply'].map((item, index) => (
            <div key={item} className="rounded-[24px] border border-slate-200 bg-white p-5 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#edf6ff] text-[#173A9B] font-black">{index + 1}</div>
              <div className="mt-4 text-lg font-black text-[#173A9B]">{item}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Website Feature Ecosystem"
          title="The digital home for school information, communication and discovery"
        />

        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] items-center">
            <div className="relative rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
              <div className="mx-auto grid max-w-[220px] place-items-center rounded-[30px] bg-[#173A9B] p-6 text-center text-white shadow-lg">
                <HiGlobeAlt size={36} />
                <div className="mt-3 text-lg font-black">SCHOOL WEBSITE</div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {ecosystem.map(([title]) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => setSelectedFeature(title)}
                    className={`rounded-[16px] border p-3 text-left text-sm font-black transition ${selectedFeature === title ? 'border-[#173A9B] bg-[#173A9B] text-white' : 'border-slate-200 bg-white text-[#173A9B]'}`}
                  >
                    {title}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Selected feature</div>
              <h3 className="mt-3 text-2xl font-black text-[#173A9B]">{selectedFeature}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">{featureData[selectedFeature]?.description}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {featureData[selectedFeature]?.items.map((item) => (
                  <div key={item} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Can a School Website Include?"
          title="A professional school website can present the information families and visitors need most"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {Object.entries(featureData).map(([title, info]) => (
            <article key={title} className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={info.image} alt={title} className="h-52 w-full object-cover" />
              <div className="p-5">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Feature</div>
                <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{info.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Your School Should Look Like Your School"
          title="A school website should reflect the identity of the institution"
          description="Customization can align the website with the school’s vision, colors, audience and communications style."
        />

        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="space-y-4">
              {[
                ['School Logo', 'Institution logotype and visual identity'],
                ['Primary Color', 'Brand color used for emphasis and navigation'],
                ['Secondary Color', 'Supporting palette for cards and sections'],
                ['Typography', 'Readable, modern and school-appropriate type'],
                ['Hero Image', 'Image style aligned to the school’s culture'],
                ['Motto', 'Key statement that reflects school values'],
              ].map(([label, description]) => (
                <div key={label} className="rounded-[18px] bg-white p-4 shadow-sm">
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
                  <p className="mt-2 text-sm text-slate-600">{description}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[26px] bg-white p-4 shadow-sm">
              <div className="rounded-[20px] bg-[linear-gradient(135deg,#173A9B_0%,#0879C9_100%)] p-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-lg font-black">A</div>
                  <div>
                    <div className="text-lg font-black">Academy of Excellence</div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-blue-100">Learning • Growth • Excellence</div>
                  </div>
                </div>
                <div className="mt-5 rounded-[16px] bg-white/10 p-4">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-blue-100">School identity</div>
                  <div className="mt-2 text-xl font-black">Interactive Branding Preview</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] bg-[#173A9B] p-8 text-white shadow-xl">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-100">School Brand → Website</p>
            <h3 className="mt-4 text-3xl font-black">Turn your school brand into a digital experience</h3>
            <p className="mt-4 max-w-xl text-base leading-7 text-blue-100">
              A consistent identity helps a school feel organized, recognizable and professional across its website, communication and visual materials.
            </p>
            <div className="mt-8 space-y-3">
              {[
                'School Logo',
                'Brand colors',
                'Typography',
                'Photography',
                'School values',
                'Website experience',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[16px] bg-white/10 p-3 text-sm font-black">
                  <HiCheckCircle size={18} className="text-green-300" />
                  {item}
                </div>
              ))}
            </div>
            <Link to="/quote" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] transition hover:bg-blue-50">
              Build My School Website <HiArrowLongRight size={18} />
            </Link>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School Experience</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">Designed with parents in mind</h3>
            <div className="mt-5 rounded-[24px] bg-[#f5f7fb] p-4">
              <div className="mx-auto max-w-[260px] rounded-[24px] border border-slate-200 bg-white p-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">Parent portal</div>
                  <div className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                </div>
                <div className="mt-4 space-y-3">
                  {['Announcements', 'Events', 'Academic info', 'Downloads'].map((item) => (
                    <div key={item} className="rounded-[12px] bg-[#edf6ff] p-3 text-sm font-black text-[#173A9B]">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Designed With Parents in Mind"
          title="A school website experience that supports clarity and trust"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[30px] bg-[#f5f7fb] p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#edf6ff] p-2 text-[#173A9B]"><HiUserGroup size={18} /></div>
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Parent journey</div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Search', 'Find school', 'Explore info', 'Contact / apply'].map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Student useful info</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">Useful for students too</h3>
            <div className="mt-5 space-y-3">
              {['Notices', 'Academic information', 'Downloads', 'Events', 'School calendar'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">
                  <HiAcademicCap size={18} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Make School Information Easier to Manage"
          title="A simple content workflow for school updates"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample CMS interface</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">Create Announcement</h3>
            <div className="mt-5 space-y-4">
              {['Title', 'Content', 'Image', 'Publish Date', 'Status'].map((field) => (
                <div key={field} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{field}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Example post</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">Term Opening Announcement</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              School operations, academic arrangements and key dates can be shared through a structured announcement section designed for regular updates.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School Website Architecture"
          title="A simple structure for public information and optional secure areas"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr_1fr]">
          <div className="rounded-[26px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Visitor</div>
            <div className="mt-4 text-lg font-black text-[#173A9B]">School Website</div>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              {['About', 'Academics', 'Admissions', 'News', 'Events', 'Contact'].map((item) => (
                <div key={item} className="rounded-[12px] bg-white p-2 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[26px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Optional secure areas</div>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              {['Parent Portal', 'Student Portal', 'Staff Portal'].map((item) => (
                <div key={item} className="rounded-[12px] bg-white p-2 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[26px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School systems</div>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              {['School Management', 'Digital Learning', 'Communication', 'Forms'].map((item) => (
                <div key={item} className="rounded-[12px] bg-white p-2 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="More Than a Website"
          title="A school digital ecosystem can connect information, communication and services"
          description="This section demonstrates the broader digital environment around a school website without implying all integrations are automatically active."
        />

        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {digitalEcosystem.map(([title, text]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Ecosystem</div>
                <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Parents Are Everywhere. Your Website Should Be Too."
          title="Responsive school websites designed for mobile, tablet and desktop audiences"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            ['Mobile', 'Optimized for parents checking information on the move.'],
            ['Tablet', 'Clear, comfortable layouts for quick browsing.'],
            ['Desktop', 'Full browsing experience for detailed school information.'],
          ].map(([label, text]) => (
            <div key={label} className="rounded-[28px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{label}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Fast, Clear, Easy to Use"
          title="A website experience built around clarity, structure and accessibility"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Responsive layout', 'Content adjusts for different screens.'],
            ['Optimized media', 'Visuals selected to support the school story.'],
            ['Structured content', 'Information organized in a clear, easy-to-navigate way.'],
            ['Accessible interface', 'Readable, usable and inclusive design.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Help Parents Find Your School Online"
          title="A website with a clear structure can support search discovery"
          description="Search-friendly structure, useful content and clear page organization can help online visibility for the school."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-[1fr_0.7fr]">
          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="rounded-[20px] bg-white p-4 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample search result</div>
              <div className="mt-3 text-xl font-black text-[#173A9B]">Academy of Excellence</div>
              <div className="mt-2 text-sm text-slate-600">School website • About • Admissions • Contact • News</div>
            </div>
          </div>
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">SEO-ready structure</div>
            <div className="mt-5 space-y-3">
              {['Header structure', 'Clear page titles', 'Content hierarchy', 'Relevant page organization'].map((item) => (
                <div key={item} className="rounded-[14px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Turn Website Visitors Into Admission Enquiries"
          title="A school website can guide families towards the next steps"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample application interface</div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {['Student Name', 'Parent / Guardian', 'Class / Level', 'Contact', 'Preferred Intake', 'Message'].map((field) => (
                <div key={field} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{field}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#173A9B] p-6 text-white shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">Admissions flow</div>
            <h3 className="mt-3 text-2xl font-black">Admissions page → requirements → form → response</h3>
            <div className="mt-6 space-y-3">
              {['Requirements', 'Application form', 'Contact / submission', 'School response'].map((item) => (
                <div key={item} className="rounded-[16px] bg-white/10 p-3 text-sm font-black">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School News & Events Experience"
          title="Keep school communication fresh and easy to follow"
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {['News', 'Events', 'Announcements'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition ${selectedTab === tab ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-[#f5f7fb] text-[#173A9B]'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['School opening', 'A sample announcement created to show how updates can be structured.'],
              ['Parent meeting', 'Event information can be published clearly with key details.'],
              ['Term activities', 'School activities, notices and stories can be highlighted on the website.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample</div>
                <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Build the Pages Your School Actually Needs"
          title="A school website structure can be planned around important information"
        />
        <div className="mx-auto mt-12 max-w-7xl grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {pageBlueprint.map((page) => (
            <div key={page} className="rounded-[20px] border border-slate-200 bg-white p-4 text-sm font-black text-[#173A9B] shadow-sm">{page}</div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School Website Checklist"
          title="A front-end preparation checklist for a school website brief"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2">
          {websiteChecks.map((item) => {
            const checked = checkedItems.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleChecklist(item)}
                className={`flex items-center gap-3 rounded-[18px] border px-4 py-3 text-left text-sm font-black transition ${checked ? 'border-[#16A34A] bg-[#ecfdf5] text-[#166534]' : 'border-slate-200 bg-[#f5f7fb] text-[#173A9B]'}`}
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
          eyebrow="Website Development Process"
          title="A structured design and build process for a school website"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-3 xl:grid-cols-7">
          {processSteps.map(([step, description]) => (
            <div key={step} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{step}</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Built With Security in Mind"
          title="A school website can be planned with security and stability in mind"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {['Secure hosting', 'HTTPS / SSL', 'Access control', 'Updates', 'Backups'].map((item) => (
            <div key={item} className="rounded-[22px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <HiShieldCheck className="text-[#16A34A]" size={18} />
                <h3 className="text-base font-black text-[#173A9B]">{item}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Website + Hosting"
          title="School website delivery can include hosting and ongoing technical support considerations"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Website lifecycle</div>
            <div className="mt-5 space-y-3">
              {['Website', 'Domain', 'SSL', 'Backups', 'Maintenance'].map((item) => (
                <div key={item} className="rounded-[16px] bg-[#f5f7fb] p-3 text-sm font-black text-[#173A9B]">{item}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Digital + print</div>
            <h3 className="mt-3 text-2xl font-black text-[#173A9B]">Connect your digital and printed identity</h3>
            <div className="mt-5 space-y-3">
              {['Website', 'QR code', 'Brochure', 'Poster', 'School prospectus'].map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample School Website Concepts"
          title="Three sample directions for different school types"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            ['Modern Primary School', 'Bright, welcoming and family-focused design direction.'],
            ['Professional Secondary School', 'Strong academic and institutional presentation.'],
            ['Nursery / ECD School', 'Friendly, colorful and child-engaging visual style.'],
          ].map(([title, description]) => (
            <div key={title} className="overflow-hidden rounded-[26px] border border-slate-200 bg-[#f5f7fb] shadow-sm">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80" alt={title} className="h-52 w-full object-cover" />
              <div className="p-5">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Sample concept</div>
                <h3 className="mt-3 text-xl font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Interactive Website Preview"
          title="A school website demo with page navigation"
        />
        <div className="mx-auto mt-12 max-w-7xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="flex flex-wrap gap-2">
            {previewTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] ${selectedTab === tab ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-[#f5f7fb] text-[#173A9B]'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-4">
            <div className="rounded-[18px] bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="text-sm font-black text-[#173A9B]">Sample School</div>
                <div className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0879C9]">{selectedTab}</div>
              </div>
              <div className="mt-4 rounded-[18px] bg-[linear-gradient(135deg,#edf6ff_0%,#e0f2fe_100%)] p-4">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Interactive demonstration</div>
                <div className="mt-2 text-xl font-black text-[#173A9B]">{selectedTab} page preview</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What Kind of School Website Do You Need?"
          title="Choose a school website direction based on the current status"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-5">
          {[
            'New School',
            'Existing School',
            'School Without Website',
            'School With Outdated Website',
            'School With Multiple Digital Services',
          ].map((option) => (
            <div key={option} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Direction</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{option}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Who We Serve"
          title="School website services for different education environments"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {audienceCards.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Audience</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Sample Service Packages"
          title="Concept package ideas for school website projects"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-3">
          {starterPackages.map(([title, text]) => (
            <div key={title} className="rounded-[26px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Package</div>
              <h3 className="mt-4 text-xl font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Tell Us About Your School Website"
          title="A front-end requirements form for school website requests"
        />
        <div className="mx-auto mt-12 max-w-5xl rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              'School Name',
              'Contact Person',
              'Phone / WhatsApp',
              'Email',
              'School Level',
              'Existing Website?',
              'Existing Logo?',
              'Main Website Goal',
              'Pages Needed',
              'Admissions Needed?',
              'News / Events?',
              'CMS Needed?',
            ].map((field) => (
              <label key={field} className="block">
                <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">{field}</span>
                <input className="w-full rounded-xl border border-slate-200 bg-[#f5f7fb] p-3 text-sm text-[#173A9B] outline-none focus:border-[#173A9B]" />
              </label>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-[#173A9B] px-6 py-3.5 font-black text-white hover:bg-[#173A9B]/90">
              Start My School Website <HiArrowLongRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions from schools planning a website"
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
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Give Your School a Digital Home.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Showcase your school, communicate important information, support admissions and create a digital experience that reflects your school’s identity.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Build My School Website <HiArrowLongRight size={18} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 font-black text-white hover:bg-white/10">
              Request a Quote <HiArrowLongRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
