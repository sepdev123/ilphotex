import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), '../.env') });

const smtpConfigured = Boolean(
  process.env.SMTP_HOST &&
  process.env.SMTP_USER &&
  (process.env.SMTP_PASSWORD || process.env.SMTP_PASS) &&
  !process.env.SMTP_USER.includes('your-email') &&
  !(process.env.SMTP_PASSWORD || process.env.SMTP_PASS).includes('your-app-password')
);
const smtpPassword = (process.env.SMTP_PASSWORD || process.env.SMTP_PASS)?.replace(/\s+/g, '');
const transporter = smtpConfigured ? nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: String(process.env.SMTP_SECURE).toLowerCase() === 'true' || Number(process.env.SMTP_PORT) === 465,
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
  auth: { user: process.env.SMTP_USER, pass: smtpPassword },
}) : null;

const brandLogoUrl = process.env.PUBLIC_LOGO_URL || process.env.BRAND_LOGO_URL || `${process.env.CLIENT_URL || 'http://localhost:5173'}/logo.jpg`;

const sendHtmlEmail = async ({ to, subject, html, text }) => {
  if (!transporter) {
    throw new Error('SMTP is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASSWORD in backend/.env.');
  }
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.EMAIL_FROM || process.env.SMTP_USER,
    to,
    subject,
    text,
    html,
  });
  return true;
};

export const verifyMailer = async () => {
  if (!transporter) return false;
  await transporter.verify();
  return true;
};

export const sendOtpEmail = ({ email, name, code, purpose }) => sendHtmlEmail({
  to: email,
  subject: purpose === 'login' ? 'Your ILPHOTEX login verification code' : 'Your ILPHOTEX password reset code',
  text: `Dear ${name || 'customer'}, your ILPHOTEX verification code is ${code}. It expires in 10 minutes.`,
  html: `<div style="font-family:Arial,sans-serif;background:#f1f5fb;padding:32px;color:#102341"><div style="max-width:560px;margin:auto;background:#fff;border-radius:18px;overflow:hidden;border-top:5px solid #00a1de"><div style="padding:24px;text-align:center;background:#102341"><img src="${brandLogoUrl}" alt="ILPHOTEX LTD" style="max-width:220px;height:64px;object-fit:contain"></div><div style="padding:32px"><h2>Dear ${name || 'customer'},</h2><p>Your ILPHOTEX verification code is:</p><div style="font-size:32px;font-weight:800;letter-spacing:8px;color:#155cbd;text-align:center;padding:18px;background:#f1f5fb;border-radius:12px">${code}</div><p>This code expires in 10 minutes. If you did not request it, you can ignore this email.</p></div></div></div>`,
});

export const sendRegistrationEmail = ({ email, name }) => sendHtmlEmail({
  to: email,
  subject: 'Welcome to ILPHOTEX LTD',
  text: `Dear ${name}, you have successfully registered. From now we get Quality services, reliable solutions, and professional support for Education, ICT, Transport, and Business.`,
  html: `<div style="font-family:Arial,sans-serif;background:#f1f5fb;padding:32px;color:#102341"><div style="max-width:560px;margin:auto;background:#fff;border-radius:18px;overflow:hidden;border-top:5px solid #00a1de"><div style="padding:24px;text-align:center;background:#102341"><img src="${brandLogoUrl}" alt="ILPHOTEX LTD" style="max-width:220px;height:64px;object-fit:contain"></div><div style="padding:32px"><h2>Dear ${name},</h2><p style="font-size:18px;font-weight:700;color:#155cbd">You have successfully registered.</p><p>From now we get:</p><p><strong>Innovate • Connect • Grow.</strong></p><p>Quality services, reliable solutions, and professional support for Education, ICT, Transport, and Business.</p><a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/login" style="display:inline-block;background:#155cbd;color:#fff;text-decoration:none;padding:14px 24px;border-radius:10px;font-weight:700">Login</a></div></div></div>`,
});

export const sendTransportBookingEmail = async ({ email, name, bookingNumber }) => {
  if (!transporter) {
    console.warn(`Transport email skipped: configure SMTP settings for ${email}`);
    return false;
  }
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: email,
    subject: 'ILPHOTEX LTD transport booking received',
    text: `Murakoze gukorana na ILPHOTEX LTD muri Transport, ${name || 'mukiriya mwiza'}. Booking ${bookingNumber} yakiriwe. Muzahabwa ibiciro n’amakuru akurikira kuri email yanyu na team yacu.`,
  });
  return true;
};

export const sendTransportPriceEmail = async ({ email, name, bookingNumber, amount }) => {
  if (!transporter) {
    console.warn(`Transport price email skipped: configure SMTP settings for ${email}`);
    return false;
  }
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: email,
    subject: `ILPHOTEX LTD transport price - ${bookingNumber}`,
    text: `Murakoze gukorana na ILPHOTEX LTD, ${name || 'mukiriya mwiza'}. Igiciro cya transport kuri booking ${bookingNumber} ni ${Number(amount).toLocaleString()} RWF. Injira muri system urebe details kandi ukande Allow connect niba wemeye kuvugana na team yacu.`,
  });
  return true;
};

export default transporter;
