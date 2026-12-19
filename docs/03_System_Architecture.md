# System Architecture

## Overview

The application uses a React/Vite single-page client, an Express JSON API, and MongoDB accessed through Mongoose.

```mermaid
flowchart LR
    Visitor[Tourist or Admin] -->|Browser| Client[React 18 + Vite]
    Client -->|Axios /api requests| Api[Express API]
    Api --> Middleware[Helmet, CORS, JSON parsing]
    Api --> Routes[Routes and validation]
    Routes --> Auth[JWT authentication]
    Auth --> Controllers[Controllers]
    Controllers -->|Mongoose| Database[(MongoDB)]
```

## Frontend Architecture

- `client/src/main.jsx` mounts the React application.
- `client/src/App.jsx` defines login and protected dashboard routes.
- `client/src/pages/` contains the login and dashboard views.
- `client/src/components/` contains the header, visual background, and dashboard cards.
- `client/src/hooks/` contains auth, API-fetch, and language state helpers.
- `client/src/services/api.js` is the Axios API client.
- In development, `client/vite.config.js` proxies `/api` requests to `http://localhost:5000`.

The dashboard can request browser geolocation when the user triggers an SOS alert. If location access is unavailable or denied, it can still submit the alert without coordinates.

## Backend Architecture

- `server/server.js` loads environment variables, connects to MongoDB, and starts Express.
- `server/app.js` configures Helmet, CORS, JSON parsing, request logging, API routes, and error handlers.
- `server/routes/` maps endpoints and declares validation/auth requirements.
- `server/controllers/` implements endpoint behavior.
- `server/middleware/` handles JWT authentication, input validation, async errors, and API errors.
- `server/models/` defines Mongoose collections and schemas.

All `/api` routes except `/api/auth/send-otp` and `/api/auth/login` require a JWT Bearer token. Place write routes additionally require the admin role.

## Database Architecture

MongoDB stores `users`, `otps`, `contacts`, `alerts`, and `places`. Contact and alert documents reference their owning user. Places are shared records and are not linked to individual users. Field details and indexes are in [Database Design](04_Database_Design.md).

## Application Workflow

1. The client sends an OTP request to the API.
2. The API validates the identifier and stores a bcrypt hash of a generated OTP with an expiry time. For development, the OTP is returned in the response.
3. The client submits the OTP. The API verifies it, finds or creates a user (storing a SHA-256 hash of the identity), and returns a JWT.
4. The client uses the JWT for protected profile, contact, alert, and place requests.
5. The server validates input, applies the operation in MongoDB, and returns JSON.

## Security and Environment

The API uses Helmet and CORS. Set `JWT_SECRET`, `MONGO_URI`, `PORT`, and optionally `CLIENT_URL` in the server environment. A production deployment must use a strong private JWT secret and must not expose development OTPs. The demo has no real OTP delivery provider.
