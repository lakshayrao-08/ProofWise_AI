# ProofWise AI — Frontend

Frontend application for **ProofWise AI**, an agentic AI platform for fair and adaptive e-commerce refund claim verification. Built with **React 19**, **Vite 8**, **JavaScript**, **Tailwind CSS v4**, **Lucide React**, **Three.js / React Three Fiber**, and **Supabase Auth**.

## Prerequisites

- Node.js 20+ and npm
- A Supabase project (for real email/password authentication)

## Setup Instructions

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Create your local environment file from the example:
   ```bash
   cp .env.example .env
   ```
   Fill in your Supabase project values (from **Supabase Dashboard → Project Settings → API**):
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-or-publishable-key
   ```
   > **Security:** Never commit `.env` or put a `service_role` / secret key in frontend code. `frontend/.env` is already ignored by `frontend/.gitignore`.

3. Configure **Authentication → URL Configuration** in your Supabase Dashboard:
   - **Site URL:** `http://localhost:5173`
   - **Redirect URLs:**
     - `http://localhost:5173/login`
     - `http://localhost:5173/login/customer`
     - `http://localhost:5173/login/merchant`
     - `http://localhost:5173/customer`
     - `http://localhost:5173/merchant`

4. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` (unauthenticated visitors redirect automatically to `/login`).

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Create an optimized production bundle in `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run `oxlint` across the codebase

## Main Routes

- `/login` — Role selection screen (`Customer` / `Merchant`) with interactive 3D verification visual
- `/login/customer` — Customer sign in, registration (email verification), and password reset
- `/login/merchant` — Merchant sign in, registration (email verification), and password reset
- `/customer` — Protected Customer Dashboard + 5-step adaptive verification workflow (image & short video uploads, local previews, demo verification code challenge, appeal option)
- `/merchant` — Protected Merchant Console (queue filters, Claim Investigation, side-by-side evidence comparison, decision panel with confirmation, decision history, Settings, Profile)
- `/overview` — Optional product landing overview

## Demo Mode vs. Backend Integration

- **Live today:** Supabase email/password sign-up, login, email verification redirects, password recovery/update, session persistence (*Remember me*), logout, role-based route protection, and Light/Dark Mode persistence (`localStorage`).
- **Simulated / local state until backend APIs are ready:** Claim records (in `₹`), uploaded media previews, 4-digit verification codes, AI investigation summaries, refund decisions, decision history, notifications, and appeals. Uploaded files stay in browser memory and are not genuinely authenticated; a verification code does **not** prove capture time or guarantee authenticity.
- **Production security reminder:** Account roles are currently stored in Supabase `user_metadata`. Before production launch, mirror and enforce roles in a Postgres `profiles` table protected by Row Level Security (RLS).

## Notes for Windows / OneDrive Users

`vite.config.js` places Vite's dependency cache inside `os.tmpdir()/proofwise-ai-vite-cache` to prevent Windows OneDrive `EPERM` lock errors during `npm run dev`.
