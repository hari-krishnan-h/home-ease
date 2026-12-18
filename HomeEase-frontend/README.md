# HomeEase frontend

Responsive React app for HomeEase customers, professionals, and admins. Run it in demo mode by itself, or connect it to the Spring Boot API.

## Start in demo mode

Requirements: Node.js 20.19+ (Node 22 recommended).

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`. Demo sign-in accepts any valid email and a password of at least six characters. Sample data stays in this browser.

## Connect to the backend

1. Start the backend first (follow `backend/README.md` in the backend download).
2. Copy `.env.example` to `.env` in this folder.
3. Run `npm install` and `npm run dev`.
4. Open `http://localhost:5173` and register a customer account.

Backend mode uses real customer and technician sign-up/sign-in, JWT-protected bookings and job updates, reviews, notifications, payment history, service categories, and admin verification. Completed jobs can use a clearly labeled simulated checkout that records a payment without charging real money. The local admin sign-in is at `/admin/login`; starter credentials are in the backend README.

To return to demo mode, remove `VITE_API_BASE_URL` from `.env` and restart Vite.
