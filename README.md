# Tourist Safety - MERN

Tourist Safety is a web application prototype for travel safety information and basic emergency-support workflows. Tourists can sign in using a demo OTP, view health status, manage trusted contacts, create emergency alerts, search places, and find nearby assistance using the sample place data.

> **Notice:** This is an educational prototype, not an official Government of India service or an emergency dispatch system.

**Developer:** Sujith S.

## Features and Functionality

- Aadhaar-format login with OTP-based demo authentication.
- Emergency alert creation, alert history and filtering, and health status updates.
- Health monitor and location-sharing preference.
- Trusted contacts management (maximum 10 contacts per user).
- Place search by state, name, and category.
- Nearby police station and hospital lookup using browser location and seeded place coordinates.
- Safety tips and a multilingual interface (English, Hindi, Tamil translations; other languages fall back to English).
- JWT-protected API with request validation.
- Admin-only place management API.

## Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React 18, React Router, Vite, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| Validation / middleware | express-validator, Helmet, CORS, Morgan |
| Testing | Jest, Supertest, mongodb-memory-server |

## Application Architecture

```mermaid
flowchart LR
    Tourist[Tourist / Admin] -->|Browser| Client[React + Vite]
    Client -->|Axios /api requests| Server[Express API]
    Server --> Routes[Routes, validation, JWT auth]
    Routes --> Controllers[Controllers]
    Controllers -->|Mongoose| Mongo[(MongoDB)]
```

The frontend is in `client/`; the Express API, routes, controllers, models, and tests are in `server/`. In development, Vite proxies `/api` requests to `http://localhost:5000`. All API routes except OTP send/login require a Bearer token.

## Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB (local instance or a connection URI)
- Git

Clone the repository and install backend dependencies. Replace `<repository-url>` with the Git repository URL:

```powershell
git clone <repository-url>
Set-Location <cloned-repository-folder>
Set-Location server
npm install
Copy-Item .env.example .env
```

Edit `server/.env` and set your MongoDB connection and a private JWT secret:

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/tourist-safety
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
```

Install client dependencies in a second terminal:

```powershell
Set-Location <path-to-cloned-repository>\client
npm install
```

Do not use the example JWT secret in a deployed environment. Keep `.env` private.

## Running the Application

1. Start MongoDB and confirm `server/.env` contains a valid `MONGO_URI`.
2. In a terminal, start the backend:

   ```powershell
   Set-Location <path-to-cloned-repository>\server
   npm run dev
   ```

3. In a second terminal, start the frontend:

   ```powershell
   Set-Location <path-to-cloned-repository>\client
   npm run dev
   ```

4. Open the Vite URL shown in the client terminal (usually `http://localhost:5173`).
5. To load sample place data, run `npm run seed` from the `server` directory.
6. To run backend API tests, run `npm test` from the `server` directory.

In development, the OTP is returned in the API response and displayed on the login screen; no SMS gateway is configured. The seed script's admin login method does not match the currently supported login method, so the seeded admin cannot sign in through the current UI.

## Screenshots and Demonstration

These screenshots show the login page, dashboard, place search, language options, and an emergency-alert result:

### Login

![Tourist Safety login screen](docs/screenshots/login.png)

### Dashboard

![Tourist Safety dashboard](docs/screenshots/dashboard.png)

### Place search

![Place search with category filters](docs/screenshots/place-search.png)

### Emergency alert

![Dashboard after an emergency alert](docs/screenshots/emergency-alert.png)

### Language selector

![Available language choices](docs/screenshots/language-selector.png)

## AI Development Experience - Code0

Code0 was used for a coordinated cleanup task recorded in the repository's `.code0` task note: remove the chatbot endpoint and frontend widget consistently, then start the backend before the frontend and verify that the application runs. The task was broken into these development activities:

1. **Remove the chatbot backend endpoint.** Code0's recorded task called for removing the chatbot endpoint so the backend would start cleanly.
2. **Remove the frontend chatbot widget and references.** The cleanup covered both server and client sides to avoid leaving a UI component calling a removed endpoint.
3. **Start and check the backend first.** This followed the recorded verification order and checked that the API process started cleanly.
4. **Start the frontend and verify the app output.** The supplied screenshots document the login screen, dashboard, place search, language choices, and alert feedback after the cleanup.

The scope and verification order above are from the recorded Code0 task. The screenshots are visual evidence of the app output; they do not represent automated test results. Backend API tests can be run separately with `npm test` in `server/`.

## Further Documentation

- [Project overview](docs/01_Project_Overview.md)
- [Requirements](docs/02_Requirements.md)
- [System architecture](docs/03_System_Architecture.md)
- [Database design](docs/04_Database_Design.md)
- [API documentation](docs/05_API_Documentation.md)
- [Testing documentation](docs/06_Testing_Documentation.md)
- [Code0 usage record](docs/07_Code0_Usage.md)
- [Known limitations](docs/08_Known_Limitations.md)-
  
Tasks:Tasks
 1.Rewrite README and create accurate project documentation
 2. remove chat feature 
 3. test and run the application 

github repository link:https://github.com/sujith4505/smart_tourist_frigga-prjct-.git
