# Backend: Express + Firebase Realtime Database

## Overview
This project provides a Node.js (Express) backend that validates user profile data and stores it in Firebase Realtime Database.

### Features
- Validation (Joi) for fields you requested:
  - Fullname (no digits or special characters)
  - Location with house number, area, city, country, pincode
  - Email
  - Phone number (exactly 10 digits)
  - GitHub and LinkedIn links (URI)
  - Professional summary
  - Education: school name, field of study, date
  - Skills (array, no numbers allowed in item text)
  - Certificates: name, issuing body, date
  - Projects: name, link, description
- CRUD endpoints for users
- Simple API key auth middleware (X-API-KEY header)
- Uses Firebase Admin SDK to read/write to Realtime Database

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill values. Place your Firebase service account JSON at the path specified by `FIREBASE_SERVICE_ACCOUNT_PATH` (default `./serviceAccountKey.json`).
3. `npm start`

## Endpoints
- `POST /api/users` - create user
- `GET /api/users` - list users
- `GET /api/users/:id` - get user
- `PUT /api/users/:id` - update user
- `DELETE /api/users/:id` - delete user

## Auth
Provide `X-API-KEY: <API_KEY>` header (value from `.env`) for protected routes.

## Notes
- This repository intentionally does not include your Firebase service account. Add it locally.
- Customize validation and auth as needed for production use.
