# BloodConnect – Blood Donor Finder

A complete MERN stack minor project for finding blood donors by blood group and city. Donors register with explicit consent. Phone numbers are never returned in public search results. Authenticated users can request contact details only when the donor has consented.

## Folder structure

```
Blood/
├── README.md
├── .gitignore
├── client/                  React + Vite frontend
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── context/AuthContext.jsx
│       ├── services/api.js
│       ├── components/
│       └── pages/
└── server/                  Node + Express + MongoDB API
    ├── package.json
    ├── .env.example
    ├── .gitignore
    └── src/
        ├── server.js
        ├── seed.js
        ├── config/db.js
        ├── models/
        ├── routes/
        ├── controllers/
        ├── middleware/
        └── utils/
```

## Prerequisites

- Node.js 20+
- MongoDB running locally (or a MongoDB Atlas connection string)

## Environment variables

Copy `server/.env.example` to `server/.env` and set:

| Variable | Purpose |
| --- | --- |
| `PORT` | API port (default `5000`) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random secret used to sign tokens |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
| `CLIENT_URL` | Frontend origin for CORS (`http://localhost:5173`) |
| `ADMIN_EMAIL` | Demo admin email used by the seed script |
| `ADMIN_PASSWORD` | Demo admin password (never commit real credentials) |
| `ADMIN_NAME` | Display name for the seeded admin |

Frontend (optional): copy `client/.env.example` to `client/.env`.

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | API prefix. Default `/api` (Vite proxies to the backend) |

## Setup and run (VS Code terminals)

### 1. Start MongoDB

If MongoDB is installed as a Windows service it may already be running. Otherwise start it, or use Atlas and put the URI in `server/.env`.

### 2. Backend (Terminal 1)

```powershell
cd D:\Blood\server
copy .env.example .env
npm install
npm run seed
npm run dev
```

API: `http://localhost:5000/api/health`

### 3. Frontend (Terminal 2)

```powershell
cd D:\Blood\client
npm install
npm run dev
```

App: `http://localhost:5173`

Log in as the seeded admin using `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `server/.env`.

## Database setup

1. Create a database named `bloodconnect` (the URI in `.env.example` does this automatically).
2. Collections are created by Mongoose: `users`, `donors`, `bloodrequests`.
3. Run `npm run seed` in `server` to create/update the admin user from environment variables.

## API endpoints

All JSON responses use `{ success, message, data }` (and `errors` on validation failures). Password hashes are never returned. Public donor search never includes phone numbers.

### Public

- `GET /api/health`
- `GET /api/stats`
- `GET /api/donors/search?bloodGroup=O+&city=Mumbai`

### Auth

- `POST /api/auth/register` `{ name, email, password, phone }`
- `POST /api/auth/login` `{ email, password }`
- `GET /api/auth/me` Bearer token

### Donors (authenticated unless noted)

- `POST /api/donors` create profile (consent required)
- `GET /api/donors/me`
- `PUT /api/donors/me`
- `GET /api/donors/requests/matching`
- `PATCH /api/donors/requests/:id/accept`
- `POST /api/donors/:id/contact` consent-based contact reveal

### Blood requests (authenticated)

- `POST /api/requests`
- `GET /api/requests/mine`
- `PATCH /api/requests/:id/cancel`

### Admin only

- `GET /api/admin/users`
- `GET /api/admin/donors`
- `PUT /api/admin/donors/:id`
- `GET /api/admin/requests`
- `PATCH /api/admin/requests/:id/status` `{ status }`

## Scripts

| Location | Command | What it does |
| --- | --- | --- |
| `server` | `npm run dev` | Start API with `--watch` |
| `server` | `npm start` | Start API |
| `server` | `npm run seed` | Create demo admin from `.env` |
| `client` | `npm run dev` | Vite dev server |
| `client` | `npm run build` | Production frontend build |

## Privacy notes

- Search cards show name, blood group, city, area, and availability only.
- Contact (phone/email) is returned only from `POST /api/donors/:id/contact` when the caller is logged in and `shareContactConsent` is true.
- Admin endpoints can see user phones because they are role-protected on the server.
