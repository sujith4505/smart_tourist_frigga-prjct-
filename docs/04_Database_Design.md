# Database Design

MongoDB collections are managed through Mongoose schemas in `server/models/`. Mongoose timestamps add `createdAt` and `updatedAt` to the main application collections.

## Collections

### `users`

| Field | Type / allowed values | Description |
|---|---|---|
| `method` | String; currently `aadhaar` | Authentication method. Required. |
| `identity` | String | SHA-256 hash of the normalized identifier; required. |
| `name` | String | Display name; defaults to `Tourist`. |
| `role` | `tourist` or `admin` | Authorization role; defaults to `tourist`. |
| `health` | `Normal`, `Needs Attention`, `Emergency` | Health state; defaults to `Normal`. |
| `sharing` | Boolean | Sharing preference; defaults to `false`. |
| `createdAt`, `updatedAt` | Date | Mongoose timestamps. |

**Index:** Unique compound index on `{ method, identity }`.

### `otps`

| Field | Type | Description |
|---|---|---|
| `method` | String | Authentication method. |
| `identifier` | String | Normalized identifier used to find the pending OTP. |
| `hash` | String | bcrypt hash of the OTP; the OTP is not stored in plain text. |
| `attempts` | Number | Failed verification attempts; defaults to `0`. |
| `expiresAt` | Date | Expiry time, set to five minutes after issue. |

**Indexes:** Unique compound index on `{ method, identifier }`; TTL index on `expiresAt`.

### `contacts`

| Field | Type | Description |
|---|---|---|
| `user` | ObjectId reference to `users` | Owner of the contact; required and indexed. |
| `name` | String | Contact name; required and trimmed. |
| `phone` | String | Contact phone number; required. |
| `relation` | String | Relationship label; defaults to `Family`. |
| `createdAt`, `updatedAt` | Date | Mongoose timestamps. |

The API limits each user to 10 contact records.

### `alerts`

| Field | Type / allowed values | Description |
|---|---|---|
| `user` | ObjectId reference to `users` | Owner of the alert; required and indexed. |
| `type` | `sos`, `medical`, `theft`, `lost`, `other` | Alert category; defaults to `sos`. |
| `message` | String, maximum 300 characters | Optional details; defaults to an empty string. |
| `location` | Object with numeric `lat` and `lng` | Optional coordinates. |
| `status` | `active` or `resolved` | Current alert state; defaults to `active`. |
| `createdAt`, `updatedAt` | Date | Mongoose timestamps. |

### `places`

| Field | Type / allowed values | Description |
|---|---|---|
| `name` | String | Required, trimmed place name. |
| `state` | String | Required state/territory name; indexed. |
| `category` | `police`, `hospital`, `attraction`, `embassy` | Required listing type. |
| `description` | String | Optional description; defaults to an empty string. |
| `lat`, `lng` | Number | Optional coordinates. |
| `createdAt`, `updatedAt` | Date | Mongoose timestamps. |

## Relationships

```text
User (1) ─── (many) Contact
User (1) ─── (many) Alert
Place: shared collection; no user reference
Otp: temporary authentication record; looked up by method + identifier
```

Contact and alert records are filtered by the authenticated user's ID. Admin alert listing is broader; tourist users only see and modify their own alerts. Place records are visible to authenticated users, while mutations are admin-only.

## Data Notes

- The user identity field contains a hash rather than the identifier in plain text.
- OTP values are bcrypt-hashed, but the OTP lookup identifier is stored in the `otps` collection for the lifetime of the OTP record.
- The seed script loads sample place records; the data is not a verified or comprehensive directory.
