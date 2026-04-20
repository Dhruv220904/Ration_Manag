# 🏢 Ration Distribution Management System (SAP CAP)

A web-based application built using SAP CAP (Cloud Application Programming Model) to digitize and streamline the Public Distribution System (PDS) for ration distribution in India.

---

## 📌 Problem Statement

The traditional ration distribution system suffers from:

- Manual record-keeping
- Lack of transparency
- Fraudulent practices
- No real-time stock tracking
- Poor accessibility for beneficiaries

This project aims to solve these issues by creating a centralized, digital, and scalable system.

---

## 🚀 Solution

The system manages:

- Beneficiaries (ration card holders)
- Ration stock (Rice, Wheat, Sugar)
- Monthly allocation
- Distribution tracking

It ensures:

- Transparency
- Real-time updates
- Fraud prevention
- Efficient inventory management

---

## 🛠️ Tech Stack

- Backend: SAP CAP (Node.js)
- Database: SQLite (Local) / SAP HANA (Cloud-ready)
- Protocol: OData V4
- Frontend: HTML, CSS, JavaScript / SAP Fiori (optional)
- Tools: Node.js, CDS CLI, VS Code

---

## ☁️ SAP BTP Integration (Planned Deployment)

This project is designed for deployment on SAP Business Technology Platform (BTP).

### How SAP is Used:

- SAP CAP: Defines data models, business logic, and services
- SAP HANA Cloud: Production database
- Cloud Foundry: Application hosting
- OData Services: API communication

---

## 🧠 System Architecture

User → OData APIs (CAP) → Business Logic → Database → SAP BTP

---

## ✨ Features

- Beneficiary Management
- Inventory Tracking
- Ration Allocation
- Distribution Logging
- Stock Validation
- Dashboard Metrics

---

## 📂 Project Structure

ration-system/
│
├── db/
├── srv/
├── app/
├── package.json
├── README.md
└── mta.yaml

---

## ▶️ Run Locally

npm install  
cds watch  

---

## 🎥 Demo Video

[Add your YouTube demo link here]

---

## 📸 Screenshots

### 📊 Dashboard Overview
![Dashboard](screenshots/Screenshot%202026-04-20%20at%202.39.58%20PM.png)

---

### 👥 Beneficiary Management
![Beneficiaries](screenshots/Screenshot%202026-04-20%20at%202.40.26%20PM.png)

---

### 📦 Allocation Registry
![Allocation](screenshots/Screenshot%202026-04-20%20at%202.40.32%20PM.png)

---

### 📋 Allocation Cards View
![Allocation Cards](screenshots/Screenshot%202026-04-20%20at%202.40.34%20PM.png)

---

### 🧾 Distribution Console
![Distribution Console](screenshots/Screenshot%202026-04-20%20at%202.40.37%20PM.png)

---

### 📑 Distribution Table
![Distribution Table](screenshots/Screenshot%202026-04-20%20at%202.40.39%20PM.png)

---

### 🏬 Inventory Status
![Inventory](screenshots/Screenshot%202026-04-20%20at%202.40.42%20PM.png)

---

### 📜 Transaction History
![History](screenshots/Screenshot%202026-04-20%20at%202.40.45%20PM.png)
---

## 🔮 Future Improvements

- Aadhaar authentication
- SMS notifications
- AI fraud detection
- Mobile app
- SAP BTP deployment

---

## 👨‍💻 Author

Dhruv Saxena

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

\