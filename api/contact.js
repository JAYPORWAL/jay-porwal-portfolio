// Vercel Serverless Function (FREE Hobby tier)
// Automatically served at POST /api/contact when deployed on Vercel

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body || {};

  if (typeof body['bot-field'] === 'string' && body['bot-field'].trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !EMAIL_RE.test(email) || !subject || message.length < 10) {
    return res.status(400).json({ error: 'Please complete all required fields accurately.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'jayporwal3101@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

  if (!apiKey) {
    return res.status(503).json({
      error: `Set RESEND_API_KEY in Vercel Environment Variables to forward messages to ${toEmail}.`,
    });
  }

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} (${email})\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      throw new Error(`Resend HTTP ${resendRes.status}`);
    }

    return res.status(200).json({
      ok: true,
      emailSent: true,
      message: 'Message sent — thank you for reaching out!',
    });
  } catch (err) {
    console.error('Vercel contact error:', err);
    return res.status(500).json({ error: 'Failed to send email. Please try again.' });
  }
}

function safeJson(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}
