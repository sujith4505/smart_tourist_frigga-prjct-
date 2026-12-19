# Requirements

## Purpose and Scope

The application is a demonstration of a MERN stack system for tourist safety workflows. It stores user-related records and seeded place listings; it does not contact emergency services or provide verified live data.

## Intended Users

- **Tourist:** Sign in, view/update profile status and sharing preference, manage trusted contacts, create and review alerts, and search places or nearby assistance.
- **Administrator:** Create, update, and delete place listings through admin-protected API routes.

## Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | A user can request a one-time password using a valid 12-digit Aadhaar-format identifier. |
| FR-02 | A user can exchange a valid, unexpired OTP for an authentication token. |
| FR-03 | Protected API requests must include a valid JWT Bearer token. |
| FR-04 | An authenticated user can view the profile and update health status or the location-sharing preference. |
| FR-05 | An authenticated user can create, view, update, and delete trusted contacts, up to 10 contacts. |
| FR-06 | An authenticated user can create, view, update status, and delete alerts; alert lists support status/type filters and pagination. |
| FR-07 | Creating an alert sets the user's health status to `Emergency`; resolving the user's last active alert resets it to `Normal`. |
| FR-08 | An authenticated user can search places by state, category, or name and request nearby police/hospital listings by coordinates. |
| FR-09 | An administrator can create, update, and delete place listings. |
| FR-10 | The UI offers language choices and provides English, Hindi, and Tamil translations. |
| FR-11 | Invalid request fields produce validation errors; API failures are returned as JSON responses. |

## Non-Functional Requirements

- **Security:** Protected endpoints use JWT authentication; OTP values and persisted user identity values are hashed.
- **Data integrity:** MongoDB schemas and request validators constrain fields and supported enum values.
- **Usability:** The React dashboard exposes common safety tasks through cards and forms.
- **Maintainability:** The server separates routes, controllers, models, and middleware; the client separates pages, components, hooks, and API services.
- **Testability:** Backend endpoints have Jest/Supertest tests using an in-memory MongoDB instance.

## Input Validation

- Login method is `aadhaar`; identifier is normalized for whitespace and must be a 12-digit Aadhaar-format value.
- OTP must contain six digits.
- Contact name length is 2-50 characters; phone must be a valid 10-digit Indian mobile number; relation is optional and up to 30 characters.
- Alert type/status and optional message/coordinates are checked; message maximum is 300 characters.
- Place name, supported state, category, and optional coordinate ranges are validated.

## Error Handling

The API uses JSON errors for validation failures, authentication failures, unknown routes/records, malformed IDs, conflicts, OTP attempt limits, and server errors. Validation errors include a message and field-level errors. See [API Documentation](05_API_Documentation.md).

## User Interaction Summary

1. Request an OTP from the login screen and enter the returned demo OTP.
2. Use the dashboard to set health status or sharing preference, add contacts, or trigger an alert.
3. Search the sample place collection by state/category/name or use browser geolocation for nearby assistance.
4. Review alerts and mark them resolved.
