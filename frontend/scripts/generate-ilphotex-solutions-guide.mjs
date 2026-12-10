import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { jsPDF } from 'jspdf';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const publicDirectory = path.resolve(scriptDirectory, '../public');
const documentsDirectory = path.join(publicDirectory, 'recent-documents');
const logo = await readFile(path.join(publicDirectory, 'logo.jpg'));
const logoData = `data:image/jpeg;base64,${logo.toString('base64')}`;

const colors = {
  navy: '#10244A',
  blue: '#1554A6',
  cyan: '#41BFE8',
  ink: '#1C2C45',
  muted: '#60718A',
  pale: '#F2F6FB',
  border: '#DDE6F0',
  white: '#FFFFFF',
  green: '#17866B',
};

const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
pdf.setProperties({
  title: 'ILPHOTEX LTD - Company Solutions Guide',
  subject: 'An overview of custom digital systems, mobile applications, payment workflows, and business solutions',
  author: 'ILPHOTEX LTD',
  creator: 'ILPHOTEX LTD',
  keywords: 'ILPHOTEX, software, mobile apps, school systems, business systems, payments',
});

const pageWidth = 210;
const pageHeight = 297;
const margin = 17;
const contentWidth = pageWidth - margin * 2;

function rgb(hex) {
  const value = hex.replace('#', '');
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ];
}

function fill(hex) {
  pdf.setFillColor(...rgb(hex));
}

function stroke(hex) {
  pdf.setDrawColor(...rgb(hex));
}

function textColor(hex) {
  pdf.setTextColor(...rgb(hex));
}

function addBrandHeader() {
  fill(colors.navy);
  pdf.rect(0, 0, pageWidth, 3, 'F');
  fill(colors.white);
  pdf.roundedRect(margin, 8, 21, 21, 2, 2, 'F');
  pdf.addImage(logoData, 'JPEG', margin + 1, 9, 19, 19);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  textColor(colors.navy);
  pdf.text('ILPHOTEX LTD', margin + 26, 16);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  textColor(colors.muted);
  pdf.text('INNOVATE  |  CONNECT  |  GROW', margin + 26, 22);
  stroke(colors.border);
  pdf.setLineWidth(0.35);
  pdf.line(margin, 34, pageWidth - margin, 34);
  stroke(colors.border);
  pdf.line(margin, 282, pageWidth - margin, 282);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  textColor(colors.muted);
  pdf.text('ILPHOTEX LTD  |  COMPANY SOLUTIONS GUIDE', margin, 288);
}

function startPage(kicker, title, subtitle) {
  pdf.addPage();
  addBrandHeader();
  let y = 45;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  textColor(colors.blue);
  pdf.text(kicker.toUpperCase(), margin, y);
  y += 8;
  pdf.setFontSize(21);
  textColor(colors.navy);
  const titleLines = pdf.splitTextToSize(title, contentWidth);
  pdf.text(titleLines, margin, y);
  y += titleLines.length * 8.2 + 2;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.2);
  textColor(colors.muted);
  const subtitleLines = pdf.splitTextToSize(subtitle, contentWidth);
  pdf.text(subtitleLines, margin, y);
  return y + subtitleLines.length * 4.8 + 5;
}

function sectionLabel(label, x, y, width = contentWidth) {
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11);
  textColor(colors.navy);
  const lines = pdf.splitTextToSize(label, width);
  pdf.text(lines, x, y);
  return y + lines.length * 5 + 2;
}

function paragraph(text, x, y, width, options = {}) {
  const size = options.size ?? 9;
  const leading = options.leading ?? 4.6;
  pdf.setFont('helvetica', options.bold ? 'bold' : 'normal');
  pdf.setFontSize(size);
  textColor(options.color ?? colors.ink);
  const lines = pdf.splitTextToSize(text, width);
  pdf.text(lines, x, y, { lineHeightFactor: 1.25 });
  return y + lines.length * leading;
}

function bulletList(items, x, y, width, options = {}) {
  const size = options.size ?? 8.6;
  const leading = options.leading ?? 4.45;
  for (const item of items) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(size);
    const lines = pdf.splitTextToSize(item, width - 5);
    fill(options.bulletColor ?? colors.cyan);
    pdf.circle(x + 1.1, y - 1.05, 0.9, 'F');
    textColor(options.color ?? colors.ink);
    pdf.text(lines, x + 5, y, { lineHeightFactor: 1.25 });
    y += lines.length * leading + 1.3;
  }
  return y;
}

function card(x, y, width, title, body, options = {}) {
  const pad = 5;
  const headingSize = options.headingSize ?? 9.3;
  const bodySize = options.bodySize ?? 8.1;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(headingSize);
  const headingLines = pdf.splitTextToSize(title, width - pad * 2 - 2);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(bodySize);
  const bodyLines = pdf.splitTextToSize(body, width - pad * 2);
  const height = pad + headingLines.length * 4.5 + 2 + bodyLines.length * 4.15 + pad;

  fill(options.background ?? colors.pale);
  stroke(options.border ?? colors.border);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(x, y, width, height, 2, 2, 'FD');
  fill(options.accent ?? colors.blue);
  pdf.roundedRect(x, y, 1.5, height, 0.6, 0.6, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(headingSize);
  textColor(colors.navy);
  pdf.text(headingLines, x + pad, y + pad + 3);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(bodySize);
  textColor(colors.ink);
  pdf.text(bodyLines, x + pad, y + pad + headingLines.length * 4.5 + 5, { lineHeightFactor: 1.22 });
  return height;
}

function cardGrid(items, y, columns = 2, options = {}) {
  const gap = options.gap ?? 5;
  const width = (contentWidth - gap * (columns - 1)) / columns;
  for (let index = 0; index < items.length; index += columns) {
    const row = items.slice(index, index + columns);
    const heights = row.map((item, columnIndex) => card(
      margin + columnIndex * (width + gap),
      y,
      width,
      item.title,
      item.body,
      item,
    ));
    y += Math.max(...heights) + gap;
  }
  return y;
}

function callout(title, body, y, options = {}) {
  const x = margin;
  const width = contentWidth;
  const pad = 5;
  const bodySize = options.bodySize ?? 8.4;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(bodySize);
  const lines = pdf.splitTextToSize(body, width - pad * 2);
  const height = pad + 5 + lines.length * 4.25 + pad;
  fill(options.background ?? '#EAF4FC');
  stroke(options.border ?? '#C9DDED');
  pdf.roundedRect(x, y, width, height, 2, 2, 'FD');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.7);
  textColor(options.titleColor ?? colors.blue);
  pdf.text(title, x + pad, y + pad + 2.8);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(bodySize);
  textColor(colors.ink);
  pdf.text(lines, x + pad, y + pad + 7, { lineHeightFactor: 1.2 });
  return y + height;
}

function coverPage() {
  fill(colors.navy);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');
  fill(colors.blue);
  pdf.triangle(116, 0, pageWidth, 0, pageWidth, 118, 'F');
  fill('#173B70');
  pdf.triangle(145, 0, pageWidth, 38, pageWidth, 184, 'F');
  fill(colors.cyan);
  pdf.triangle(0, 222, 0, pageHeight, 42, pageHeight, 'F');
  fill('#1B4E86');
  pdf.triangle(0, 260, 74, pageHeight, 0, pageHeight, 'F');

  fill(colors.white);
  pdf.roundedRect(17, 18, 38, 38, 3, 3, 'F');
  pdf.addImage(logoData, 'JPEG', 18, 19, 36, 36);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  textColor(colors.white);
  pdf.text('ILPHOTEX LTD', 63, 34);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  textColor('#D6E8FA');
  pdf.text('INNOVATE  |  CONNECT  |  GROW', 63, 41);
  stroke('#6D91BF');
  pdf.setLineWidth(0.45);
  pdf.line(17, 68, 193, 68);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  textColor('#79D6F1');
  pdf.text('COMPANY PROFILE  /  DIGITAL SOLUTIONS', 18, 88);
  pdf.setFontSize(28);
  textColor(colors.white);
  pdf.text('SYSTEMS THAT', 17, 112);
  pdf.text('MOVE WORK', 17, 124);
  pdf.text('FORWARD.', 17, 136);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  textColor('#E4EFFA');
  pdf.text(pdf.splitTextToSize('A practical guide to the custom software, mobile applications, payment workflows, and digital services ILPHOTEX can design with your organization.', 166), 18, 151);

  fill('#18345F');
  stroke('#41648F');
  pdf.roundedRect(17, 186, 176, 54, 4, 4, 'FD');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  textColor(colors.white);
  pdf.text('ONE PARTNER. CONNECTED DIGITAL SOLUTIONS.', 24, 200);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  textColor('#D6E8FA');
  pdf.text(pdf.splitTextToSize('Education  |  Business  |  Payments  |  Mobile apps  |  Commerce  |  Operations', 160), 24, 210);
  pdf.setFontSize(8);
  textColor('#B9CDE3');
  pdf.text('Designed around your goals, users, and day-to-day work.', 24, 229);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  textColor('#D6E8FA');
  pdf.text('INNOVATE  /  CONNECT  /  GROW', 18, 269);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  textColor('#AFC2D9');
  pdf.text('ILPHOTEX LTD  |  COMPANY SOLUTIONS GUIDE', 18, 280);
}

coverPage();

let y = startPage(
  '01  |  Who we are',
  'Technology shaped around real work',
  'ILPHOTEX helps organizations plan, design, build, and improve digital experiences and systems that make everyday work clearer.',
);
y = paragraph(
  'From a school that needs better records to a growing company that needs connected sales and finance workflows, the starting point is the same: understand the people, the process, and the result they need.',
  margin,
  y,
  contentWidth,
  { size: 9.4, leading: 4.9 },
) + 5;
y = callout(
  'Mu magambo make',
  'ILPHOTEX ifasha ibigo n’amashuri gutegura no kubaka websites, applications na systems bijyanye n’akazi kabyo. Ibisabwa, integrations n’ibiciro bisobanurwa mbere yo gutangira.',
  y,
) + 7;
y = sectionLabel('What a well-planned solution can do', margin, y);
y = cardGrid([
  { title: 'Bring records together', body: 'Keep useful information in one organized place instead of relying on scattered files and repeated manual entry.' },
  { title: 'Make routine work easier', body: 'Turn agreed processes such as requests, approvals, attendance, sales, or reporting into clear digital steps.' },
  { title: 'Help people stay informed', body: 'Give staff, customers, parents, or learners the right information and updates through suitable channels.' },
  { title: 'Support better decisions', body: 'Present useful summaries and reports based on the data the organization chooses to record.' },
], y);
callout(
  'Built for your context',
  'Not every organization needs every module. Scope, access, hosting, support, and integrations are agreed for each project.',
  248,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green },
);

y = startPage(
  '02  |  How we work',
  'A clear path from idea to useful system',
  'Good software starts with the people who will use it. Each phase checks that the solution still fits the original need.',
);
const processSteps = [
  ['01  Discover', 'Discuss your goals, users, existing tools, pain points, and the outcomes that matter.'],
  ['02  Plan', 'Map the workflow, agree on features and priorities, and identify data, access, and integration needs.'],
  ['03  Design', 'Prepare screen layouts and a practical user journey so the team can review the experience early.'],
  ['04  Build and verify', 'Develop in agreed stages, test important workflows, and review feedback with your team.'],
  ['05  Launch and improve', 'Plan deployment and onboarding, then agree on maintenance, support, and future improvements.'],
];
let stepY = y;
for (const [title, body] of processSteps) {
  const height = card(margin, stepY, contentWidth, title, body, { background: colors.white, accent: colors.cyan });
  stepY += height + 4;
}
callout(
  'Your team stays involved',
  'You review priorities and demonstrations at agreed points. Timeline and cost depend on the confirmed scope, content, integrations, and acceptance criteria.',
  248,
);

y = startPage(
  '03  |  Education',
  'School management systems',
  'A school platform can connect academic, administrative, finance, and communication workflows while giving each person access appropriate to their role.',
);
y = cardGrid([
  { title: 'Learner and staff records', body: 'Organize learner profiles, class placement, staff details, guardians, and the records the school needs to maintain.' },
  { title: 'Academic operations', body: 'Plan class lists, subjects, terms, timetables, attendance, assessments, marks, and report preparation.' },
  { title: 'Fees and finance records', body: 'Record fee expectations, receipts, outstanding balances, and finance summaries. Payment-provider connections are scoped separately.' },
  { title: 'Communication and access', body: 'Share suitable notices and updates with parents, learners, teachers, and administrators through agreed channels.' },
], y);
y = sectionLabel('Example role-specific views', margin, y + 2);
y = bulletList([
  'School leadership: enrollment, attendance, academic progress, and operational summaries.',
  'Teachers: assigned classes, attendance, marks, and lesson-related records.',
  'Finance staff: fee records, receipts, balances, and transaction follow-up.',
  'Parents and learners: selected results, schedules, notices, and account information.',
], margin, y, contentWidth);
callout(
  'A school system should fit the school',
  'Modules, data migration, local policies, language, and integrations are defined with the school. Sensitive learner information requires appropriate permissions and handling.',
  249,
);

y = startPage(
  '04  |  Business operations',
  'Business management systems',
  'A custom business system can connect customers, products, staff tasks, sales, and reporting in a workflow designed for your organization.',
);
y = cardGrid([
  { title: 'Customers and relationships', body: 'Keep customer contacts, enquiries, follow-ups, service requests, and communication history organized.' },
  { title: 'Sales, orders, and inventory', body: 'Track product details, stock movement, orders, delivery progress, and low-stock follow-up.' },
  { title: 'Invoices and finance records', body: 'Prepare invoices, record payments and expenses, and review balances and summaries based on agreed accounting needs.' },
  { title: 'Staff tasks and approvals', body: 'Route requests, assign responsibilities, record decisions, and see the status of work that needs attention.' },
], y);
y = sectionLabel('Examples by business type', margin, y + 2);
y = bulletList([
  'Retail: products, stock, orders, customer details, and sales summaries.',
  'Service company: enquiries, quotations, jobs, assignments, and completion records.',
  'Distributor: purchasing, stock levels, delivery planning, and customer orders.',
  'Growing organization: role-based dashboards, approvals, and management reports.',
], margin, y, contentWidth);
callout(
  'Start with the workflow, not a feature list',
  'A focused first release can solve the most important problem, then grow as the team learns what is useful.',
  249,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green },
);

y = startPage(
  '05  |  Payments and finance',
  'Clearer payment workflows',
  'Payment-related software can help an organization understand what is due, what has been recorded, what needs review, and what should happen next.',
);
y = cardGrid([
  { title: 'Payment requests', body: 'Create a clear record of the person or account, amount, purpose, due date, and current status.' },
  { title: 'Collection and confirmation', body: 'Plan how payments are submitted and confirmed, including manual review or an approved provider integration.' },
  { title: 'Receipts and transaction history', body: 'Keep traceable records of payment references, receipts, adjustments, and status changes.' },
  { title: 'Reconciliation and reporting', body: 'Compare expected and recorded amounts, follow up on exceptions, and prepare useful summaries.' },
], y);
y = sectionLabel('A typical payment journey', margin, y + 1);
y = bulletList([
  'A user receives a request with the amount and purpose clearly shown.',
  'The user selects an agreed payment route or follows the organization’s instructions.',
  'The system records a reference and confirmation status for authorized staff to review.',
  'A receipt or status update is shared, and the transaction appears in the appropriate report.',
], margin, y, contentWidth);
y = paragraph(
  'Payment systems such as InoniPay, or a payment module within a larger platform, should clearly show amounts and status according to the agreed design.',
  margin,
  y + 1,
  contentWidth,
  { size: 8.6, leading: 4.5 },
) + 6;
callout(
  'Important about payment integrations',
  'Connecting to a mobile-money, bank, card, or other provider depends on that provider’s approval, available APIs, compliance requirements, and project agreement. This guide does not claim that every provider is already connected or that ILPHOTEX holds customer funds.',
  y,
  { background: '#FFF8EA', border: '#F0D8A5', titleColor: '#9A5A00', bodySize: 8 },
);

y = startPage(
  '06  |  Mobile applications',
  'Put useful services in people’s hands',
  'A mobile app can give customers, members, staff, learners, or listeners a convenient way to reach the services they use.',
);
y = cardGrid([
  { title: 'Customer and service apps', body: 'Present services, account details, requests, bookings, updates, and support in a focused mobile experience.' },
  { title: 'Media and community apps', body: 'Help an audience discover content, schedules, announcements, and other features selected for the project.' },
  { title: 'Staff and field apps', body: 'Support assigned tasks, delivery updates, attendance, checklists, or data capture while teams are away from the office.' },
  { title: 'Connected applications', body: 'Where appropriate, connect an app to an existing website, account system, database, or approved service API.' },
], y);
y = sectionLabel('What planning covers', margin, y + 2);
y = bulletList([
  'Who will use the app and which devices or platforms are in scope.',
  'The main screens, sign-in approach, information, and user permissions.',
  'Notifications, offline behavior, languages, accessibility, and data usage.',
  'Testing, publishing account responsibilities, updates, and ongoing support.',
], margin, y, contentWidth);
callout(
  'Plan the complete experience',
  'App-store accounts, external APIs, subscriptions, and third-party services can have separate approval, fees, and technical requirements.',
  249,
);

y = startPage(
  '07  |  Websites and online business',
  'Reach customers and manage commerce',
  'A website or online store can introduce your organization, present products and services, and connect customer journeys to agreed back-office workflows.',
);
y = cardGrid([
  { title: 'Websites and portals', body: 'Build a responsive home for your organization, customer information, applications, learning resources, or member services.' },
  { title: 'Online stores', body: 'Display products, prices, stock information, ordering instructions, and delivery options across mobile and desktop.' },
  { title: 'Marketplace workflows', body: 'Explore how sellers, product listings, customers, orders, payment steps, and fulfillment could work together.' },
  { title: 'Digital promotion', body: 'Support online visibility with branded content, campaigns, search-friendly pages, and clear paths to contact or purchase.' },
], y);
y = sectionLabel('Possible connected journey', margin, y + 2);
y = bulletList([
  'A customer discovers a product or service and checks the relevant details.',
  'The customer makes an enquiry, request, booking, or order.',
  'Staff review the request, confirm availability, and update its progress.',
  'The organization communicates next steps and records the outcome.',
], margin, y, contentWidth);
callout(
  'Commerce integrations are project-specific',
  'Inventory, delivery, taxes, payment providers, marketplaces, and customer notifications require separate planning and may depend on external services.',
  249,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green },
);

y = startPage(
  '08  |  Sector solutions',
  'More systems for connected operations',
  'The same design approach can be adapted to other sectors and recurring workflows, subject to discovery and an agreed scope.',
);
y = cardGrid([
  { title: 'Transport and logistics', body: 'Plan booking requests, routes, assignments, delivery milestones, customer updates, and operational summaries.' },
  { title: 'Booking and appointments', body: 'Collect requests, manage schedules, assign staff or resources, and communicate confirmations or changes.' },
  { title: 'Training and learner portals', body: 'Organize registration, learning resources, attendance, assessments, announcements, and completion records.' },
  { title: 'Customer and member services', body: 'Provide self-service information, requests, messages, profiles, and follow-up for communities or organizations.' },
  { title: 'AI assistants and automation', body: 'Explore guided answers or automate suitable repeatable tasks after reviewing accuracy, permissions, and human oversight.' },
  { title: 'Custom workflows', body: 'Digitize an agreed process that is currently repeated through paper forms, messages, or disconnected spreadsheets.' },
], y);
callout(
  'One system does not have to do everything',
  'A well-scoped solution can connect selected modules while keeping responsibilities clear for users and administrators.',
  249,
);

y = startPage(
  '09  |  Quality and next steps',
  'Build with care. Grow with confidence.',
  'A useful digital product needs more than screens. It needs sensible access, reliable data practices, testing, and a plan for what happens after launch.',
);
y = cardGrid([
  { title: 'Access and privacy', body: 'Plan roles, permissions, data collection, retention, and administrative oversight around the information involved.' },
  { title: 'Testing and usability', body: 'Review important user journeys, error handling, device layouts, and acceptance criteria before launch.' },
  { title: 'Hosting and continuity', body: 'Agree on the hosting environment, backups, domain and account ownership, maintenance, and recovery responsibilities.' },
  { title: 'Training and support', body: 'Help users understand the agreed workflows and define a practical channel for support and future improvements.' },
], y);
y = sectionLabel('How to start a conversation', margin, y + 2);
y = bulletList([
  'Describe the challenge and who is affected.',
  'Explain how the work is handled today and what should improve.',
  'List the key users, information, and tools that may need to connect.',
  'Agree on a focused first phase, success measures, responsibilities, and next steps.',
], margin, y, contentWidth);
callout(
  'A note about this guide',
  'This guide describes solution areas ILPHOTEX can discuss and scope. Examples are illustrative, not a claim that every module, integration, or named product is currently live. Features, delivery, hosting, providers, costs, and support are confirmed for each project before work begins.',
  249,
  { background: '#FFF8EA', border: '#F0D8A5', titleColor: '#9A5A00', bodySize: 7.8 },
);

for (let page = 2; page <= pdf.getNumberOfPages(); page += 1) {
  pdf.setPage(page);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  textColor(colors.blue);
  pdf.text(`PAGE ${String(page - 1).padStart(2, '0')}`, pageWidth - margin, 288, { align: 'right' });
}

const pdfPath = path.join(documentsDirectory, 'ilphotex-company-solutions-guide.pdf');
await writeFile(pdfPath, Buffer.from(pdf.output('arraybuffer')));

const coverSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800" role="img" aria-labelledby="title description">
  <title id="title">ILPHOTEX LTD Company Solutions Guide</title>
  <desc id="description">A guide to ILPHOTEX digital solutions for education, business, payments, mobile apps, and operations.</desc>
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#10244A"/>
      <stop offset="1" stop-color="#1554A6"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#41BFE8"/>
      <stop offset="1" stop-color="#1554A6"/>
    </linearGradient>
  </defs>
  <rect width="600" height="800" fill="#F2F6FB"/>
  <rect x="28" y="24" width="544" height="752" rx="26" fill="url(#background)"/>
  <circle cx="536" cy="128" r="152" fill="#41BFE8" opacity=".14"/>
  <circle cx="76" cy="720" r="172" fill="#FFFFFF" opacity=".06"/>
  <path d="M28 544c130-55 208 20 326-48 83-47 132-93 218-89v369H28z" fill="#FFFFFF" opacity=".08"/>
  <rect x="82" y="64" width="436" height="166" rx="18" fill="#FFFFFF"/>
  <image href="${logoData}" x="196" y="46" width="208" height="208" preserveAspectRatio="xMidYMid meet"/>
  <text x="82" y="300" fill="#79D6F1" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3">COMPANY PROFILE</text>
  <text x="82" y="368" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="44" font-weight="700">DIGITAL</text>
  <text x="82" y="422" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="44" font-weight="700">SOLUTIONS</text>
  <text x="82" y="470" fill="#D6E8FA" font-family="Arial, sans-serif" font-size="19">Systems that move work forward</text>
  <line x1="82" y1="510" x2="518" y2="510" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="2"/>
  <text x="82" y="555" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="17" font-weight="700">EDUCATION  •  BUSINESS  •  PAYMENTS</text>
  <text x="82" y="586" fill="#D6E8FA" font-family="Arial, sans-serif" font-size="17">MOBILE APPS  •  COMMERCE  •  MORE</text>
  <rect x="82" y="644" width="436" height="2" rx="1" fill="url(#accent)"/>
  <text x="82" y="699" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="2">INNOVATE  •  CONNECT  •  GROW</text>
  <text x="82" y="733" fill="#D6E8FA" font-family="Arial, sans-serif" font-size="13">ILPHOTEX LTD</text>
</svg>`;
await writeFile(path.join(documentsDirectory, 'ilphotex-company-solutions-guide-cover.svg'), coverSvg, 'utf8');

console.log(`Generated ${pdfPath} (${pdf.getNumberOfPages()} pages) and its cover.`);
