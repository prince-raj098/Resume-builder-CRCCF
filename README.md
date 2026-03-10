# Dynamic Resume Builder with Time-Controlled Access
Full stack web app with:
- Frontend: React + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB
- PDF: pdf-lib + PDFKit (for encryption)
- Email: Nodemailer
- WhatsApp: Twilio API

## Project Structure
- `client/` React frontend
- `server/` Node backend
  - `src/routes` API routes
  - `src/controllers` business logic
  - `src/models` MongoDB models
  - `src/middleware` custom middleware
  - `src/utils` helper services

## Features Implemented
- Dynamic resume form with:
  - Personal Info
  - Education (add/remove)
  - Work Experience (add/remove)
  - Skills
  - Projects (add/remove)
  - Certifications
- Live resume preview
- Time-controlled submission (20 minutes after backend deployment)
- Download, Print, Email resume actions
- Password format for PDF flow: `UserName-DOB`
- Email resume with attachment + password in body
- WhatsApp send via Twilio API (resend disabled after first send)
- Admin dashboard (view/edit/delete all submissions)
- REST APIs + MongoDB persistence + error handling

## Installation Commands
From project root:
1. `npm install --prefix client`
2. `npm install --prefix server`

## Environment Setup
1. Copy `server/.env.example` to `server/.env`
2. Copy `client/.env.example` to `client/.env`
3. Fill your credentials in `server/.env`

Backend `.env` sample:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/dynamic_resume_builder
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your_email@example.com
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
PUBLIC_BASE_URL=http://localhost:5000
```

Frontend `.env` sample:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Run Locally
Use two terminals:

Backend:
- `npm run dev --prefix server`

Frontend:
- `npm run dev --prefix client`

## REST APIs
- `GET /api/meta/submission-status`
- `POST /api/resumes`
- `GET /api/resumes/admin`
- `GET /api/resumes/:id`
- `PUT /api/resumes/:id`
- `DELETE /api/resumes/:id`
- `POST /api/resumes/:id/pdf`
- `GET /api/resumes/:id/pdf-file`
- `POST /api/resumes/:id/email`
- `POST /api/resumes/:id/whatsapp`

## Deployment
### Frontend on Vercel / Netlify
1. Root directory: `client`
2. Build command: `npm run build`
3. Output directory: `dist`
4. Env var: `VITE_API_BASE_URL=https://your-backend-domain/api`

### Backend on Render / Railway
1. Root directory: `server`
2. Build command: `npm install`
3. Start command: `npm start`
4. Add env vars from `server/.env.example`
5. Set `PUBLIC_BASE_URL` to deployed backend URL

## Important Notes
- Submission is accepted only in first 20 minutes after backend starts.
- Expiry message shown in UI: `Resume submission time has expired.`
- WhatsApp resend is blocked after first successful send.
