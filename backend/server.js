import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';
import { parsePhoneNumberFromString } from 'libphonenumber-js/max';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const port = process.env.PORT || 4000;
const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || 'santhoseraj37@gmail.com';
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const vercelProjectHostPattern = /^ssrportfolio[\w-]*\.vercel\.app$/i;

function isAllowedOrigin(origin) {
  if (!origin || allowedOrigins.includes(origin)) {
    return true;
  }

  try {
    const { hostname, protocol } = new URL(origin);
    return protocol === 'https:' && vercelProjectHostPattern.test(hostname);
  } catch {
    return false;
  }
}

app.use(
  cors({
    origin(origin, callback) {
      return callback(null, isAllowedOrigin(origin));
    },
  }),
);
app.use(express.json({ limit: '20kb' }));

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidMobileNumber(phoneNumber, countryCode) {
  const parsedPhoneNumber = parsePhoneNumberFromString(phoneNumber, countryCode);
  const phoneType = parsedPhoneNumber?.getType();
  return Boolean(
    parsedPhoneNumber?.isValid() &&
      (phoneType === 'MOBILE' || phoneType === 'FIXED_LINE_OR_MOBILE' || phoneType === undefined),
  );
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .replace(/\n/g, '<br>');
}

app.get('/api/health', (request, response) => {
  response.json({ ok: true });
});

app.post('/api/contact', async (request, response) => {
  const name = String(request.body.name || '').trim();
  const email = String(request.body.email || '').trim();
  const projectType = String(request.body.projectType || '').trim();
  const countryCode = String(request.body.countryCode || '').trim();
  const dialCode = String(request.body.dialCode || '').trim();
  const phoneNumber = String(request.body.phoneNumber || '').trim();
  const message = String(request.body.message || '').trim();

  if (!name || !email || !projectType || !phoneNumber) {
    return response.status(400).json({ message: 'Name, email, project type, and mobile number are required.' });
  }

  if (!isValidEmail(email)) {
    return response.status(400).json({ message: 'Please enter a valid email address.' });
  }

  if (!isValidMobileNumber(phoneNumber, countryCode)) {
    return response.status(400).json({ message: 'Please enter a valid mobile number.' });
  }

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return response.status(500).json({ message: 'Email service is not configured yet.' });
  }

  try {
    const transporter = createTransporter();
    const fullPhoneNumber = `${dialCode} ${phoneNumber}`.trim();

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `Project enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project Type: ${projectType}`,
        `Phone: ${fullPhoneNumber}`,
        '',
        'Message:',
        message || 'No message entered.',
      ].join('\n'),
      html: `
        <h2>New Portfolio Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(fullPhoneNumber)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message || 'No message entered.')}</p>
      `,
    });

    return response.json({ message: 'Enquiry sent successfully.' });
  } catch (error) {
    console.error('Mail send failed:', error.message);
    return response.status(500).json({ message: 'Email sending failed. Please check backend SMTP settings.' });
  }
});

app.listen(port, () => {
  console.log(`Contact backend running on http://localhost:${port}`);
});
