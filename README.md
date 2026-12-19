# Tourist Safety - MERN

A MERN clone of the Government of India "Tourist Safety" app: OTP login (Aadhaar), emergency alerts with siren sound, health status, trusted contacts with location sharing, state-wise place search, nearby help, safety tips and a multilingual header.

Made by Sujith ♥ for travelers.

## Stack
MongoDB + Mongoose, Express, React 18 (Vite), Node. Auth: JWT + bcrypt-hashed OTPs. Validation: express-validator (server) and inline field errors (client). Tests: Jest + Supertest + mongodb-memory-server.

## Run
```bash
cd server && npm i && cp .env.example .env   # edit MONGO_URI / JWT_SECRET
npm run seed                                  # sample places for all states/UTs + admin (Aadhaar 234567890123)
npm run dev                                   # API on :5000
cd ../client && npm i && npm run dev          # app on :5173 (proxies /api)
cd ../server && npm test                      # run API tests
```
In development the OTP is returned in the API response and shown on screen (no SMS gateway). It is never returned when `NODE_ENV=production`.

## API (all except /auth require `Authorization: Bearer <token>`)
| Method | Route | Purpose |
|---|---|---|
| POST | /api/auth/send-otp, /api/auth/login | `{method: "aadhaar", identifier, otp}` |
| GET / PATCH | /api/me | profile; update `health`, `sharing` |
| GET POST PUT DELETE | /api/contacts[/:id] | trusted contacts (CRUD) |
| GET POST PATCH DELETE | /api/alerts[/:id] | alerts; filters `status,type,page,limit` |
| GET | /api/places, /places/states, /places/nearby | filters `state,category,q,page` |
| POST PUT DELETE | /api/places[/:id] | admin only |

## Structure
`server/` config, models, controllers, routes, middleware, tests. `client/src/` components, pages, services/api, hooks, utils (alert siren sound).

## Code0 usage log
_Fill this in honestly as you work: date, prompt you gave Code0, what it produced, what you kept or changed and why, with screenshots in `docs/code0/`._

## Known limitations
OTP is simulated; only English/Hindi/Tamil strings are translated (others fall back to English); nearby help uses seeded places, and the seeded coordinates are approximate, so verify them before real use.