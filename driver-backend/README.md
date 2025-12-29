# LocalRider Driver Backend (Scaffold)

This is a starter scaffold for the driver backend (Express + TypeScript + MongoDB).

Features included in the scaffold:
- JWT-based auth + refresh
- OTP dev fallback service
- Rider & User OTP endpoints (`/api/riders/*` and `/api/users/*`)
- Mongoose models for basic entities
- Socket.io bootstrapped
- Dockerfile + docker-compose for local dev
- OpenAPI skeleton (`openapi.yaml`)

Quick start (PowerShell):

```powershell
cd "C:\Users\Lenovo\Downloads\localrider-main\driver-backend"
npm install
Copy-Item .env.example .env
# edit .env to set real secrets
npm run dev
```

Or using docker-compose:

```powershell
cd "C:\Users\Lenovo\Downloads\localrider-main\driver-backend"
docker-compose up --build
```

Next steps: wire SMS provider (Twilio) in `src/services/otpService.ts`, integrate real payment provider, add admin flows and full ride assignment logic.
