# Requirements

## Functional Requirements

### Authentication

- The user can choose Aadhaar or Digital ID login.
- Aadhaar identifiers must contain 12 digits beginning with 2-9.
- Digital IDs must contain 8-16 letters or digits.
- The system generates a six-digit OTP, hashes it with bcrypt, and stores it temporarily.
- Development responses expose `devOtp`; production responses do not.
- Successful login returns a JWT valid for seven days.

### Dashboard

- Authenticated users can view and update health status.
- Authenticated users can enable or disable location sharing.
- The emergency action creates an SOS alert and sets health to `Emergency`.
- Resolving all active alerts resets the associated user's health to `Normal`.

### Trusted Contacts

- Users can list, create, update, and delete their own contacts.
- Contact names require 2-50 characters.
- Indian mobile numbers must match `^[6-9][0-9]{9}$`.
- A user can store at most 10 contacts.

### Places

- Users can select a state or union territory.
- Users can filter by category and search by place name.
- Results support page and limit values.
- Authenticated users can request nearest police and hospital records.
- Administrators can create, update, and delete place records.

### Chat

- Authenticated users can submit messages up to 300 characters.
- The chatbot matches safety keywords and returns predefined guidance.

## Non-Functional Requirements

- The API returns JSON and uses HTTP status codes for errors.
- Protected endpoints require a JWT bearer token.
- Validation errors use HTTP 422 and include field-level messages.
- MongoDB is used through Mongoose.
- CORS is restricted to the configured client origin.
- Helmet adds security headers and Morgan logs API requests in non-test mode.
- The frontend uses React Router and Axios.

## Input Validation

| Area | Rule |
|---|---|
| Aadhaar | 12 digits, starts with 2-9 |
| Digital ID | 8-16 alphanumeric characters |
| OTP | Exactly six digits |
| Contact name | 2-50 characters |
| Phone | Valid Indian 10-digit mobile number |
| Place coordinates | Latitude -90 to 90; longitude -180 to 180 |
| Chat message | 1-300 characters |

## Error Handling

- Missing bearer tokens return 401.
- Invalid or expired JWTs return 401.
- Non-admin users receive 403 for place administration.
- Invalid route parameters use 400 or 404 as appropriate.
- Validation failures return 422.
- Duplicate-key database conflicts return 409.
