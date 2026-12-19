# API Documentation

## Base URL

```text
http://localhost:5000/api
```

The Vite frontend calls `/api`, and `vite.config.js` proxies it to port 5000.

## Authentication

Except for authentication routes, send:

```http
Authorization: Bearer <jwt>
```

Missing or invalid tokens return `401`. Place creation, update, and deletion require the `admin` role and otherwise return `403`.

## Authentication Endpoints

### POST /auth/send-otp

Request:

```json
{
  "method": "aadhaar",
  "identifier": "234567890123"
}
```

`method` can be `aadhaar` or `digitalId`. Aadhaar identifiers must contain 12 digits; Digital IDs must contain 8-16 letters/digits.

Success:

```json
{
  "message": "OTP sent",
  "devOtp": "123456"
}
```

`devOtp` is returned only outside production.

### POST /auth/login

Request:

```json
{
  "method": "aadhaar",
  "identifier": "234567890123",
  "otp": "123456"
}
```

Success:

```json
{
  "token": "<jwt>",
  "user": {
    "name": "Tourist",
    "role": "tourist",
    "health": "Normal",
    "sharing": false
  }
}
```

## Profile

### GET /me

Returns the authenticated user.

### PATCH /me

```json
{
  "health": "Needs Attention",
  "sharing": true
}
```

Allowed health values are `Normal`, `Needs Attention`, and `Emergency`.

## Contacts

### GET /contacts

Returns contacts owned by the authenticated user, sorted by name.

### POST /contacts

```json
{
  "name": "Asha Kumar",
  "phone": "9876543210",
  "relation": "Family"
}
```

Returns `201`. The maximum is 10 contacts per user.

### PUT /contacts/:id

Updates an owned contact.

### DELETE /contacts/:id

Deletes an owned contact.

## Alerts

### GET /alerts

Query parameters:

- `status=active|resolved`
- `type=sos|medical|theft|lost|other`
- `page`
- `limit`

The response contains `data`, `total`, `page`, and `pages`.

### POST /alerts

```json
{
  "type": "sos",
  "message": "SOS from dashboard",
  "location": {
    "lat": 28.6139,
    "lng": 77.209
  }
}
```

Creating an alert sets the user's health to `Emergency`.

### PATCH /alerts/:id

```json
{
  "status": "resolved"
}
```

Resolving all active alerts for a user resets health to `Normal`.

### DELETE /alerts/:id

Deletes an owned alert. Administrators can operate across the alert scope.

## Places

### GET /places/states

Returns the configured states and union territories.

### GET /places

Query parameters:

- `state`
- `category=police|hospital|attraction|embassy`
- `q`
- `page`
- `limit`

Response:

```json
{
  "data": [],
  "total": 0,
  "page": 1,
  "pages": 1
}
```

### GET /places/nearby

```text
/places/nearby?lat=28.6139&lng=77.209
```

Returns the nearest `police` and `hospital` from the place catalog.

### POST /places

Admin-only place creation.

### PUT /places/:id

Admin-only place update.

### DELETE /places/:id

Admin-only place deletion.

## Chat

### POST /chat

Request:

```json
{
  "message": "I need help with an emergency"
}
```

Response:

```json
{
  "reply": "Press the red EMERGENCY ALERT button..."
}
```

The response is selected using keyword regex rules; it does not call an AI service.

## Error Responses

```json
{
  "message": "Validation failed",
  "errors": [
    {
      "field": "identifier",
      "message": "Enter a valid 12-digit Aadhaar number or an 8-16 character Digital ID"
    }
  ]
}
```

Common statuses:

| Status | Meaning |
|---|---|
| 400 | Invalid request or expired OTP |
| 401 | Missing, invalid, or expired authentication |
| 403 | Admin role required |
| 404 | Route or resource not found |
| 422 | Field validation failed |
| 409 | Duplicate database value |
| 500 | Unexpected server error |
