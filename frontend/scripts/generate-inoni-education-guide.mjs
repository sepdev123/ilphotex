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
  green: '#17866B',
  ink: '#1C2C45',
  muted: '#60718A',
  pale: '#F2F6FB',
  border: '#DDE6F0',
  white: '#FFFFFF',
};

const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
pdf.setProperties({
  title: 'INONI School Management System - Launch Overview',
  subject: 'School management, finance, SDMS connection, portals, and bank payments',
  author: 'ILPHOTEX LTD',
  creator: 'ILPHOTEX LTD',
  keywords: 'INONI, ILPHOTEX, school management, SDMS, finance, bank payments',
});

const pageWidth = 210;
const pageHeight = 297;
const margin = 17;
const contentWidth = pageWidth - margin * 2;

function rgb(hex) {
  const value = hex.slice(1);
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
  pdf.text('INONI SCHOOL MANAGEMENT SYSTEM', margin + 26, 22);
  stroke(colors.border);
  pdf.setLineWidth(0.35);
  pdf.line(margin, 34, pageWidth - margin, 34);
}

function addPageFooter(pageNumber) {
  const stripeY = 270;
  const stripeHeight = 2;
  const segmentWidth = pageWidth / 3;
  fill(colors.blue);
  pdf.rect(0, stripeY, segmentWidth, stripeHeight, 'F');
  fill('#FFC928');
  pdf.rect(segmentWidth, stripeY, segmentWidth, stripeHeight, 'F');
  fill('#37B54A');
  pdf.rect(segmentWidth * 2, stripeY, pageWidth - segmentWidth * 2, stripeHeight, 'F');

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  textColor(colors.muted);
  pdf.text(`PAGE ${String(pageNumber).padStart(2, '0')}`, pageWidth - margin, 266, { align: 'right' });

  const groupWidth = 47;
  const startX = (pageWidth - groupWidth * 4) / 2;
  for (let index = 0; index < 4; index += 1) {
    const x = startX + index * groupWidth;
    fill(colors.white);
    pdf.addImage(logoData, 'JPEG', x, 275, 9, 9);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(5.3);
    textColor(colors.blue);
    pdf.text('ILPHOTEX LTD', x + 10, 279);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(3.7);
    textColor(colors.muted);
    pdf.text('INNOVATE. CONNECT. GROW.', x + 10, 283);
  }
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
  pdf.setFontSize(20);
  textColor(colors.navy);
  const titleLines = pdf.splitTextToSize(title, contentWidth);
  pdf.text(titleLines, margin, y);
  y += titleLines.length * 8 + 2;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  textColor(colors.muted);
  const subtitleLines = pdf.splitTextToSize(subtitle, contentWidth);
  pdf.text(subtitleLines, margin, y);
  return y + subtitleLines.length * 4.7 + 5;
}

function paragraph(text, x, y, width, options = {}) {
  const size = options.size ?? 8.8;
  const leading = options.leading ?? 4.5;
  pdf.setFont('helvetica', options.bold ? 'bold' : 'normal');
  pdf.setFontSize(size);
  textColor(options.color ?? colors.ink);
  const lines = pdf.splitTextToSize(text, width);
  pdf.text(lines, x, y, { lineHeightFactor: 1.24 });
  return y + lines.length * leading;
}

function sectionLabel(label, x, y) {
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10.5);
  textColor(colors.navy);
  const lines = pdf.splitTextToSize(label, contentWidth);
  pdf.text(lines, x, y);
  return y + lines.length * 5 + 2;
}

function bulletList(items, x, y, width, options = {}) {
  const size = options.size ?? 8.3;
  for (const item of items) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(size);
    const lines = pdf.splitTextToSize(item, width - 5);
    fill(options.bulletColor ?? colors.cyan);
    pdf.circle(x + 1.1, y - 1, 0.9, 'F');
    textColor(options.color ?? colors.ink);
    pdf.text(lines, x + 5, y, { lineHeightFactor: 1.22 });
    y += lines.length * 4.2 + 1.3;
  }
  return y;
}

function card(x, y, width, title, body, options = {}) {
  const pad = 4.5;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.8);
  const titleLines = pdf.splitTextToSize(title, width - pad * 2 - 2);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.8);
  const bodyLines = pdf.splitTextToSize(body, width - pad * 2);
  const height = pad + titleLines.length * 4.4 + 1.5 + bodyLines.length * 4 + pad;

  fill(options.background ?? colors.pale);
  stroke(options.border ?? colors.border);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(x, y, width, height, 2, 2, 'FD');
  fill(options.accent ?? colors.blue);
  pdf.roundedRect(x, y, 1.5, height, 0.6, 0.6, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.8);
  textColor(colors.navy);
  pdf.text(titleLines, x + pad, y + pad + 3);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.8);
  textColor(colors.ink);
  pdf.text(bodyLines, x + pad, y + pad + titleLines.length * 4.4 + 4.5, { lineHeightFactor: 1.2 });
  return height;
}

function cardGrid(items, y, columns = 2) {
  const gap = 5;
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
  const pad = 5;
  const bodySize = options.bodySize ?? 8;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(bodySize);
  const lines = pdf.splitTextToSize(body, contentWidth - pad * 2);
  const height = pad + 5 + lines.length * 4.1 + pad;
  fill(options.background ?? '#EAF4FC');
  stroke(options.border ?? '#C9DDED');
  pdf.roundedRect(margin, y, contentWidth, height, 2, 2, 'FD');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  textColor(options.titleColor ?? colors.blue);
  pdf.text(title, margin + pad, y + pad + 2.8);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(bodySize);
  textColor(colors.ink);
  pdf.text(lines, margin + pad, y + pad + 7, { lineHeightFactor: 1.2 });
  return y + height;
}

function finishPage(y, label) {
  if (y > 252) throw new Error(`${label} content reaches the footer (${y.toFixed(1)} mm).`);
}

function coverPage() {
  fill(colors.navy);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');
  fill(colors.blue);
  pdf.triangle(126, 0, pageWidth, 0, pageWidth, 105, 'F');
  fill('#1B3C6E');
  pdf.triangle(159, 0, pageWidth, 36, pageWidth, 170, 'F');
  fill(colors.cyan);
  pdf.triangle(0, 230, 0, pageHeight, 48, pageHeight, 'F');
  fill('#1B4E86');
  pdf.triangle(0, 265, 78, pageHeight, 0, pageHeight, 'F');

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
  pdf.line(17, 68, 193, 68);

  fill('#41BFE8');
  pdf.roundedRect(18, 83, 49, 10, 5, 5, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7);
  textColor(colors.navy);
  pdf.text('COMING SOON', 42.5, 89.5, { align: 'center' });
  pdf.setFontSize(34);
  textColor(colors.white);
  pdf.text('INONI', 17, 121);
  pdf.setFontSize(22);
  pdf.text('SCHOOL', 17, 140);
  pdf.text('MANAGEMENT', 17, 153);
  pdf.text('SYSTEM', 17, 166);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  textColor('#D6E8FA');
  pdf.text(pdf.splitTextToSize('School management, learning, finance, and communication - connected in one system.', 168), 18, 180);

  fill('#18345F');
  stroke('#41648F');
  pdf.roundedRect(17, 211, 176, 39, 4, 4, 'FD');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  textColor(colors.white);
  pdf.text('PARENTS  |  STUDENTS  |  TEACHERS  |  SCHOOL LEADERS', 24, 225);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  textColor('#D6E8FA');
  pdf.text('SDMS  |  FINANCE  |  BANK PAYMENTS', 24, 238);
}

coverPage();

let y = startPage(
  '01  |  Introducing INONI',
  'A more connected way to manage a school',
  'INONI is ILPHOTEX\'s school management system, designed to bring student information, learning, finance, and everyday school operations together.',
);
y = paragraph(
  'Instead of relying on scattered paper records and disconnected spreadsheets, a school can manage information in one place and give each person a portal suited to their role. INONI is being prepared for its upcoming launch.',
  margin,
  y,
  contentWidth,
  { size: 9, leading: 4.7 },
) + 6;
y = sectionLabel('What INONI is designed to support', margin, y);
y = cardGrid([
  { title: 'School information', body: 'Organize student, parent, teacher, class, subject, and school records in a shared system.' },
  { title: 'Learning and academics', body: 'Manage attendance, timetables, marks, exams, student reports, and academic communication.' },
  { title: 'School finance', body: 'Track school fees, receipts, payments, outstanding balances, and finance summaries.' },
  { title: 'School operations', body: 'Connect parents, students, teachers, school leadership, and other staff with role-appropriate information.' },
], y);
y = callout(
  'Free to use through ILPHOTEX education support',
  'INONI will be available without a subscription fee through ILPHOTEX education-support collaboration, helping improve education quality and make school information easier to manage.',
  y + 3,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green },
);
finishPage(y, 'INONI overview');

y = startPage(
  '02  |  User portals',
  'A portal for every school role',
  'Role-based portals help authorized users see the school information and tools relevant to their responsibilities.',
);
y = cardGrid([
  { title: 'Parents', body: 'View a child profile, attendance, timetable, marks, school fees, receipts, and school announcements.' },
  { title: 'Students', body: 'View classes, daily schedules, homework or assignments, results, and school messages.' },
  { title: 'Teachers', body: 'Manage assigned classes, attendance, marks, lesson schedules, and communication with school leadership.' },
  { title: 'DOS (Director of Studies)', body: 'Oversee academics, timetables, exam schedules, marks, and student performance reports.' },
  { title: 'Head Teacher', body: 'Review school operations, student and staff information, attendance, academic reports, and finance summaries.' },
  { title: 'Finance / Bursar', body: 'Manage school fees, payments, receipts, balances, income records, and finance reports.' },
  { title: 'School Admin and other staff', body: 'Set up accounts and staff roles; configure access and modules to suit the school.' },
], y);
y = callout(
  'Access follows each user role',
  'Parents and students only see information they are authorized to access. The school assigns account permissions according to each person responsibilities.',
  y + 2,
);
finishPage(y, 'INONI portals');

y = startPage(
  '03  |  Academics and students',
  'Follow each student learning journey',
  'INONI can organize student information from enrollment through the school year.',
);
y = cardGrid([
  { title: 'Enrollment and profiles', body: 'Record student details, class placement, parent or guardian information, and key school records.' },
  { title: 'Attendance', body: 'Record student attendance, review attendance status, and share approved updates with parents.' },
  { title: 'Timetables and classes', body: 'Organize classes, subjects, assigned teachers, and lesson schedules.' },
  { title: 'Exams and marks', body: 'Enter marks, follow student progress, and prepare academic reports.' },
  { title: 'Announcements and messages', body: 'Share school notices, schedules, and messages with parents, students, or teachers.' },
  { title: 'Leadership reports', body: 'Help school leaders review attendance, marks, learning progress, and school-approved indicators.' },
], y);
y = callout(
  'Configured for each school',
  'Classes, grading, calendars, and reports are configured to match the school\'s academic structure and approved INONI setup.',
  y + 2,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green },
);
finishPage(y, 'INONI academic');

y = startPage(
  '04  |  Finance management',
  'Manage school fees and finances',
  'The finance portal helps a school see what is due, what has been paid, what remains outstanding, and how its recorded finances stand.',
);
y = cardGrid([
  { title: 'School fees', body: 'Set fees by class and payment period, and track amounts due for each student.' },
  { title: 'Payments and receipts', body: 'Match a payment reference to a student, record its confirmation status, and issue a receipt.' },
  { title: 'Balances and follow-up', body: 'Review outstanding amounts and share appropriate account information with parents and staff.' },
  { title: 'Finance reports', body: 'Prepare summaries of recorded payments, balances, and income for school review.' },
], y);
y = sectionLabel('Example payment journey', margin, y + 2);
y = bulletList([
  'The school records the amount due and the payment deadline for a student.',
  'A parent or student chooses an approved way to pay school fees.',
  'INONI records the payment reference and status for the school to review.',
  'Receipts, balances, and reports update from confirmed payment information.',
], margin, y, contentWidth);
y = callout(
  'Bank payments',
  'INONI supports school-fee payments through all banks. Available payment channels and any transaction charges are set by each bank.',
  y + 1,
  { background: '#FFF8EA', border: '#F0D8A5', titleColor: '#9A5A00', bodySize: 7.8 },
);
finishPage(y, 'INONI finance');

y = startPage(
  '05  |  SDMS integration',
  'Connected to the Ministry of Education SDMS',
  'INONI was developed by ILPHOTEX and has an approved, active connection to the Ministry of Education School Data Management System (SDMS).',
);
y = paragraph(
  'SDMS is used to manage school information. The INONI connection is intended to align relevant school records with SDMS and reduce repeated data entry where the integration supports it.',
  margin,
  y,
  contentWidth,
  { size: 9, leading: 4.7 },
) + 8;
y = sectionLabel('Benefits of a connected workflow', margin, y);
y = cardGrid([
  { title: 'Aligned information', body: 'Relevant school details can be shared between INONI and SDMS within the approved integration scope.' },
  { title: 'Less repeated entry', body: 'The connection can reduce duplicate data entry and support consistency where the integration allows.' },
  { title: 'Clear responsibility', body: 'The school reviews entered information, and authorized staff approve records as required.' },
  { title: 'Respect for requirements', body: 'Information sharing, purpose, and access follow SDMS requirements and school policies.' },
], y);
y = callout(
  'Who developed INONI?',
  'INONI was developed by ILPHOTEX. The Ministry reference describes its approved connection to SDMS; it does not mean the Ministry developed INONI.',
  y + 3,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green },
);
finishPage(y, 'INONI SDMS');

y = startPage(
  '06  |  Information protection',
  'Manage access and protect school records',
  'Student, parent, and school information should be stored and shared according to user roles and school policies.',
);
y = cardGrid([
  { title: 'Role-based access', body: 'Parents, students, teachers, DOS, and school leaders receive accounts and permissions suited to their roles.' },
  { title: 'Purposeful information', body: 'The school determines which details are needed, who can view them, and how they are used.' },
  { title: 'Record review', body: 'Authorized staff review submitted information and correct inaccurate records.' },
  { title: 'Protected storage', body: 'INONI is designed to store school information in protected systems and limit access to authorized users.' },
], y);
y = sectionLabel('Responsibilities for schools and users', margin, y + 2);
y = bulletList([
  'Keep sign-in details private and change them when needed.',
  'Grant only the required permissions and remove access when a person changes roles.',
  'Correct inaccurate information and review school reports through approved processes.',
], margin, y, contentWidth);
y = callout(
  'Protecting information is a shared responsibility',
  'ILPHOTEX provides the system; schools and users must also protect accounts, follow policies, and share information only with authorized people.',
  y + 2,
);
finishPage(y, 'INONI data');

y = startPage(
  '07  |  Other school operations',
  'Support for more of the school day',
  'In addition to academics and finance, INONI can support other school workflows based on approved modules and each school\'s needs.',
);
y = cardGrid([
  { title: 'Staff and responsibilities', body: 'Organize staff details, assignments, schedules, and school-approved operational information.' },
  { title: 'Equipment and inventory', body: 'Track school supplies, items issued, remaining stock, and replenishment needs where the module is available.' },
  { title: 'Library and learning resources', body: 'Organize books or learning resources, borrowers, and expected return dates.' },
  { title: 'Transport and activities', body: 'Coordinate school transport, activities, or resource bookings according to school needs.' },
  { title: 'Communication and notices', body: 'Share approved information with parents, students, and staff through configured channels.' },
  { title: 'Reports and dashboards', body: 'Summarize attendance, academics, fees, and other indicators selected by school leadership.' },
], y);
y = callout(
  'Modules can vary by school',
  'Each school chooses its modules. Some workflows may need configuration or approval before they are available to all schools.',
  y + 2,
  { background: '#FFF8EA', border: '#F0D8A5', titleColor: '#9A5A00' },
);
finishPage(y, 'INONI operations');

y = startPage(
  '08  |  Getting started',
  'INONI is coming soon',
  'INONI is being prepared for schools. ILPHOTEX will announce the launch date and school onboarding process.',
);
y = cardGrid([
  { title: '1. School onboarding', body: 'The school provides its details and identifies the people who will manage INONI and their roles.' },
  { title: '2. Prepare school records', body: 'Organize student, teacher, class, and finance information needed for the school setup.' },
  { title: '3. Help users get started', body: 'Parents, students, teachers, and school leaders learn how to use the portal for their role.' },
  { title: '4. Ongoing assistance', body: 'The school reviews information, shares feedback, and requests support through the channels announced.' },
], y);
y = sectionLabel('What schools can expect', margin, y + 2);
y = bulletList([
  'One system for school information, academics, and finance.',
  'Portals for parents, students, teachers, DOS, Head Teacher, and other staff.',
  'An approved SDMS connection and school-fee payments through all banks.',
  'No INONI subscription fee through ILPHOTEX education-support collaboration.',
], margin, y, contentWidth);
y = callout(
  'Payment fees',
  'INONI use will be free. A bank or other payment provider may charge a transaction fee; any such fee is set by that provider and disclosed before payment.',
  y + 1,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green, bodySize: 7.8 },
);
finishPage(y, 'INONI rollout');

for (let page = 2; page <= pdf.getNumberOfPages(); page += 1) {
  pdf.setPage(page);
  addPageFooter(page - 1);
}

const pdfPath = path.join(documentsDirectory, 'inoni-school-management-system-guide.pdf');
await writeFile(pdfPath, Buffer.from(pdf.output('arraybuffer')));

const coverSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800" role="img" aria-labelledby="title description">
  <title id="title">INONI School Management System - Coming Soon</title>
  <desc id="description">ILPHOTEX school management platform for parents, students, teachers, school leadership, finance, SDMS, and bank payments.</desc>
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#10244A"/>
      <stop offset="1" stop-color="#1554A6"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#41BFE8"/>
      <stop offset="1" stop-color="#17866B"/>
    </linearGradient>
  </defs>
  <rect width="600" height="800" fill="#F2F6FB"/>
  <rect x="28" y="24" width="544" height="752" rx="26" fill="url(#background)"/>
  <circle cx="536" cy="128" r="152" fill="#41BFE8" opacity=".14"/>
  <circle cx="76" cy="720" r="172" fill="#FFFFFF" opacity=".06"/>
  <path d="M28 544c130-55 208 20 326-48 83-47 132-93 218-89v369H28z" fill="#FFFFFF" opacity=".08"/>
  <rect x="82" y="64" width="436" height="166" rx="18" fill="#FFFFFF"/>
  <image href="${logoData}" x="196" y="46" width="208" height="208" preserveAspectRatio="xMidYMid meet"/>
  <rect x="82" y="278" width="202" height="34" rx="17" fill="#41BFE8"/>
  <text x="183" y="301" fill="#10244A" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="2" text-anchor="middle">COMING SOON</text>
  <text x="82" y="390" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="78" font-weight="700">INONI</text>
  <text x="82" y="440" fill="#79D6F1" font-family="Arial, sans-serif" font-size="24" font-weight="700">SCHOOL MANAGEMENT</text>
  <text x="82" y="477" fill="#D6E8FA" font-family="Arial, sans-serif" font-size="20">School information in one place</text>
  <line x1="82" y1="520" x2="518" y2="520" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="2"/>
  <text x="82" y="567" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="17" font-weight="700">PARENTS  •  STUDENTS  •  TEACHERS</text>
  <text x="82" y="598" fill="#D6E8FA" font-family="Arial, sans-serif" font-size="16">SDMS  •  FINANCE  •  BANK PAYMENTS</text>
  <rect x="82" y="650" width="436" height="2" rx="1" fill="url(#accent)"/>
  <text x="82" y="706" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="2">ILPHOTEX LTD  •  INONI</text>
  <text x="82" y="737" fill="#D6E8FA" font-family="Arial, sans-serif" font-size="13">Innovate  •  Connect  •  Grow</text>
</svg>`;
await writeFile(path.join(documentsDirectory, 'inoni-school-management-system-cover.svg'), coverSvg, 'utf8');

console.log(`Generated ${pdfPath} (${pdf.getNumberOfPages()} pages) and its cover.`);
