# MediSlot patient dashboard additions

Two additions were made to the existing patient dashboard:

1. **Visit preparation checklist** — an interactive checklist shown when the patient has an upcoming booked appointment. It is temporary UI state and is not sent to the server or stored as medical history.
2. **Add appointment to calendar** — downloads a standard `.ics` calendar event for the next upcoming booked appointment. The event uses the appointment's scheduled start time and does not invent a visit duration.

The existing API, authentication, routing, and backend files were left unchanged.

To run the frontend:
```bash
cd medislot/frontend
npm install
npm run dev
```

Build verification was not completed because dependency installation timed out in this environment. Please run `npm run build` locally before deployment.
