# CrossPay

A cross-border payments platform enabling fast, low-cost money transfers between the UK and Africa (Nigeria, Ghana, Kenya). Built as a portfolio project demonstrating a full-stack fintech application.

**Live demo:** [mycrosspay.vercel.app](https://mycrosspay.vercel.app)

---

## Overview

CrossPay mirrors the settlement model used by Wise and WorldRemit — locally held nostro accounts per currency eliminate the need for actual cross-border wires. Users fund a GBP wallet via Stripe, then send to African recipients settled via Flutterwave (payout integration in progress).

**Bidirectional transfers:**
- 🇬🇧 UK → Africa: collect GBP via Stripe → settle via Flutterwave
- 🌍 Africa → UK: collect NGN/GHS/KES via Flutterwave → settle via Stripe

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, TypeScript, Tailwind CSS v4 |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL + Prisma ORM |
| Auth | JWT (bcryptjs + jsonwebtoken) |
| Payments (UK) | Stripe |
| Payments (Africa) | Flutterwave *(integration in progress)* |
| Frontend hosting | Vercel |
| Backend + DB hosting | Railway |

---

## Project Structure

```
crosspay/
├── frontend/          # Next.js app
│   ├── app/           # Pages (App Router)
│   ├── components/    # UI components
│   │   ├── dashboard/
│   │   ├── send/
│   │   ├── transactions/
│   │   ├── topup/
│   │   ├── landing/
│   │   ├── auth/
│   │   └── ui/
│   ├── hooks/         # Custom hooks (useDashboard, useSend, etc.)
│   ├── lib/           # API client, constants
│   └── context/       # Auth context
│
└── backend/           # Express API
    ├── src/
    │   ├── routes/
    │   ├── controllers/
    │   ├── services/
    │   └── middleware/
    └── prisma/        # Schema + migrations
```

---

## Features

- **Landing page** — bidirectional rate calculator (UK→Africa and Africa→UK), corridor explorer, live rate ticker
- **Authentication** — JWT-based register/login
- **Multi-currency wallets** — GBP, NGN, GHS, KES
- **Top up** — fund GBP wallet via Stripe (Flutterwave for African currencies coming soon)
- **Send money** — auto-selects source wallet based on recipient, live quote before confirming
- **Transactions** — full history of transfers and top-ups with date grouping and detail drawer
- **Dashboard** — balance card, live exchange rates, monthly stats, recent activity
- **About & Help pages** — full content pages with FAQ accordion

---

## Local Development

### Prerequisites
- Node.js 20+
- PostgreSQL running locally

### Backend

```bash
cd backend
cp .env.example .env        # fill in your values
npm install
npx prisma migrate dev
npm run dev                 # runs on http://localhost:4000
```

### Frontend

```bash
cd frontend
cp .env.example .env.local  # fill in your values
npm install
npm run dev                 # runs on http://localhost:3000
```

### Environment variables

**Backend `.env`**
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/crosspay
JWT_SECRET=your-secret-here
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=http://localhost:3000
PORT=4000
NODE_ENV=development
```

**Frontend `.env.local`**
```
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Stripe test card
```
Card number:  4242 4242 4242 4242
Expiry:       Any future date
CVC:          Any 3 digits
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Get JWT token |
| GET | `/api/auth/me` | Current user |
| GET | `/api/wallets` | List wallets |
| POST | `/api/wallets/top-up` | Fund wallet |
| GET | `/api/wallets/top-ups/history` | Top-up history |
| GET | `/api/rates/quote` | Get live quote |
| POST | `/api/transactions` | Send money |
| GET | `/api/transactions` | Transaction history |
| POST | `/api/recipients` | Add recipient |
| GET | `/api/recipients` | List recipients |
| POST | `/api/stripe/create-payment-intent` | Init Stripe payment |
| POST | `/api/stripe/webhook` | Stripe webhook |

---

## Deployment

Deployed on **Vercel** (frontend) + **Railway** (backend + PostgreSQL).

See the full deployment guide in the project for step-by-step instructions.

---

## Roadmap

- [ ] Flutterwave payout integration for Africa→UK transfers
- [ ] KYC / identity verification
- [ ] Live exchange rates via market data API
- [ ] Push notifications for transfer status
- [ ] Mobile app (React Native)

---

## Disclaimer

CrossPay is a **demo portfolio project** and is not a regulated financial service. All payments use Stripe sandbox and simulated payout environments. No real money is moved.
