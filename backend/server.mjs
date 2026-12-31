import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Minimal .env loader (zero external dependencies)
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

const PORT = Number(process.env.PORT || 5000);
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'jayporwal3101@gmail.com';
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || '';
const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGIN || 'http://127.0.0.1:5173,http://localhost:5173'
)
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 32 * 1024;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 8;
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const prev = (ipHits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (prev.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, prev);
    return true;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  return false;
}

function setCors(req, res) {
  const origin = req.headers.origin;
  if (origin && (ALLOWED_ORIGINS.includes('*') || ALLOWED_ORIGINS.includes(origin))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readMessages() {
  if (!fs.existsSync(MESSAGES_FILE)) return [];
  try {
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveMessage(entry) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const all = readMessages();
  all.unshift(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(all, null, 2), 'utf8');
}

async function sendViaResend(entry) {
  if (!RESEND_API_KEY) return { sent: false, reason: 'no_api_key' };
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      reply_to: entry.email,
      subject: `[Portfolio] ${entry.subject}`,
      text: [
        `New message from ${entry.name} (${entry.email})`,
        `Subject: ${entry.subject}`,
        `Received: ${entry.createdAt}`,
        '',
        entry.message,
      ].join('\n'),
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Resend HTTP ${res.status}: ${errText}`);
  }
  return { sent: true };
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let raw = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      size += Buffer.byteLength(chunk, 'utf8');
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Payload too large'), { status: 413 }));
        req.destroy();
        return;
      }
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error('Invalid JSON payload'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  setCors(req, res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const pathname = reqUrl.pathname;

  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      service: 'jay-portfolio-backend',
      emailForwarding: Boolean(RESEND_API_KEY),
    });
  }

  if (req.method === 'GET' && pathname === '/api/messages') {
    if (!ADMIN_TOKEN) {
      return sendJson(res, 403, { error: 'ADMIN_TOKEN is not configured in backend/.env' });
    }
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (token !== ADMIN_TOKEN) {
      return sendJson(res, 401, { error: 'Unauthorized' });
    }
    const messages = readMessages();
    return sendJson(res, 200, { count: messages.length, messages });
  }

  if (req.method === 'POST' && pathname === '/api/contact') {
    const clientIp =
      (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
      req.socket.remoteAddress ||
      'local';

    if (isRateLimited(clientIp)) {
      return sendJson(res, 429, { error: 'Too many requests. Please wait a minute and try again.' });
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, err.status || 400, { error: err.message });
    }

    // Honeypot anti-spam trap
    if (typeof body['bot-field'] === 'string' && body['bot-field'].trim().length > 0) {
      return sendJson(res, 200, { ok: true, id: 'ignored' });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length > 120) {
      return sendJson(res, 400, { error: 'Please enter a valid name.' });
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' });
    }
    if (!subject || subject.length > 180) {
      return sendJson(res, 400, { error: 'Please enter a subject.' });
    }
    if (message.length < 10 || message.length > 4000) {
      return sendJson(res, 400, { error: 'Message must be between 10 and 4000 characters.' });
    }

    const entry = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    try {
      saveMessage(entry);
    } catch (err) {
      console.error('Failed to persist message:', err);
      return sendJson(res, 500, { error: 'Could not save message right now.' });
    }

    let emailSent = false;
    if (RESEND_API_KEY) {
      try {
        const result = await sendViaResend(entry);
        emailSent = result.sent;
      } catch (err) {
        console.error('Resend forwarding failed:', err.message);
      }
    }

    console.log(
      `[contact] Saved message ${entry.id} from ${entry.name} <${entry.email}> | "${entry.subject}"${emailSent ? ' (emailed)' : ' (local only)'}`
    );
    return sendJson(res, 200, {
      ok: true,
      id: entry.id,
      emailSent,
      message: emailSent
        ? `Message sent to ${CONTACT_TO_EMAIL}! I will reply soon.`
        : RESEND_API_KEY
        ? `Message saved locally, but email forwarding failed. Check backend logs or test from Netlify/Vercel.`
        : `Saved locally in backend/data/messages.json. Email not sent yet — add RESEND_API_KEY in backend/.env to receive emails at ${CONTACT_TO_EMAIL}.`,
    });
  }

  return sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Portfolio backend listening on http://127.0.0.1:${PORT}`);
  console.log(`Health check: http://127.0.0.1:${PORT}/api/health`);
  console.log(`Email forwarding: ${RESEND_API_KEY ? 'ENABLED (Resend)' : 'LOCAL SAVE ONLY (set RESEND_API_KEY in backend/.env to email inbox)'}`);
});
