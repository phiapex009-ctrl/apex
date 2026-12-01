import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(express.json({ limit: '32kb' }));

/* ------------------------------------------------------------------ *
 * Content
 * ------------------------------------------------------------------ */

const QUOTES = [
  {
    text: 'The journey is not about becoming perfect. It is about becoming greater than who you were yesterday.',
    source: 'Utkarsh Kashyap'
  },
  {
    text: 'Potential remains potential until you act.',
    source: '∮ Ap⋴x — Discipline'
  },
  {
    text: 'Your current circumstances do not define your final destination.',
    source: '∮ Ap⋴x — Ambition'
  },
  {
    text: 'Ego takes you where potential can’t.',
    source: 'Utkarsh Kashyap'
  },
  {
    text: 'Before conquering the external world, learn to command the internal one.',
    source: '∮ Ap⋴x — Self-Mastery'
  },
  {
    text: 'Comfort is a quiet ceiling. Discipline is the door out.',
    source: 'Utkarsh Kashyap'
  },
  {
    text: 'Become someone your future self will respect.',
    source: '∮ Ap⋴x — Growth'
  },
  {
    text: 'Ideas become powerful only when they are transformed into action.',
    source: '∮ Ap⋴x — Action'
  },
  {
    text: 'You do not rise to the level of your dreams. You rise to the level of your standards.',
    source: 'Utkarsh Kashyap'
  }
];

/* ------------------------------------------------------------------ *
 * In-memory contact intake (delivery target is configurable)
 * ------------------------------------------------------------------ */

const messages = [];
const rate = new Map();

function throttle(ip) {
  const now = Date.now();
  const record = rate.get(ip) || { count: 0, start: now };
  if (now - record.start > 60_000) {
    record.count = 0;
    record.start = now;
  }
  record.count += 1;
  rate.set(ip, record);
  if (rate.size > 2000) rate.clear();
  return record.count <= 8;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', brand: 'Apex', quotes: QUOTES.length });
});

app.get('/api/quotes', (_req, res) => {
  res.json({ count: QUOTES.length, quotes: QUOTES });
});

app.post('/api/contact', (req, res) => {
  const ip = req.ip || 'unknown';
  if (!throttle(ip)) {
    return res
      .status(429)
      .json({ ok: false, error: 'Too many messages in a short time. Please try again in a minute.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = String(body.name || '').trim().slice(0, 120);
  const email = String(body.email || '').trim().slice(0, 160);
  const topic = String(body.topic || 'Reader message').trim().slice(0, 60);
  const message = String(body.message || '').trim().slice(0, 4000);

  const errors = {};
  if (name.length < 2) errors.name = 'Please share your name.';
  if (!EMAIL.test(email)) errors.email = 'Please share a valid email address.';
  if (message.length < 12) errors.message = 'A few more words, please — at least 12 characters.';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, errors });
  }

  const entry = {
    id: `msg_${Date.now().toString(36)}`,
    name,
    email,
    topic,
    message,
    receivedAt: new Date().toISOString()
  };
  messages.push(entry);
  if (messages.length > 500) messages.shift();

  console.log(`[contact] ${entry.id} · ${topic} · ${name}`);
  res.status(201).json({
    ok: true,
    id: entry.id,
    message: 'Your message has been received. Thank you for writing.'
  });
});

/* ------------------------------------------------------------------ *
 * Static client
 * ------------------------------------------------------------------ */

app.use(
  express.static(DIST, {
    index: false,
    maxAge: '1h',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    }
  })
);

app.use((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(404).json({ ok: false, error: 'Not found' });
  }
  res.sendFile(path.join(DIST, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Apex server listening on http://${HOST}:${PORT}`);
});
