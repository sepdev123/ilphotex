import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const smtpConfigured = process.env.SMTP_USER && process.env.SMTP_PASS && !process.env.SMTP_USER.includes('your-email');
const transporter = smtpConfigured ? nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
}) : null;

export const sendTransportBookingEmail = async ({ email, name, bookingNumber }) => {
  if (!transporter) {
    console.warn(`Transport email skipped: configure SMTP settings for ${email}`);
    return false;
  }
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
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
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: email,
    subject: `ILPHOTEX LTD transport price - ${bookingNumber}`,
    text: `Murakoze gukorana na ILPHOTEX LTD, ${name || 'mukiriya mwiza'}. Igiciro cya transport kuri booking ${bookingNumber} ni ${Number(amount).toLocaleString()} RWF. Injira muri system urebe details kandi ukande Allow connect niba wemeye kuvugana na team yacu.`,
  });
  return true;
};

export default transporter;
