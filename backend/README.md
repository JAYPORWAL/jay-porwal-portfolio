# Portfolio Contact Backend

Zero-dependency Node.js backend separated cleanly inside `backend/`.

## Local Development

Run the frontend (root) and backend (`backend/`) in two terminals:

```powershell
# Terminal 1 — Backend API (http://127.0.0.1:5000)
cd backend
npm start

# Terminal 2 — Frontend (http://127.0.0.1:5173)
npm run dev
```

Vite proxies `/api/*` directly to `http://127.0.0.1:5000`.
Local submissions are stored in `backend/data/messages.json` (git-ignored).

## Email Forwarding (Optional locally, required on serverless hosts)

Copy `backend/.env.example` to `backend/.env` and add a free `RESEND_API_KEY` from [resend.com](https://resend.com) (free tier: 3,000 emails/month) so every submission arrives directly in `jayporwal3101@gmail.com`.

## Does This Work on Netlify or Vercel for FREE?

| Platform | Always-on `backend/server.mjs` | Serverless Function (`/api/contact`) | Free Tier |
|---|---|---|---|
| **Netlify** | No | **Yes** (`netlify/functions/contact.mjs` included) | Free: 125K function calls/mo + 100 Netlify Forms/mo |
| **Vercel** | No | **Yes** (`api/contact.js` included) | Free Hobby tier: serverless `/api/contact` included |
| **Render** | **Yes** (runs `backend/server.mjs` directly) | — | Free web service (sleeps when idle) |

> **Important:** Serverless functions on Netlify and Vercel have no permanent local disk, so set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in your Netlify/Vercel Environment Variables to receive emails in your inbox for free.
