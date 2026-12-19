# Testing Documentation

## Testing Approach

The server test suite is implemented with Jest and Supertest. `mongodb-memory-server` starts an isolated in-memory MongoDB instance, preventing API tests from modifying the normal development database.

Run:

```bash
cd server
npm test
```

## Test Environment

The test file sets:

- `JWT_SECRET=test`
- `NODE_ENV=test`
- A memory MongoDB URI

Mongoose connects before tests and disconnects after tests. The Express app logs normally only outside test mode.

## Authentication Tests

| Scenario | Input | Expected Result |
|---|---|---|
| Invalid Aadhaar | Identifier `123` | HTTP 422 |
| Wrong OTP | Valid identifier with `000000` | HTTP 401 |
| Correct OTP | OTP returned by send-OTP | HTTP 200 and a JWT |
| Protected route without token | GET `/api/contacts` | HTTP 401 |

## Contact Tests

| Scenario | Expected Result |
|---|---|
| Invalid 10-digit phone | HTTP 422 |
| Create contact | HTTP 201 |
| Update contact | Updated name returned |
| Delete contact | HTTP 200 |

## Alert Tests

| Scenario | Expected Result |
|---|---|
| Create SOS alert | User health becomes `Emergency` |
| Resolve alert | User health becomes `Normal` |
| Filter resolved alerts | Alert count and list match the filter |

## Manual Test Scenarios

| Scenario | Steps | Expected Result |
|---|---|---|
| Login | Send OTP, enter it, submit | Dashboard opens |
| Protected navigation | Remove or invalidate token | Redirect to `/login` |
| Place search | Select state, optional category/query | Matching paginated results |
| Nearby help | Allow or deny geolocation | Nearby rows or New Delhi fallback |
| Contact limit | Add more than 10 contacts | API rejects the 11th contact |
| Alert resolve | Create and resolve SOS | Health changes back to Normal |
| Chat | Enter keywords such as police or hospital | Predefined safety response |

## Debugging Notes

- Confirm MongoDB is running and `MONGO_URI` is correct.
- If login is rejected, verify the identifier and OTP format.
- If protected API calls fail, confirm the JWT is stored in `localStorage`.
- If Vite cannot reach the API, confirm Express is listening on port 5000.
- If seed data is missing, run `npm run seed` from `server`.
- If tests download MongoDB binaries slowly, allow the first run to finish before retrying.

## Output Evidence

The test suite is intended to report pass/fail counts for each Jest block. Screenshots or logs should be placed under `docs/screenshots/` when available.
