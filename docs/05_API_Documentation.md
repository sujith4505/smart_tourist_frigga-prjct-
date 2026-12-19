# API Documentation

## Conventions

- Base URL in local development: `http://localhost:5000/api`
- Content type: `application/json`
- All endpoints below require `Authorization: Bearer <token>` unless marked **Public**.
- Protected routes are scoped to the logged-in user except admin alert listing and admin-only place mutation.

## Authentication (Public)

### `POST /auth/send-otp`

Request:

```json
{ "method": "aadhaar", "identifier": "234567890123" }
```

Success response in development (`200`):

```json
{ "message": "OTP sent", "devOtp": "123456" }
```

`devOtp` is omitted when `NODE_ENV=production`. There is no SMS gateway. The identifier must be a valid 12-digit Aadhaar-format number (whitespace is removed).

### `POST /auth/login`

Request:

```json
{ "method": "aadhaar", "identifier": "234567890123", "otp": "123456" }
```

Success response (`200`):

```json
{
  "token": "<jwt>",
  "user": {
    "_id": "<user-id>",
    "method": "aadhaar",
    "identity": "<sha256-hash>",
    "name": "Tourist 0123",
    "role": "tourist",
    "health": "Normal",
    "sharing": false
  }
}
```

An OTP is valid for five minutes. Five incorrect attempts cause the pending record to be removed and a new OTP to be required.

## Profile

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/me` | Return the authenticated user's profile. |
| `PATCH` | `/me` | Update optional `health` and/or `sharing`. |

Example request:

```json
{ "health": "Needs Attention", "sharing": true }
```

Valid `health` values: `Normal`, `Needs Attention`, `Emergency`. `sharing` must be Boolean.

## Trusted Contacts

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/contacts` | List the authenticated user's contacts. |
| `POST` | `/contacts` | Create a contact. |
| `PUT` | `/contacts/:id` | Update a contact owned by the authenticated user. |
| `DELETE` | `/contacts/:id` | Delete a contact owned by the authenticated user. |

Create/update request:

```json
{ "name": "Asha", "phone": "9876543210", "relation": "Family" }
```

Name must be 2-50 characters. Phone must match a 10-digit Indian mobile number beginning 6-9. `relation` is optional and limited to 30 characters. Maximum 10 contacts per user.

## Alerts

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/alerts` | List alerts; optional query parameters: `status`, `type`, `page`, `limit`. |
| `POST` | `/alerts` | Create an alert. |
| `PATCH` | `/alerts/:id` | Set alert `status` to `active` or `resolved`. |
| `DELETE` | `/alerts/:id` | Delete an alert. |

Create request:

```json
{
  "type": "sos",
  "message": "SOS from dashboard",
  "location": { "lat": 28.6, "lng": 77.2 }
}
```

`type` values: `sos`, `medical`, `theft`, `lost`, `other`. `message` is optional and limited to 300 characters; coordinates are optional and range-validated.

List response (`200`):

```json
{ "data": [], "total": 0, "page": 1, "pages": 1 }
```

Defaults are `page=1` and `limit=10`. Tourists see their own alerts; admins can list all alerts.

## Places

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/places` | Search with optional `state`, `category`, `q`, `page`, and `limit`. |
| `GET` | `/places/states` | Return configured state/territory names. |
| `GET` | `/places/nearby?lat=28.6&lng=77.2` | Return nearest stored police station and hospital, with distance in km. |
| `POST` | `/places` | Create a place (**admin only**). |
| `PUT` | `/places/:id` | Update a place (**admin only**). |
| `DELETE` | `/places/:id` | Delete a place (**admin only**). |

Place create/update fields:

```json
{
  "name": "Example Hospital",
  "state": "Delhi",
  "category": "hospital",
  "description": "Optional information",
  "lat": 28.6,
  "lng": 77.2
}
```

Categories are `police`, `hospital`, `attraction`, and `embassy`. `name` and `state` are required; coordinates and description are optional. Nearby lookup searches only records with stored coordinates.

## Error Responses

| Status | Meaning |
|---|---|
| `400` | Invalid ID or invalid request state, such as expired/missing OTP |
| `401` | Missing/invalid token or incorrect OTP |
| `403` | User lacks required admin role |
| `404` | Route or requested record not found |
| `409` | Duplicate value |
| `422` | Input validation or schema validation failure |
| `429` | OTP verification attempt limit exceeded |
| `500` | Unexpected server error |

Validation response example (`422`):

```json
{
  "message": "Validation failed",
  "errors": [
    { "field": "identifier", "message": "Enter a valid 12-digit Aadhaar number" }
  ]
}
```

Other errors generally use `{ "message": "..." }`. Never use the development OTP flow or example environment secrets for production authentication.
