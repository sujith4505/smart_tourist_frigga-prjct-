# Testing Documentation

## Test Setup

The backend uses Jest and Supertest. API tests connect to a temporary MongoDB instance provided by `mongodb-memory-server`, so they do not require the developer's normal database.

From the `server` directory:

```powershell
npm test
```

The package script runs Jest in-band.

## Automated Test Scenarios

| Area | Scenario | Expected result |
|---|---|---|
| Authentication | Submit an invalid identifier for OTP | `422` response identifying `identifier`. |
| Authentication | Submit a wrong OTP | `401` response. |
| Authentication | Request OTP then submit the correct development OTP | `200` response with JWT and user. |
| Authorization | Request protected contacts endpoint without a token | `401` response. |
| Contacts | Create contact with invalid phone | `422` response. |
| Contacts CRUD | Create, update, then delete a valid contact | Create returns `201`; update returns changed name; delete returns `200`. |
| Alerts/profile | Create SOS and read profile | Profile health is `Emergency`. |
| Alerts/profile | Resolve the last active alert | Profile health returns to `Normal`. |
| Alert filtering | List alerts using `status=resolved` | Response includes the matching alert. |

## Verification Status

The scenarios above are present in `server/tests/api.test.js`; run the command above to confirm the current local test result. The repository includes UI screenshots, but does not maintain a separate manual test execution log or defect history.

## Debugging Notes

- Verify MongoDB connectivity and `MONGO_URI` when starting the API.
- In local development, the OTP is included in the response and displayed by the login UI; this is intentionally a demo path, not SMS delivery.
- Check the JSON response body for `message` and, on `422`, field-level `errors`.
- For browser-side requests, confirm the frontend Vite proxy points to the backend at port 5000.

## Future Test Coverage

Potential additions include tests for profile updates, contact ownership isolation, alert ownership/admin behavior, place search and nearby calculations, admin-only place operations, and production omission of `devOtp`.
