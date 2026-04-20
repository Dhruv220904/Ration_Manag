# Ration Distribution Management System

A production-ready full-stack web application for managing public ration distribution. The app includes beneficiary registration, monthly allocation generation, live stock tracking, distribution logging, and a dashboard built from the provided Stitch design direction.

## Tech Stack

- Backend: Node.js, Express, SQLite via built-in `node:sqlite`
- Frontend: React with Vite
- API: REST
- State management: React context + page-level form state

## Features

- Beneficiary CRUD with Aadhaar validation and category tracking
- Inventory CRUD for rice, wheat, and sugar
- Automatic allocation generation based on family size and category
- Distribution workflow with:
  - remaining allocation checks
  - insufficient stock prevention
  - automatic stock deduction
- Dashboard with category mix, allocation summary, stock health, and recent activity
- Responsive Stitch-inspired UI for:
  - Dashboard
  - Beneficiaries
  - Allocation
  - Distribution
  - Inventory
  - History
- Seeded sample data for local evaluation

## Project Structure

```text
SAP_Project/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── layout/
│       ├── pages/
│       ├── styles/
│       └── utils/
├── server/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── data/
│       ├── middleware/
│       ├── routes/
│       ├── services/
│       └── utils/
├── stitch_smart_ration_manager/
├── package.json
├── pnpm-workspace.yaml
└── README.md
```

## Business Rules

- `AAY`: highest ration entitlement
- `BPL`: higher ration entitlement than `APL`
- `APL`: lower entitlement
- Allocation is calculated automatically from category and family size
- Distribution is blocked when:
  - monthly remaining allocation is insufficient
  - live stock is insufficient
- Stock is updated automatically after successful distribution

## Seeded Sample Data

The database auto-seeds on first backend startup with:

- 5 beneficiaries across `AAY`, `BPL`, and `APL`
- stock entries for `rice`, `wheat`, and `sugar`
- monthly allocations for the current and previous month
- sample distribution history entries

Sample beneficiaries:

- `Ramesh Devi` - `BPL` - family size `4`
- `Rajesh Patel` - `AAY` - family size `6`
- `Sita Kumari` - `APL` - family size `3`
- `Amina Begum` - `BPL` - family size `5`
- `Karan Singh` - `APL` - family size `2`

## API Endpoints

### Beneficiaries

- `GET /api/beneficiaries`
- `GET /api/beneficiaries/:id`
- `POST /api/beneficiaries`
- `PUT /api/beneficiaries/:id`
- `DELETE /api/beneficiaries/:id`

### Stock

- `GET /api/stock`
- `POST /api/stock`
- `PUT /api/stock/:id`
- `DELETE /api/stock/:id`

### Allocation

- `GET /api/allocations?month=YYYY-MM`
- `GET /api/allocations/beneficiary/:beneficiaryId?month=YYYY-MM`
- `POST /api/allocations`
- `POST /api/allocations/bulk`

### Distribution

- `GET /api/distributions?month=YYYY-MM`
- `POST /api/distributions`

### Dashboard

- `GET /api/dashboard/stats?month=YYYY-MM`
- `GET /api/health`

## Run Locally

### 1. Install dependencies

```bash
pnpm install
```

### 2. Start both apps

```bash
pnpm dev
```

### 3. Open the app

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:4000](http://localhost:4000)

### 4. Optional backend-only run

```bash
pnpm --filter server start
```

## Build for Production

```bash
pnpm build
```

## Validation Notes

Verified locally:

- frontend production build with `pnpm build`
- backend service initialization with SQLite seed data
- allocation retrieval from the live database
- stock-protection error path during distribution attempts

## Notes

- SQLite file is created automatically at `server/data/ration-system.db`
- If you want a fresh seeded database, delete that file and restart the backend
