# Known Limitations

## Current Limitations

- **Demo OTP only:** There is no SMS provider. In non-production mode, the OTP is returned by the API and displayed on the login screen.
- **Prototype identity flow:** The application accepts an Aadhaar-format number but is not connected to Aadhaar services and should not be treated as official authentication.
- **Admin seed/login mismatch:** The seed script creates an admin with `method: "digitalId"`, while the User model and authentication route accept only `aadhaar`. Consequently, the seeded admin cannot sign in through the current login flow and admin-only place management cannot be accessed through that seeded account.
- **Location sharing:** The profile stores a sharing preference; it does not continuously share live location with trusted contacts.
- **Nearby assistance:** Nearby search uses stored place records and their coordinates. It does not use a live map provider or contact emergency services.
- **Limited place data:** Seed data covers only some places and regions. Search results are not an exhaustive or verified directory.
- **Translation coverage:** English, Hindi, and Tamil have translated strings. Other language selections fall back to English.
- **No dispatch guarantee:** Alerts are records in the application and are not delivered to police, hospitals, or emergency responders.
- **Manual test reporting:** UI screenshots are included, but there is no separate manual test execution report or defect history.
- **Developer configuration:** The backend requires a valid MongoDB URI and private JWT secret. Example values must be replaced for any deployed environment.

## Future Improvements

- Integrate a secure OTP delivery provider and appropriate identity-verification process.
- Resolve and test the admin provisioning/login flow.
- Implement permission-based, explicit live-location sharing with trusted contacts and appropriate privacy controls.
- Add verified, maintained place data and an appropriate mapping/geolocation service.
- Complete translation coverage and accessibility review.
- Add tests for remaining API authorization, profile, and place behaviors, plus frontend workflows.
- Add deployment hardening, monitoring, and documented operational procedures.

## Conclusion

The project demonstrates a MERN implementation of tourist-facing profile, contact, alert, and place-search workflows. Its main value is educational: it illustrates React-to-Express communication, JWT protection, Mongoose data modelling, validation, and automated API testing. The limitations above must be resolved before treating it as a production safety service.
