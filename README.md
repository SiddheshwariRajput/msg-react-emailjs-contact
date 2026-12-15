# MSG React EmailJS Contact

Responsive contact form built with React, Vite, Tailwind CSS, EmailJS Browser SDK, and Lucide icons.

## Features
- Responsive two-column contact layout
- EmailJS email submission
- Client-side validation and character count
- Sending/disabled state
- Success/error toast notifications
- Missing-configuration message
- Text and contact content centralized in `src/data/contactFormData.js`

## Setup
```bash
npm install
cp .env.example .env
```
Fill in the EmailJS Service ID, Template ID, and Public Key in `.env`, then run:
```bash
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## EmailJS template variables
Use `from_name`, `from_email`, `subject`, `phone`, and `message` in your EmailJS template. Set the recipient address in EmailJS template/service configuration.

## Deployment
Build command: `npm run build`
Publish directory: `dist`

Add the three `VITE_EMAILJS_*` environment variables to your Netlify/Vercel project settings and redeploy.

Note: Vite environment variables are bundled into client-side code. EmailJS's public key is intended for browser use; configure EmailJS allowed origins and rate limits. Do not put private credentials in VITE variables.