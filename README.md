# Social Growth — Digital Marketing Agency Website

A responsive, multi-page agency website built with React, Vite, Tailwind CSS v4, React Router and Lucide icons.

## Pages
- Home (`/`)
- About (`/about`)
- Services (`/services`)
- Portfolio (`/portfolio`)
- Contact (`/contact`)

## Run locally

1. Install Node.js (LTS).
2. Extract this project folder.
3. Open the folder in VS Code.
4. Open Terminal and run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Before publishing for the agency
1. Confirm the agency's approved logo, brand colours and exact business details.
2. Add a verified WhatsApp number and official email in `src/pages/Contact.jsx`:
   - `WHATSAPP_NUMBER` should contain country code and digits only, e.g. `919876543210`.
   - `EMAIL_ADDRESS` should be the approved business email.
3. Replace concept portfolio entries with approved real projects. Do not present demo concepts as client work.
4. Confirm services, address, social links, team details and all claims with the company.
5. Add a real backend or form service if enquiries need to be stored and managed.

## Deployment (Vercel)
- Push the project to GitHub.
- In Vercel, import the repository.
- Framework preset: Vite.
- Build command: `npm run build`.
- Output directory: `dist`.
- Deploy.

## Important notes
- The contact form validates the required fields and opens WhatsApp or the visitor's email app once verified contact details are configured.
- The contact form does not currently store submissions in a database.
- Portfolio entries and dashboard-style graphics are illustrative demo content, not verified company results.
- Confirm the company's actual address and public contact details before publishing.
