import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowLongRight,
  HiBookOpen,
  HiBriefcase,
  HiCheckCircle,
  HiChevronDown,
  HiClipboardDocumentList,
  HiCube,
  HiPencilSquare,
  HiShieldCheck,
  HiSparkles,
  HiStar,
  HiTruck,
  HiUserGroup,
} from 'react-icons/hi2';

const valueCards = [
  ['School-Focused', 'Educational resource planning based on the school’s curriculum and needs.'],
  ['Curriculum Ready', 'Resources organized according to classroom and subject requirements.'],
  ['Bulk Support', 'Classroom or school-wide ordering can be coordinated.'],
  ['Delivery Coordination', 'Delivery arrangements can be discussed with the school.'],
];

const categories = [
  {
    title: 'Textbooks & Exercise Books',
    description: 'Essential content for lesson delivery, revision and daily classroom activities.',
    img: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Stationery & Notebooks',
    description: 'Pens, notebooks, files and everyday classroom essentials for student use.',
    img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Art & Craft Supplies',
    description: 'Creative classroom materials for projects, display work and practical learning.',
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Mathematical Instruments',
    description: 'Geometry sets, rulers, calculators and tools supporting maths learning.',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Digital Learning Materials',
    description: 'Reference and digital learning resources that support modern classroom use.',
    img: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Classroom Essentials',
    description: 'Core supplies that help support organization, revision and daily teaching.',
    img: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
  },
];

const schoolLevels = ['Nursery / ECD', 'Primary', 'Secondary'];
const supplyTabs = ['Core Learning', 'Classroom Essentials', 'Creative Tools', 'Assessment'];

const supplyPackages = [
  ['Starter Pack', 'Essential student supplies for the school term.'],
  ['Classroom Pack', 'Resources for a classroom or learning group.'],
  ['Department Pack', 'Support for subject-specific classroom needs.'],
  ['School-Wide Order', 'Bulk supply planning across classes or levels.'],
];

const workflowSteps = [
  ['01', 'School Requirements', 'Share the subject, class or school-wide needs.'],
  ['02', 'Resource Planning', 'Confirm list of required books, materials and quantities.'],
  ['03', 'Quotation', 'Prepare an estimate based on the stated requirements.'],
  ['04', 'Order Coordination', 'Organize delivery and item allocation according to requirement.'],
];

const faqItems = [
  ['Can ILPHOTEX provide textbooks and exercise books?', 'Book and learning-material requirements can be discussed based on the school’s curriculum and order list.'],
  ['Can schools order supplies in bulk?', 'Bulk supply planning can be organized for classes, year groups, departments or school-wide orders.'],
  ['Can we request classroom stationery packs?', 'Yes, supply planning can include classroom essentials and student starter packs depending on the school’s needs.'],
  ['Can we include art and craft materials?', 'Art and craft materials can be discussed based on curriculum activity requirements and classroom use.'],
  ['Do you support school-wide supply planning?', 'School-wide planning can be organized based on quantity, class groupings and delivery arrangements.'],
  ['How is pricing determined?', 'Pricing depends on the selected items, quantities, delivery requirements and order specification.'],
  ['Can we request a quotation?', 'Yes. Send the school requirement or list and ILPHOTEX can help organize a quotation.'],
];

const checklistItems = [
  'School level confirmed',
  'Required items listed',
  'Class or year group counted',
  'Stationery needs identified',
  'Supplemental materials noted',
  'Delivery location confirmed',
  'Budget or quotation request prepared',
  'Order review completed',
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
    document.title = 'Books, Notebooks & School Supplies | ILPHOTEX LTD';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        'ILPHOTEX supports schools with books, notebooks, stationery, classroom essentials, educational materials and bulk supply coordination for learning institutions.'
      );
    }
  }, []);
}

export default function BooksSupplies() {
  const [activeTab, setActiveTab] = useState('Core Learning');
  const [selectedLevel, setSelectedLevel] = useState('Primary');
  const [selectedFaq, setSelectedFaq] = useState(0);
  const [checkedItems, setCheckedItems] = useState([]);

  usePageMeta();

  const toggleChecklist = (item) => {
    setCheckedItems((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  return (
    <div className="overflow-hidden bg-[#F5F7FB] text-[#172033]">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#4917EC_0%,#173A9B_52%,#0879C9_100%)] px-6 py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-blue-100">
              Books, Notebooks & Supplies
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Learning resources that keep classrooms prepared and students supported.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              ILPHOTEX helps schools source books, stationery, classroom essentials and learning materials according to their curriculum, year level and order requirements.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50">
                Request a School Supply Quote <HiArrowLongRight size={19} />
              </Link>
              <a href="#categories" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 font-black text-white transition hover:bg-white/15">
                Explore Supply Categories <HiArrowLongRight size={19} />
              </a>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/15 bg-white/10 p-5 shadow-[0_30px_80px_rgba(6,12,28,0.45)] backdrop-blur-sm">
            <div className="rounded-[26px] bg-[#F5F7FB] p-5 text-[#173A9B] shadow-inner">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">School Supply Planning</div>
                  <div className="mt-2 text-xl font-black text-[#173A9B]">{selectedLevel}</div>
                </div>
                <div className="rounded-full bg-[#edf6ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#173A9B]">Sample</div>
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

                <div className="rounded-[20px] border border-slate-200 bg-[#f5f7fb] p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Resource list</div>
                    <HiBookOpen className="text-[#173A9B]" size={18} />
                  </div>

                  <div className="mt-4 space-y-3">
                    {['Textbooks', 'Exercise books', 'Pens', 'Art materials', 'Classroom essentials'].map((item) => (
                      <div key={item} className="rounded-[14px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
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
          eyebrow="A complete learning resource supply plan"
          title="Books, stationery and classroom essentials for school learning"
          description="ILPHOTEX helps schools source the materials needed to support teaching, classroom organization and student learning across different school levels."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex flex-wrap gap-3">
              {['Textbooks', 'Exercise Books', 'Stationery', 'Creative Tools', 'Classroom Essentials'].map((item) => (
                <span key={item} className="rounded-full bg-[#edf6ff] px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#173A9B]">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-6 rounded-[22px] bg-[#f5f7fb] p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ['Curriculum support', 'Resources aligned to classroom requirements.'],
                  ['Daily learning', 'Supplies for lesson delivery and notebooks.'],
                  ['Practical tools', 'Materials for art, maths and project work.'],
                  ['School organization', 'Support for classroom and student routines.'],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-[18px] bg-white p-4 shadow-sm">
                    <div className="text-[9px] font-black uppercase tracking-[0.16em] text-[#0879C9]">Need</div>
                    <h3 className="mt-2 font-black text-[#173A9B]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-[#f5f7fb] p-6 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80"
              alt="School learning materials and books"
              className="h-64 w-full rounded-[22px] object-cover"
            />
            <div className="mt-5 space-y-3">
              {['Textbooks', 'Notebooks', 'Classroom stationery', 'Creative learning materials'].map((item) => (
                <div key={item} className="rounded-[16px] bg-white p-3 text-sm font-black text-[#173A9B] shadow-sm">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Supply Categories"
          title="A practical selection of school resources and classroom essentials"
          description="Available items depend on the school’s requirements, syllabus and order specification."
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map(({ title, description, img }) => (
            <article key={title} className="overflow-hidden rounded-[28px] border border-slate-200 bg-[#f5f7fb] shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={img} alt={title} className="h-52 w-full object-cover" />
              <div className="p-5">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Category</div>
                <h3 className="mt-3 text-xl font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Resource Planning"
          title="Support for different teaching and classroom needs"
        />
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {supplyTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition ${activeTab === tab ? 'bg-[#173A9B] text-white' : 'border border-slate-200 bg-white text-[#173A9B]'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {[
              ['Textbooks and reading resources', 'Learning content for curriculum support.'],
              ['Exercise books and writing essentials', 'Materials for day-to-day class work.'],
              ['Classroom tools and stationary', 'Supplies to support practical learning.'],
              ['Creative and subject-specific resources', 'Additional materials for project and activity-based learning.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Plan</div>
                <h3 className="mt-3 text-lg font-black text-[#173A9B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="School Supply Packages"
          title="Flexible supply packages for different learning needs"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {supplyPackages.map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Package</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Procurement Workflow"
          title="Simple coordination from requirement to delivery"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-5 lg:grid-cols-4">
          {workflowSteps.map(([step, title, description]) => (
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
          eyebrow="School Procurement Checklist"
          title="Prepare requirements before requesting a quotation"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2">
          {checklistItems.map((item) => {
            const checked = checkedItems.includes(item);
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
          eyebrow="Sample School Order"
          title="Bulk ordering can be arranged by department, class or school level"
          description="Sample Order"
        />
        <div className="mx-auto mt-12 max-w-6xl overflow-x-auto rounded-[30px] border border-slate-200 bg-[#f5f7fb] shadow-xl">
          <table className="min-w-full text-left">
            <thead className="bg-[#173A9B] text-white">
              <tr>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Item</th>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Level</th>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Quantity</th>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Description</th>
                <th className="px-4 py-3 text-xs font-black uppercase tracking-[0.14em]">Delivery</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Exercise Books', 'Primary', '250', 'Standard writing exercise books', 'School delivery'],
                ['Stationery Pack', 'Primary', '250', 'Pens, rulers and notebooks', 'School delivery'],
                ['Art Supplies', 'Secondary', '120', 'Creative activity materials', 'Department delivery'],
              ].map(([item, level, quantity, description, delivery]) => (
                <tr key={`${item}-${quantity}`} className="border-t border-slate-200 bg-white">
                  <td className="px-4 py-3 text-sm font-black text-[#173A9B]">{item}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{level}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{quantity}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{description}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{delivery}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="What schools may need"
          title="Core categories that support everyday learning"
        />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Books', 'Learning and revision materials.'],
            ['Notebooks', 'Daily work and assessment books.'],
            ['Stationery', 'Pens, pencils, files and basics.'],
            ['Creative tools', 'Art and project materials.'],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[24px] border border-slate-200 bg-[#f5f7fb] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0879C9]">Resource</div>
              <h3 className="mt-4 text-lg font-black text-[#173A9B]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions schools often ask about supply planning"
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
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">Ready to plan your school supplies order?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Share your school’s supply needs, quantities and delivery requirements. ILPHOTEX can help organize a quotation based on your specification.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-black text-[#173A9B] hover:bg-blue-50">
              Request a School Supply Quote <HiArrowLongRight size={18} />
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
