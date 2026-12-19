# Project Overview

## Project

**Tourist Safety - MERN** is an educational web application prototype that puts tourist safety information and basic emergency-support features in one interface.

- **Developer:** Sujith S.
- **Purpose:** Provide a dashboard for safety status, trusted contacts, emergency-alert records, and tourist place/assistance lookup.
- **Intended users:** Tourists using the dashboard and administrators managing place listings.
- **Project status:** Prototype; it is not an official Government of India product or an emergency dispatch service.

## Problem Statement

While travelling, people may need to find nearby assistance, record an emergency, or keep contact information and health status accessible. This prototype demonstrates how those functions can be combined in a web application.

## Main Features

- Aadhaar-format identifier login using demo OTP authentication.
- Authenticated user profile with health status and location-sharing preference.
- Trusted-contact create, read, update, and delete operations (up to 10 contacts per user).
- Emergency alerts with type/status filters and status updates.
- Place search by state, category, and name; nearby police/hospital lookup from the stored sample dataset.
- Admin-only place management API.
- English, Hindi, and Tamil translated UI strings; other listed language choices fall back to English.
- Request validation and JSON API errors.

See [Requirements](02_Requirements.md), [System Architecture](03_System_Architecture.md), and [Known Limitations](08_Known_Limitations.md) for more detail.
