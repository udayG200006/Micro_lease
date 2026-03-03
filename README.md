# Micro Lease - Frontend/Backend Structure

This repository is organized as a small full-stack starter inspired by your requested website structure, split clearly into **frontend** and **backend** projects.

## Project Structure

```text
Micro_lease/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── styles.css
│       ├── components/
│       │   ├── Footer.jsx
│       │   ├── Header.jsx
│       │   ├── Hero.jsx
│       │   └── Features.jsx
│       └── pages/
│           └── HomePage.jsx
└── backend/
    ├── .env.example
    ├── package.json
    └── src/
        ├── server.js
        ├── controllers/
        │   └── listingsController.js
        ├── data/
        │   └── mockListings.js
        └── routes/
            └── listings.js
```

## Quick Start

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend API endpoints:
- `GET /health`
- `GET /api/listings`
