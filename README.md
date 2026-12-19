# Tourist Safety - MERN

Tourist Safety is a full-stack MERN application that helps travelers access emergency actions, trusted contacts, health status controls, place searches, nearby assistance, safety tips, and a rule-based safety assistant.

## Project Purpose

The application provides a browser-based traveler safety dashboard for demo and educational use. It combines Aadhaar or Digital ID OTP login with JWT authentication and MongoDB-backed CRUD features.

## Developer

- **Developer:** Sujith S
- **Repository:** https://github.com/sujith4505/smart_tourist_frigga-prjct-

## Problem Statement

Travelers may need quick access to emergency alerts, health information, trusted contacts, nearby police or hospitals, and travel safety guidance. This project demonstrates how those functions can be gathered into one authenticated web interface.

**Target users:** individual travelers, trusted family or friends, administrators, and developers evaluating the MERN implementation.

## Main Features

- Aadhaar and Digital ID OTP login
- JWT-protected dashboard routes
- Emergency alert creation and status management
- Health status and location-sharing controls
- Trusted-contact CRUD with a maximum of 10 contacts per user
- State-wise place search, category filters, text search, and pagination
- Nearby police and hospital lookup from browser coordinates
- Safety tips and a keyword-based chatbot
- English, Hindi, and Tamil translated UI labels; other languages fall back to English
- Express validation and inline API error handling

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Validation | express-validator |
| Testing | Jest, Supertest, mongodb-memory-server |
| Server security/logging | Helmet, CORS, Morgan |

## Architecture

```mermaid
flowchart LR
  Browser[React + Vite Browser UI] -->|Axios /api| API[Express REST API]
  API -->|Mongoose| Mongo[(MongoDB)]
  API --> Auth[JWT and OTP Middleware]
  API --> Features[Users, Contacts, Alerts, Places, Chat]
```

Vite proxies `/api` requests to `http://localhost:5000`. Express serves JSON resources; Mongoose stores users, OTP records, contacts, alerts, and places.

## Database Summary

- `users` stores login identity, role, health status, and location-sharing preference
- `otps` stores temporary hashed OTP records
- `contacts` stores a user's trusted contacts
- `alerts` stores alerts, location, status, and owning user
- `places` stores state, category, name, description, latitude, and longitude

See [Database Design](docs/04_Database_Design.md) for fields and relationships.

## API Summary

All routes except `/api/auth/*` require `Authorization: Bearer <token>`.

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/send-otp` | Request a demo OTP |
| POST | `/api/auth/login` | Validate OTP and receive a JWT |
| GET/PATCH | `/api/me` | Read or update profile health/sharing fields |
| GET/POST | `/api/contacts` | List or create a trusted contact |
| PUT/DELETE | `/api/contacts/:id` | Update or delete a contact |
| GET/POST | `/api/alerts` | List or create an alert |
| PATCH/DELETE | `/api/alerts/:id` | Update or delete an alert |
| GET | `/api/places/states` | List configured states and union territories |
| GET | `/api/places` | Filter, search, and paginate places |
| GET | `/api/places/nearby` | Find nearest police and hospital from coordinates |
| POST/PUT/DELETE | `/api/places` | Admin-only place management |
| POST | `/api/chat` | Return a rule-based safety response |

See [API Documentation](docs/05_API_Documentation.md).

## Prerequisites

- Node.js and npm
- MongoDB running locally or a reachable MongoDB connection string
- Windows PowerShell or a compatible terminal

## Installation

```bash
git clone https://github.com/sujith4505/smart_tourist_frigga-prjct-.git
cd smart_tourist_frigga-prjct-
cd server
npm install
cp .env.example .env
cd ../client
npm install
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/tourist-safety
JWT_SECRET=replace-with-a-random-secret
CLIENT_URL=http://localhost:5173
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed.

## Seed and Run

```bash
cd server
npm run seed
npm run dev
```

In another terminal:

```bash
cd client
npm run dev
```

Open **http://localhost:5173**.

The seed script creates a demo Digital ID admin account: `ADMIN1234`.

## Testing

```bash
cd server
npm test
```

The suite uses an isolated MongoDB memory server and covers authentication, contact CRUD, alert health behavior, and protected-route access.

## Project Documentation

- [Project Overview](docs/01_Project_Overview.md)
- [Requirements](docs/02_Requirements.md)
- [System Architecture](docs/03_System_Architecture.md)
- [Database Design](docs/04_Database_Design.md)
- [API Documentation](docs/05_API_Documentation.md)
- [Testing Documentation](docs/06_Testing_Documentation.md)
- [Code0 Usage](docs/07_Code0_Usage.md)
- [Known Limitations](docs/08_Known_Limitations.md)

## Screenshots

Screenshots or a demo recording were not supplied in the repository. Add application screenshots under `docs/screenshots/` after capturing the login, dashboard, place search, alerts, and trusted-contact views.

## Known Limitations

- OTP delivery is simulated; development responses return the OTP.
- SMS, emergency dispatch, and location-sharing delivery are not integrated.
- The chatbot uses a small set of regex rules.
- Seed data coordinates and nearby calculations should be verified before real use.
- Browser geolocation permission is required for nearest-help calculations.
- The project is not a substitute for official emergency or medical services.
