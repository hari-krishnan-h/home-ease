# HomeEase Backend

Spring Boot REST API for the HomeEase home services platform. It provides customer and technician accounts, JWT authentication, service requests, technician verification, reviews, notifications, payment records, image uploads, and an admin DSA showcase.

## Requirements

- Java 17 or newer
- Internet access on the first run so Maven can download dependencies
- MySQL 8 for the MySQL profile (optional for local development; H2 is the default)

## Run with the local H2 database

From this folder, the one containing `pom.xml`, run:

```powershell
.\mvnw.cmd spring-boot:run
```

The API starts at `http://localhost:8080`. The app creates its local H2 database under `data/` and loads starter service categories. Keep the terminal open while using the frontend.

## Connect the React frontend

In `HomeEase-frontend`, copy `.env.example` to `.env` and keep the local API URL:

```text
VITE_API_BASE_URL=http://localhost:8080
```

Then run `npm install` and `npm run dev` in the frontend folder. Open the local address printed by Vite and register a customer account. Technician accounts require administrator verification before they can provide services.

## Use MySQL

1. Run `database/schema.sql` in MySQL Workbench.
2. In PowerShell in this backend folder, set your database values and select the MySQL profile:

```powershell
$env:SPRING_PROFILES_ACTIVE = "mysql"
$env:DB_USERNAME = "your-mysql-username"
$env:DB_PASSWORD = "your-mysql-password"
$env:FRONTEND_ORIGIN = "http://localhost:5173"
.\mvnw.cmd spring-boot:run
```

If Vite uses another port, set `FRONTEND_ORIGIN` to the exact frontend origin. The MySQL profile uses the `homeease_db` database by default. Changing from H2 to MySQL starts a separate database; existing H2 accounts and requests are not copied over automatically.

## Admin setup and security

The application creates a local demo administrator if the configured email does not already exist. Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` environment variables before startup to use your own local values. Changing these variables later does not update an existing database row.

Before deploying, set unique production values for `ADMIN_PASSWORD`, `JWT_SECRET`, and the database credentials. Do not use development defaults on an internet-accessible service. Never commit passwords, tokens, or local `.env` files.

## SQL and DSA material

- `database/README.md` explains the schema, MySQL Workbench setup, and SQL exercises.
- `docs/DSA-Walkthrough.md` explains the admin DSA Lab and algorithm complexity.

The DSA Lab is available to administrators from the frontend dashboard. It demonstrates searching, sorting, hashing, a linked list, stack, queue, recursion, and a binary search tree using HomeEase data.

## Payment and uploads

The checkout endpoint is a simulated demo flow. It records a payment and updates the request status; it does not process a real charge. Uploaded service-request images are stored under `uploads/service-requests/` by default. Set `UPLOAD_DIR` to change the local path; use persistent storage when hosting the application.

## Example API routes

- `POST /api/customers` and `POST /api/customers/login`
- `POST /api/technicians` and `POST /api/technicians/login`
- `POST /api/service-requests`
- `GET /api/technicians/requests?serviceCategory=Plumbing`
- `GET /api/payments/customer/{customerId}`
- `POST /api/payments/demo-checkout?requestId={requestId}`
- `GET /api/dsa/showcase` (admin access required)

Protected routes use `Authorization: Bearer <token>`.
