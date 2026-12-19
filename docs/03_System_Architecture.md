# System Architecture

## Architecture Overview

The application follows a three-tier MERN architecture:

1. **Presentation:** React 18 and Vite in `client`
2. **Application:** Node.js and Express in `server`
3. **Data:** MongoDB through Mongoose models

```mermaid
flowchart LR
  U[Traveler Browser] --> R[React Router]
  R --> P[Login and Dashboard Pages]
  P --> A[Axios API Service]
  A -->|/api with Bearer JWT| E[Express Application]
  E --> M[Auth and Validation Middleware]
  M --> C[Route Controllers]
  C --> X[(MongoDB Collections)]
  C --> CHAT[Rule-Based Chat Response]
```

## Frontend Architecture

- `src/main.jsx` registers React, browser routing, and context providers.
- `src/App.jsx` defines login and protected dashboard routes.
- `src/hooks/useAuth.jsx` stores the JWT in `localStorage` and loads `/api/me`.
- `src/hooks/useLang.jsx` manages UI language and fallback behavior.
- `src/hooks/useFetch.js` centralizes Axios loading, error, and reload behavior.
- `src/services/api.js` configures the Axios base URL and bearer interceptor.
- `src/pages/` contains login and dashboard views.
- `src/components/` contains the header, place cards, contact cards, chat widget, and background UI.

Vite proxies `/api` requests to `http://localhost:5000`.

## Backend Architecture

- `server.js` loads environment variables, connects MongoDB, and starts the HTTP server.
- `app.js` configures middleware and mounts `/api` routes.
- `routes/` map HTTP paths to controllers and validation.
- `controllers/` implement request logic and database operations.
- `models/` define Mongoose schemas and indexes.
- `middleware/auth.js` verifies JWTs and enforces admin access.
- `middleware/validate.js` returns field-level validation errors.
- `middleware/error.js` provides not-found and central error responses.

## Database Architecture

MongoDB is accessed through Mongoose. The application uses separate collections for OTPs, users, contacts, alerts, and places. Alert and contact records include an owning `User` ObjectId.

## Application Workflow

1. The user selects Aadhaar or Digital ID and requests an OTP.
2. Express validates the identifier and stores a bcrypt hash of the OTP.
3. The user submits the OTP.
4. Express verifies the record and returns a JWT.
5. The frontend stores the JWT and loads the profile.
6. Dashboard components call protected REST endpoints.
7. Mongoose reads or writes MongoDB collections.
8. Logout removes the local JWT and returns the user to login.
