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
  gold: '#F3B63F',
  ink: '#1C2C45',
  muted: '#60718A',
  pale: '#F2F6FB',
  border: '#DDE6F0',
  white: '#FFFFFF',
};

const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
pdf.setProperties({
  title: 'ILPHOTEX Academy Academic Services Charter',
  subject: 'Learning programs, admissions, assessment, learner support, and service standards',
  author: 'ILPHOTEX Academy',
  creator: 'ILPHOTEX Academy',
  keywords: 'ILPHOTEX Academy, academic services, technology, business, internship, learners',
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

function academyMark(x, y, size) {
  fill(colors.blue);
  pdf.roundedRect(x, y, size, size, 2.2, 2.2, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(size * 0.27);
  textColor(colors.white);
  pdf.text('ILPH', x + size / 2, y + size * 0.46, { align: 'center' });
  pdf.setFontSize(size * 0.105);
  pdf.text('ACADEMY', x + size / 2, y + size * 0.69, { align: 'center' });
}

function addBrandHeader() {
  fill(colors.navy);
  pdf.rect(0, 0, pageWidth, 3, 'F');
  academyMark(margin, 8, 21);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  textColor(colors.navy);
  pdf.text('ILPHOTEX ACADEMY', margin + 27, 16);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  textColor(colors.muted);
  pdf.text('ILPH ACADEMY  |  ACADEMIC SERVICES CHARTER', margin + 27, 22);
  stroke(colors.border);
  pdf.setLineWidth(0.35);
  pdf.line(margin, 34, pageWidth - margin, 34);
}

function addPageFooter(pageNumber) {
  const stripeY = 270;
  const segmentWidth = pageWidth / 3;
  fill(colors.blue);
  pdf.rect(0, stripeY, segmentWidth, 2, 'F');
  fill('#FFC928');
  pdf.rect(segmentWidth, stripeY, segmentWidth, 2, 'F');
  fill('#37B54A');
  pdf.rect(segmentWidth * 2, stripeY, pageWidth - segmentWidth * 2, 2, 'F');

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  textColor(colors.muted);
  pdf.text(`PAGE ${String(pageNumber).padStart(2, '0')}`, pageWidth - margin, 266, { align: 'right' });

  const groupWidth = 47;
  const startX = (pageWidth - groupWidth * 4) / 2;
  for (let index = 0; index < 4; index += 1) {
    const x = startX + index * groupWidth;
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

function sectionLabel(label, x, y, width = contentWidth) {
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10.5);
  textColor(colors.navy);
  const lines = pdf.splitTextToSize(label, width);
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

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(17);
  textColor(colors.white);
  pdf.text('ILPHOTEX ACADEMY', pageWidth / 2, 28, { align: 'center' });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  textColor('#D6E8FA');
  pdf.text('PRACTICAL LEARNING. REAL-WORLD SKILLS.', pageWidth / 2, 36, { align: 'center' });

  fill(colors.white);
  pdf.roundedRect(82, 47, 46, 46, 4, 4, 'F');
  pdf.addImage(logoData, 'JPEG', 84, 49, 42, 42);
  fill(colors.cyan);
  pdf.roundedRect(78, 101, 54, 13, 6.5, 6.5, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  textColor(colors.navy);
  pdf.text('ILPH ACADEMY', 105, 109.5, { align: 'center' });

  stroke('#6D91BF');
  pdf.line(17, 127, 193, 127);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(25);
  textColor(colors.white);
  pdf.text('ACADEMIC', pageWidth / 2, 157, { align: 'center' });
  pdf.text('SERVICES CHARTER', pageWidth / 2, 170, { align: 'center' });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  textColor('#D6E8FA');
  pdf.text(
    pdf.splitTextToSize('A clear guide to learning programs, admissions, learner support, and the standards we work toward.', 158),
    pageWidth / 2,
    185,
    { align: 'center' },
  );

  fill('#18345F');
  stroke('#41648F');
  pdf.roundedRect(17, 220, 176, 34, 4, 4, 'FD');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  textColor(colors.white);
  pdf.text('TECHNOLOGY  |  BUSINESS  |  INTERNSHIPS', pageWidth / 2, 234, { align: 'center' });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  textColor('#D6E8FA');
  pdf.text('ILPHOTEX LTD  |  INNOVATE. CONNECT. GROW.', pageWidth / 2, 245, { align: 'center' });
}

coverPage();

let y = startPage(
  '01  |  Our charter',
  'A shared commitment to meaningful learning',
  'This charter explains what learners can expect from ILPHOTEX Academy and what the Academy asks of every learner.',
);
y = paragraph(
  'ILPHOTEX Academy is a learning initiative of ILPHOTEX focused on practical technology and business skills. We aim to make learning relevant, respectful, and connected to real projects and professional pathways.',
  margin,
  y,
  contentWidth,
  { size: 9, leading: 4.7 },
) + 5;
y = sectionLabel('What this charter covers', margin, y);
y = cardGrid([
  { title: 'Learning offer', body: 'The subject areas, learning approaches, and practical activities that may be available.' },
  { title: 'Learner journey', body: 'Application, admission review, participation, assessment, and next-step information.' },
  { title: 'Support and respect', body: 'The standards for inclusion, conduct, information handling, and raising a concern.' },
  { title: 'Clear course terms', body: 'Program-specific dates, fees, eligibility, and completion requirements are shared before enrollment.' },
], y);
y = callout(
  'How to use this charter',
  'This charter describes service commitments and general expectations. The current program notice or learner offer takes precedence for course dates, fees, scholarships, delivery mode, and any program-specific requirements.',
  y + 2,
);
finishPage(y, 'charter overview');

y = startPage(
  '02  |  Purpose and principles',
  'Learning that builds confidence and capability',
  'Our purpose is to help learners develop practical digital, technology, and business skills for continued learning and productive work.',
);
y = paragraph(
  'We work toward a learning environment where people can explore ideas, practice with relevant tools, solve problems, and build evidence of what they can do. Programs are designed to connect foundational knowledge with guided application.',
  margin,
  y,
  contentWidth,
  { size: 9, leading: 4.7 },
) + 5;
y = cardGrid([
  { title: 'Learner first', body: 'Explain requirements clearly, treat questions seriously, and support progress with useful guidance.', accent: colors.cyan },
  { title: 'Integrity', body: 'Use honest assessment, responsible technology practices, and transparent communication.', accent: colors.green },
  { title: 'Quality', body: 'Keep learning practical, organized, and aligned with the published course outcomes.', accent: colors.gold },
  { title: 'Inclusion', body: 'Promote respectful participation and welcome learners from different backgrounds.', accent: colors.blue },
  { title: 'Collaboration', body: 'Encourage teamwork, constructive feedback, and learning from peers and mentors.', accent: colors.cyan },
  { title: 'Growth mindset', body: 'Value curiosity, reflection, persistence, and improvement through practice.', accent: colors.green },
], y);
y = callout(
  'Our promise',
  'We will communicate the learning offer honestly, make expectations understandable, and provide a respectful route for questions or concerns.',
  y + 2,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green },
);
finishPage(y, 'purpose and principles');

y = startPage(
  '03  |  Technology pathways',
  'Build practical technology skills',
  'Technology learning areas may be offered as standalone courses, guided projects, or parts of a broader learning program.',
);
y = cardGrid([
  { title: 'Web and software development', body: 'Programming foundations, HTML, CSS, JavaScript, databases, and modern application frameworks.' },
  { title: 'Mobile applications', body: 'Mobile product planning, interface design, application development, testing, and release concepts.' },
  { title: 'Data and artificial intelligence', body: 'Data literacy, analysis foundations, responsible AI concepts, and practical problem-solving.' },
  { title: 'Cybersecurity foundations', body: 'Digital safety, basic security principles, risk awareness, and responsible protection of systems and information.' },
  { title: 'Networking and cloud', body: 'Network fundamentals, routing concepts, cloud services, and system administration foundations.' },
  { title: 'Web tools and digital presence', body: 'WordPress, website management, social media tools, and content publishing practices.' },
], y);
y = callout(
  'Course availability',
  'The Academy publishes the current courses, prerequisites, duration, delivery format, and learning outcomes for each intake. A topic listed here is not a guarantee that a class is open at every time.',
  y + 2,
  { background: '#FFF8EA', border: '#F0D8A5', titleColor: '#9A5A00' },
);
finishPage(y, 'technology pathways');

y = startPage(
  '04  |  Business pathways',
  'Connect business thinking with technology',
  'Business learning helps learners understand how digital tools, planning, and responsible practices can solve organizational challenges.',
);
y = cardGrid([
  { title: 'Digital marketing and e-commerce', body: 'Online audience development, content planning, digital storefronts, and customer journeys.' },
  { title: 'Business process automation', body: 'Identify repeatable tasks, map workflows, and explore appropriate digital automation.' },
  { title: 'Project management', body: 'Scope, plan, coordinate, communicate, and review technology and business projects.' },
  { title: 'Financial technology', body: 'Explore digital payment concepts, financial technology, and responsible service design.' },
  { title: 'Business compliance', body: 'Understand why organizations use clear processes, documentation, and responsible operating practices.' },
  { title: 'Entrepreneurship and startups', body: 'Develop ideas, understand customers, test assumptions, and plan early-stage ventures.' },
], y);
y = paragraph(
  'Where possible, learners apply these ideas through exercises, case studies, group work, or a portfolio project. Specific activities depend on the selected course and the resources available for that intake.',
  margin,
  y + 2,
  contentWidth,
  { size: 8.7, leading: 4.5 },
);
finishPage(y, 'business pathways');

y = startPage(
  '05  |  Applying and admission',
  'A clear path from application to enrollment',
  'Applicants should review the current course notice and submit complete, accurate information through the official Academy application page.',
);
y = cardGrid([
  { title: '1. Choose a program', body: 'Review the course purpose, prerequisites, dates, delivery method, and published terms.' },
  { title: '2. Submit an application', body: 'Complete the official online form and provide the information requested for the selected program.' },
  { title: '3. Follow your status', body: 'Use the Academy portal to see whether an application is pending, approved, or not approved.' },
  { title: '4. Confirm next steps', body: 'If approved, follow the Academy team instructions about enrollment, schedule, and preparation.' },
], y);
y = sectionLabel('General preparation guidance', margin, y + 2);
y = bulletList([
  'General entry guidance is for applicants aged 16 or older, with a secondary-school education or equivalent and basic computer skills.',
  'A specific course may set different or additional requirements; check its current notice before applying.',
  'Internship participation generally requires completion of at least one core course and depends on the available placement.',
  'An application is not a confirmed place until the Academy communicates its decision and any required next steps.',
], margin, y, contentWidth, { size: 8.1 });
y = callout(
  'Keep your account safe',
  'Use a private password, do not share sign-in details, and contact the Academy through the official website if you have trouble accessing your account.',
  y + 1,
  { bodySize: 7.7 },
);
finishPage(y, 'application process');

y = startPage(
  '06  |  Learning and assessment',
  'Learn by understanding, practice, and feedback',
  'Each course notice or instructor explains its schedule, learning activities, assessment approach, and completion requirements.',
);
y = cardGrid([
  { title: 'Structured learning', body: 'Lessons and practice activities follow the goals and sequence published for the course.' },
  { title: 'Hands-on practice', body: 'Exercises and projects help learners apply concepts and build practical experience.' },
  { title: 'Fair assessment', body: 'Assessment criteria and important deadlines are communicated for the relevant program.' },
  { title: 'Useful feedback', body: 'Learners can ask questions and use feedback to identify progress and areas to strengthen.' },
], y);
y = sectionLabel('Learner responsibilities', margin, y + 2);
y = bulletList([
  'Attend or participate as required by the course plan, and communicate promptly when an issue affects participation.',
  'Complete work honestly, acknowledge sources, and follow instructions for individual and group assignments.',
  'Respect other learners, instructors, equipment, and shared digital spaces.',
  'Ask for clarification when instructions, assessment criteria, or feedback are unclear.',
], margin, y, contentWidth, { size: 8.1 });
y = callout(
  'Completion and certificates',
  'Where a course offers a certificate or other completion record, the program notice will state the conditions for receiving it. Enrollment alone does not guarantee completion or certification.',
  y + 1,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green, bodySize: 7.7 },
);
finishPage(y, 'learning and assessment');

y = startPage(
  '07  |  Learner rights and conduct',
  'A respectful learning community',
  'Every learner and team member helps create a safe, constructive, and professional environment.',
);
y = cardGrid([
  { title: 'You can expect', body: 'Clear program information, respectful treatment, a fair explanation of expectations, and a way to ask questions.' },
  { title: 'You are responsible for', body: 'Honest participation, respectful communication, care for learning resources, and following course instructions.' },
  { title: 'Academic integrity', body: 'Submit your own work, cite sources, and use AI or other tools only as permitted by the assignment.' },
  { title: 'Professional conduct', body: 'Do not harass, discriminate against, threaten, or disrupt other people in person or online.' },
], y);
y = sectionLabel('When expectations are not met', margin, y + 2);
y = paragraph(
  'Concerns about conduct, unfair treatment, or a learning decision should be raised through the Academy contact route. The Academy will review the information and explain the next steps. Serious or repeated breaches may lead to restrictions on participation, subject to the applicable program rules.',
  margin,
  y,
  contentWidth,
  { size: 8.5, leading: 4.4 },
) + 4;
y = callout(
  'Raise concerns early',
  'Share what happened, when it happened, and what outcome you are seeking. Do not include passwords or unnecessary sensitive personal information.',
  y,
  { background: '#FFF8EA', border: '#F0D8A5', titleColor: '#9A5A00' },
);
finishPage(y, 'learner rights and conduct');

y = startPage(
  '08  |  Inclusion, safety, and privacy',
  'Support participation and protect information',
  'The Academy aims to make learning welcoming and to handle learner information carefully.',
);
y = cardGrid([
  { title: 'Inclusive participation', body: 'Learners should be treated fairly and respectfully regardless of background or personal circumstances.' },
  { title: 'Access needs', body: 'Tell the Academy team about an access or learning support need as early as possible so options can be discussed.' },
  { title: 'Safety and wellbeing', body: 'Report harassment, unsafe behavior, or a wellbeing concern through the official contact route.' },
  { title: 'Information care', body: 'Application and learning information should be accessed only for appropriate Academy purposes.' },
], y);
y = sectionLabel('Protect your information', margin, y + 2);
y = bulletList([
  'Keep your password private and sign out of shared devices.',
  'Share personal information only through official Academy channels.',
  'Ask the Academy to review information that you believe is inaccurate.',
  'The Academy may need to share limited information with authorized staff to provide a program or address a concern.',
], margin, y, contentWidth, { size: 8.1 });
y = callout(
  'Need support?',
  'Use the ILPHOTEX website contact page to reach the Academy team. Share only the details needed to understand your request.',
  y + 1,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green },
);
finishPage(y, 'inclusion and privacy');

y = startPage(
  '09  |  Internships and progression',
  'Turn learning into practical experience',
  'Internships and project work can help learners apply skills, build confidence, and prepare for future opportunities.',
);
y = cardGrid([
  { title: 'Build a portfolio', body: 'Keep suitable examples of your work and describe the problem, your contribution, and what you learned.' },
  { title: 'Meet prerequisites', body: 'Internship eligibility generally requires completion of at least one core course.' },
  { title: 'Prepare professionally', body: 'Practice communication, collaboration, punctuality, feedback, and responsible handling of work.' },
  { title: 'Explore next steps', body: 'Use projects, mentorship where available, and continued learning to identify a suitable career direction.' },
], y);
y = paragraph(
  'Internship opportunities depend on the program, eligibility, available placements, and the Academy\'s current arrangements. Completing a course or internship does not guarantee a job, paid placement, or a particular career outcome.',
  margin,
  y + 3,
  contentWidth,
  { size: 8.7, leading: 4.5 },
) + 4;
y = callout(
  'Keep learning',
  'Technology changes quickly. Learners are encouraged to keep practicing, update their portfolios, and seek feedback beyond the end of a course.',
  y,
);
finishPage(y, 'internships and progression');

y = startPage(
  '10  |  Service, communication, and review',
  'Know where to get accurate information',
  'Program details can change between intakes. Always use the current course notice and direct Academy communication for decisions.',
);
y = cardGrid([
  { title: 'Program terms', body: 'Dates, delivery mode, fees, scholarships, eligibility, and completion criteria are published for each program.' },
  { title: 'Applications', body: 'Apply through the Academy page and use the learner portal to follow your application status.' },
  { title: 'Questions and complaints', body: 'Contact the Academy through the official ILPHOTEX website contact page and describe your request clearly.' },
  { title: 'Updates', body: 'The Academy may revise this charter as services evolve. The latest published version is the reference copy.' },
], y);
y = sectionLabel('Important distinctions', margin, y + 2);
y = bulletList([
  'This charter explains general service commitments; it is not a course offer, employment contract, or guarantee of admission.',
  'The current program notice and individual communication provide the applicable course-specific details.',
  'Do not rely on outdated copies when current information is available from the official website or Academy team.',
], margin, y, contentWidth, { size: 8.1 });
y = callout(
  'Contact ILPHOTEX Academy',
  'Visit ilphotex.co.rw and use the Contact page or the Academy application portal for current information, application support, and questions.',
  y + 1,
  { background: '#F2F8F6', border: '#D2E8DF', titleColor: colors.green, bodySize: 7.8 },
);
finishPage(y, 'service and contact');

for (let page = 2; page <= pdf.getNumberOfPages(); page += 1) {
  pdf.setPage(page);
  addPageFooter(page - 1);
}

await writeFile(
  path.join(documentsDirectory, 'ilphotex-academy-academic-services-charter.pdf'),
  Buffer.from(pdf.output('arraybuffer')),
);

const coverSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800" role="img" aria-labelledby="title description">
  <title id="title">ILPHOTEX Academy Academic Services Charter</title>
  <desc id="description">A guide to ILPHOTEX Academy learning programs, admissions, learner support, assessment, and internships.</desc>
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
  <text x="300" y="78" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="27" font-weight="700" letter-spacing="2" text-anchor="middle">ILPHOTEX ACADEMY</text>
  <rect x="196" y="105" width="208" height="165" rx="18" fill="#FFFFFF"/>
  <image href="${logoData}" x="212" y="106" width="176" height="160" preserveAspectRatio="xMidYMid meet"/>
  <rect x="224" y="286" width="152" height="42" rx="21" fill="#41BFE8"/>
  <text x="300" y="313" fill="#10244A" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2" text-anchor="middle">ILPH ACADEMY</text>
  <path d="M82 354h436" stroke="#6D91BF" stroke-width="2"/>
  <text x="82" y="425" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="2">ACADEMIC</text>
  <text x="82" y="470" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="2">SERVICES CHARTER</text>
  <text x="82" y="520" fill="#D6E8FA" font-family="Arial, sans-serif" font-size="17">Learning programs • learner support • internships</text>
  <rect x="82" y="650" width="436" height="3" rx="1.5" fill="url(#accent)"/>
  <text x="82" y="705" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="2">ILPHOTEX LTD</text>
  <text x="82" y="737" fill="#D6E8FA" font-family="Arial, sans-serif" font-size="13">Innovate  •  Connect  •  Grow</text>
</svg>`;

await writeFile(
  path.join(documentsDirectory, 'ilphotex-academy-academic-services-charter-cover.svg'),
  coverSvg,
  'utf8',
);
