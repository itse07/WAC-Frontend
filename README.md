# Women's Affairs Center Management System — Frontend

WAC is a bilingual React web interface for a Software Engineering semester project that supports humanitarian assistance across service centers in Gaza.

## Problem and solution

Women seeking assistance in Gaza may face safety risks when making repeated trips to service centers. Staff at different centers also need a shared way to check existing registrations and follow assistance requests.

Registered beneficiaries with accounts can use WAC to browse activities, apply, and track their applications remotely. The same system gives staff a shared view of registrations, eligibility decisions, and assistance records, reducing duplicate registrations and supporting coordination between centers.

## Main features

- Role-specific dashboards and navigation.
- English and Arabic interfaces with right-to-left layouts.
- Beneficiary search, identity matching, and registration.
- Project and activity management, online and in-person enrollment, and eligibility checks.
- Donor commitments, financial reporting, and delivery tracking.

| Role | Workspace |
| --- | --- |
| Administrator | Centers, registration points, accounts, donors, resources, reports, and audit history. |
| Manager | Center staff, project reviews, financial requests, and exceptions. |
| Coordinator | Projects, activities, nominations, enrollments, deliveries, and employment records. |
| Registration officer | Identity matching, beneficiary profiles, optional accounts, and in-person enrollment. |
| Accountant | Receipts, expenses, commitments, and resource balances. |
| Donor | Funding invitations, commitment decisions, and receipt history. |
| Beneficiary | Personal profile, activity applications, eligibility, and assistance history. |

## Technology and structure

React, Redux Toolkit, RTK Query, Vite, React Router, and CSS. The frontend uses the WAC backend for authentication, authorization, and eligibility decisions.

```text
src/main.jsx   Application entry point
src/app/       Store, routing, navigation, and workspace layout
src/features/  Pages and workflows grouped by domain
src/shared/    API client, localization, forms, tables, and shared UI
src/styles/    Theme and responsive styles
test/          Frontend regression tests
```

## Local setup and testing

Use Node.js 22.12 or newer. Start the [backend](https://github.com/itse07/WAC-Backend) on port 3000, then run the following commands in this repository.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the local frontend](http://localhost:5173). It uses `http://localhost:3000/api` by default. To use another API, copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` to that API's base URL, including `/api`. Vite exposes this value in the browser bundle, so it should contain only a public API URL.

```powershell
node --test test/refinements.test.js
npm.cmd run build
```

The production build is written to `dist/`.

## Deployment

Vercel serves the production frontend with `VITE_API_BASE_URL` set to the deployed WAC API. Sign in with a WAC account to access the relevant workspace. [Live frontend](https://wac-frontend-two.vercel.app) · [Backend origin](https://wac-backend-ruddy.vercel.app) · [Health check](https://wac-backend-ruddy.vercel.app/api/health) · [Backend source](https://github.com/itse07/WAC-Backend)

## Author

**Abdelrahman Nasser**, SAP ID 71582

Software Engineering, Riphah International University
