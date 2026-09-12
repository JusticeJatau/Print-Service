# Campus Print Service

A live-ready MERN print ordering system for a school café. Students upload a PDF, receive a real server-counted page total, choose print options, pay through Paystack, track the order privately, and collect it when café staff mark it ready.

## Included

- React, Vite and Tailwind frontend
- Express and MongoDB backend
- Real server-side PDF page counting
- Private local development storage or private Backblaze B2 production storage
- Server-controlled pricing and totals
- Real Paystack initialization, verification and signed webhooks
- Private order tracking with an order ID and six-digit code
- Protected admin dashboard, paid-order queue and PDF downloads
- Configurable pricing and academic handouts
- Optional confirmation and pickup emails

## Install

```bash
npm run install:all
```

Copy `backend/.env.example` to `backend/.env`, then complete the values. For local development:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/campus-print
JWT_SECRET=use_a_long_random_secret_here
JWT_EXPIRES_IN=8h
ADMIN_NAME=Print Service Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=use_at_least_8_characters
PAYSTACK_SECRET_KEY=sk_test_your_key
STORAGE_PROVIDER=local
```

Create the administrator after MongoDB is running:

```bash
npm run seed:admin --prefix backend
```

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the backend and frontend in separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

Open `http://localhost:5173`. Admin login is `/admin-login`.

## Paystack

1. Start with a Paystack test secret key in `PAYSTACK_SECRET_KEY`.
2. Set the Paystack dashboard webhook URL to `https://YOUR-BACKEND-DOMAIN/api/payments/webhook`.
3. Set `FRONTEND_URL` to the deployed frontend; it is also the payment callback base.
4. Test successful, abandoned and failed payments before replacing the test key with a live key.
5. Never put the Paystack secret key in the frontend.

The backend creates the total from database pricing, sends it to Paystack, verifies the amount, currency and status, and validates every webhook signature.

## Backblaze B2 for production

Local storage is suitable for development. Hosted servers may erase local files, so production should use a private B2 bucket:

```env
STORAGE_PROVIDER=backblaze
B2_APPLICATION_KEY_ID=your_key_id
B2_APPLICATION_KEY=your_application_key
B2_BUCKET_ID=your_bucket_id
B2_BUCKET_NAME=your_private_bucket_name
```

Give the key read/write access to that bucket. Documents are downloaded through an authenticated API rather than public file URLs.

## Optional email

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_username
SMTP_PASSWORD=your_password
EMAIL_FROM=Campus Print <no-reply@example.com>
```

Orders still work if SMTP is not configured.

## Deployment

- Deploy `frontend` to Vercel or Netlify.
- Deploy `backend` to Render, Railway or another Node host.
- Use MongoDB Atlas in production.
- Set `VITE_API_URL=https://YOUR-BACKEND-DOMAIN/api` on the frontend.
- Set `FRONTEND_URL=https://YOUR-FRONTEND-DOMAIN` on the backend.
- Configure Backblaze and the Paystack webhook before accepting live orders.

## Verify

```bash
npm test
```

This runs backend pricing tests, frontend lint and a production build.
