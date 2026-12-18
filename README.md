# HomeEase

**A full-stack home services platform connecting customers with verified local technicians.**

HomeEase brings service booking, technician onboarding, job tracking, reviews, notifications, and payment records into one application. It is a capstone project built with React, Spring Boot, and MySQL.

> **Demo note:** The checkout flow is simulated for demonstration. It records a payment in the application and does not charge real money.

## Features

### Customers

- Register and sign in securely.
- Request plumbing, electrical, AC repair, cleaning, and other home services.
- Add a service address, preferred schedule, notes, and optional photos.
- Follow a request through its status updates.
- Review completed work and view service and payment history.

### Technicians

- Register with their service category and profile details.
- Browse and accept matching service requests.
- Update job progress as work moves forward.
- Receive verification from an administrator before providing services.

### Administrators

- Review technician applications and manage verification.
- View platform activity and manage service categories.
- Explore the DSA Lab, which demonstrates Java algorithms and data structures using HomeEase service data.

## Service lifecycle

`PENDING → ACCEPTED → IN_PROGRESS → COMPLETED → PAID`

Customers can submit a review after a service is completed. The demo checkout marks an eligible completed request as paid without processing a real transaction.

## Technology

| Area | Tools |
| --- | --- |
| Frontend | React, React Router, Vite |
| Backend | Java 17, Spring Boot, Spring Security, REST APIs, JPA/Hibernate |
| Authentication | JWT bearer tokens |
| Database | MySQL 8 for the MySQL profile; H2 for local development |
| SQL | Relational schema, constraints, indexes, trigger, and stored procedure |
| Algorithms | Java search and sorting, hashing, linked list, stack, queue, recursion, and binary search tree |

## Project layout

```text
home-ease/
├── HomeEase-frontend/       # React application
└── HomeEase-backend/        # Spring Boot API, SQL schema, and DSA walkthrough
```

## Run locally

### Requirements

- Node.js 20.19 or newer (Node.js 22 recommended)
- Java 17 or newer
- MySQL 8 if you want to use the MySQL profile; the backend can also run with its local H2 database

### 1. Start the backend

Open PowerShell in `HomeEase-backend` and run:

```powershell
.\mvnw.cmd spring-boot:run
```

The API starts at `http://localhost:8080`.

### 2. Configure and start the frontend

Open another terminal in `HomeEase-frontend`:

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Open the local URL Vite prints in the terminal (usually `http://localhost:5173`). The `.env` file is for local configuration and should not be committed.

### 3. Use the MySQL profile

First run `HomeEase-backend/database/schema.sql` in MySQL Workbench. Then open PowerShell in `HomeEase-backend`, set the database values for your machine, and start Spring Boot:

```powershell
$env:SPRING_PROFILES_ACTIVE = "mysql"
$env:DB_USERNAME = "your-mysql-username"
$env:DB_PASSWORD = "your-mysql-password"
$env:FRONTEND_ORIGIN = "http://localhost:5173"
.\mvnw.cmd spring-boot:run
```

If Vite starts on a different port, set `FRONTEND_ORIGIN` to that exact frontend origin. Keep database passwords, the JWT signing secret, and administrator credentials in environment variables; never commit them. Replace development defaults before deploying the backend.

More SQL setup notes and exercises are in `HomeEase-backend/database/README.md`. The DSA explanations and complexity notes are in `HomeEase-backend/docs/DSA-Walkthrough.md`.

## Example API routes

- `POST /api/customers` and `POST /api/customers/login`
- `POST /api/technicians` and `POST /api/technicians/login`
- `POST /api/service-requests`
- `GET /api/technicians/requests?serviceCategory=Plumbing`
- `GET /api/payments/customer/{customerId}`
- `POST /api/payments/demo-checkout?requestId={requestId}` (simulated payment)
- `GET /api/dsa/showcase` (admin access required)

Protected API routes use a JWT in the `Authorization: Bearer <token>` header. The React app adds the token after a successful sign-in.

## Notes for deployment

- Configure strong, unique production values for `JWT_SECRET`, `ADMIN_PASSWORD`, and database credentials.
- Configure CORS with the deployed frontend origin.
- Service-request images are stored on the backend filesystem by default; use persistent storage for a hosted deployment.
- The payment feature is a demo and is not connected to a payment provider.

## Learning outcomes

HomeEase demonstrates a layered Spring Boot API, React components and routing, JWT-based authentication, relational database design, SQL routines, and practical DSA examples tied to service-management data.
