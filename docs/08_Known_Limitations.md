# Known Limitations

## Authentication

- OTP delivery is simulated; no SMS or email provider is integrated.
- The development API can return `devOtp`, which is disabled in production mode.
- Aadhaar and Digital ID values are handled as demo identifiers and do not represent government identity verification.
- Aadhaar values are hashed for Aadhaar users, while the original project supports a Digital ID method as well.

## Emergency and Safety

- Emergency alerts are stored only in MongoDB.
- The application does not contact police, hospitals, ambulances, or emergency services.
- The red alert button does not replace phone calls to local emergency numbers.
- Sharing status is a database preference, not real-time location broadcasting.
- Browser location permissions may be denied or unavailable.

## Places and Geolocation

- Place records are seed/demo data and may be incomplete or approximate.
- Nearby distance uses a Haversine-style coordinate calculation.
- No external map, routing, or live facility status is integrated.
- Coordinates should be checked before use as real travel guidance.

## Chatbot

- The chatbot is keyword-based and does not use machine learning or a hosted AI service.
- It returns a small set of predefined responses.
- It may not understand spelling variations or complex user requests.

## UI and Localization

- English, Hindi, and Tamil have complete label sets in `useLang.jsx`.
- Bengali, Telugu, Marathi, Gujarati, Kannada, Malayalam, Odia, and Punjabi are listed in the language selector but use English fallback until strings are translated.
- No persistent server-side language preference is stored.

## Security and Deployment

- The application must use a strong random `JWT_SECRET` outside local development.
- `.env` is ignored and must not be committed.
- A production deployment requires HTTPS, hardened CORS configuration, rate limiting, secrets management, and database access controls.
- OTP attempt limits, hashed storage, and short expiration are implemented, but production SMS abuse controls are not.

## Testing

- Automated tests cover authentication, contacts, and alerts.
- API tests cover core happy and validation paths but do not cover every place, chat, or admin endpoint.
- Browser end-to-end tests are not included.

## Future Improvements

- Integrate a real SMS or government-approved OTP provider.
- Integrate live maps and verified local facilities.
- Add SOS dispatch and trusted-contact notifications.
- Add real-time location sharing and consent controls.
- Build a richer safety knowledge base or approved AI assistant.
- Complete translations for all supported languages.
- Add screenshots, end-to-end tests, CI, and deployment configuration.
- Add audit logging and role-based administration.
