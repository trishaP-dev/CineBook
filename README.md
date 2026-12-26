# 🎬 CineBook

**CineBook** is a full-stack movie ticket booking web application that lets users browse movies, select seats in real time, and complete bookings securely with Stripe. It features temporary seat holds to prevent double-booking and background jobs to automatically release unpaid seats.

🔗 ** Deployment:** [cine-book-tau.vercel.app](https://cine-book-tau.vercel.app/)

---

## ✨ Features

- **Authentication & User Management:** Secure sign-up, login, and session handling powered by **Clerk**.
- **Movie Discovery:** Browse currently playing movies, view details, and check available showtimes.
- **Interactive Seat Selection:** Real-time seat layout showing available, selected, and booked seats.
- **10-Minute Temporary Seat Hold:** Selected seats are temporarily locked during checkout to prevent race conditions and double-booking.
- **Stripe Checkout & Webhooks:** Secure payment processing with **Stripe webhook verification** to confirm bookings reliably.
- **Background Jobs:** Automated workflows powered by **Inngest** to manage tasks like releasing expired seat holds and syncing user/booking events.
- **Responsive UI:** Built with React for a smooth experience across desktop and mobile devices.

---
---
<img width="1897" height="917" alt="Screenshot 2026-04-10 170834" src="https://github.com/user-attachments/assets/42ba50a9-1a69-44f0-b2f3-2bb476a99507" />
<img width="1896" height="910" alt="Screenshot 2026-04-10 170918" src="https://github.com/user-attachments/assets/a7aea424-7ec5-4216-9d92-2fd9440f882f" />
<img width="1895" height="912" alt="Screenshot 2026-04-10 170951" src="https://github.com/user-attachments/assets/74d30a65-4282-4fa8-99b6-0ce0b78e5876" />
<img width="1898" height="904" alt="Screenshot 2026-04-10 171025" src="https://github.com/user-attachments/assets/200cd48a-6a1b-4880-96ee-43f0f1668389" />
<img width="1897" height="737" alt="Screenshot 2026-04-10 171047" src="https://github.com/user-attachments/assets/915574d5-f707-4868-a4cf-3cb3c3d2613d" />
<img width="1897" height="909" alt="Screenshot 2026-04-10 171113" src="https://github.com/user-attachments/assets/ced7636e-0d7c-4905-b64b-d942526ada3c" />
<img width="1900" height="911" alt="Screenshot 2026-04-10 171129" src="https://github.com/user-attachments/assets/d4469ed0-b982-4a24-9ebe-5b2716d27f94" />

## Admin Panel
<img width="1896" height="804" alt="Screenshot 2026-04-10 171516" src="https://github.com/user-attachments/assets/c9b2a276-03c0-4b70-95d7-4b71959b74ce" />
<img width="1892" height="908" alt="Screenshot 2026-04-10 171550" src="https://github.com/user-attachments/assets/943346c1-8898-4296-88b7-0b8be763381b" />
<img width="1905" height="909" alt="Screenshot 2026-04-10 171608" src="https://github.com/user-attachments/assets/c86fe752-477a-4837-9481-dcbdc65cce3e" />
<img width="1905" height="912" alt="Screenshot 2026-04-10 171631" src="https://github.com/user-attachments/assets/fbb2178e-65a2-4c14-8071-839e55847080" />

---

## 🛠️ Tech Stack

**Frontend (`client/`)**
- React.js
- JavaScript (ES6+)
- Clerk React SDK

**Backend (`server/`)**
- Node.js & Express.js
- MongoDB (with Mongoose)
- Stripe API & Webhooks
- Inngest (background job processing)

**Deployment & Tooling**
- Vercel
- Git & GitHub

---

## 📂 Project Structure

```text
CineBook/
├── client/
│   ├── public/              # Static assets & favicon
│   ├── src/
│   │   ├── assets/          # Images, icons, banners
│   │   ├── components/      # Reusable UI (Navbar, SeatGrid, MovieCard, etc.)
│   │   ├── pages/           # Route views (Home, MovieDetails, Bookings, etc.)
│   │   ├── context/         # Global/auth/booking state (if used)
│   │   ├── services/        # API client & helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/              # DB connection, Clerk/Stripe config
│   ├── controllers/         # Request handlers (movies, shows, bookings, webhooks)
│   ├── inngest/             # Background jobs (seat-hold expiry, event handlers)
│   ├── middleware/          # Auth & error handling
│   ├── models/              # Mongoose schemas (Movie, Show, Booking, User)
│   ├── routes/              # Express routers
│   ├── index.js             # App entry point (or server.js)
│   ├── .env.example
│   └── package.json
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB database (local or MongoDB Atlas)
- [Clerk](https://clerk.com/) account & API keys
- [Stripe](https://stripe.com/) account & API keys
- [Inngest](https://www.inngest.com/) account (for background jobs)

### 1. Clone the repository
```bash
git clone [https://github.com/trishaP-dev/CineBook.git](https://github.com/trishaP-dev/CineBook.git)
cd CineBook
```

### 2. Setup Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
```

Fill in the required values in `server/.env`, then start the server:
```bash
npm start
```

### 3. Setup Frontend (`client/`)
Open a new terminal window:
```bash
cd client
npm install
cp .env.example .env
```

Fill in the required values in `client/.env`, then start the frontend:
```bash
npm run dev
```
