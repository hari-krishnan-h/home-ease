# HomeEase backend

Spring Boot REST API for the HomeEase React app. This backend includes customer and technician registration/login, JWT authentication, admin verification, booking lifecycle updates, reviews, notifications, payment records, file uploads, and starter service categories.

## Requirements

- Java 17 or newer
- Internet access for the first run so Maven can download the build tools and dependencies

## Start it on Windows

Open PowerShell in this folder (the folder containing `pom.xml`) and run:

```powershell
.\mvnw.cmd spring-boot:run
```

The API starts at `http://localhost:8080`. The first startup creates a local H2 database under `data/`, creates six sample service categories, and creates the admin account below. Keep this terminal open while using HomeEase.

## Connect the frontend

In the frontend folder, copy `.env.example` to `.env` and keep this setting:

```text
VITE_API_BASE_URL=http://localhost:8080
```

Then run `npm run dev` in the frontend folder and open `http://localhost:5173`. Register a customer account to start booking. Professional accounts must be verified by an admin before they can sign in.

## Local admin sign-in

- Email: `admin@homeease.local`
- Password: `HomeEaseDemoAdmin2026!`

Open `/admin/login` in the frontend to review technician applications and manage service categories. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables before starting the backend if you want different local credentials.

## Connect to MySQL

Run `database/schema.sql` in MySQL Workbench first. It creates the database, tables, indexes, constraints, status-history trigger, stored procedure, and starter categories. Then open PowerShell in this backend folder, set your local MySQL credentials, and start the MySQL profile:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/homeease_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your-mysql-password"
.\mvnw.cmd -Dspring-boot.run.profiles=mysql spring-boot:run
```

The backend uses a local H2 database by default. To use your MySQL database, start it with the `mysql` profile as shown above. The JWT secret can be changed with `JWT_SECRET`. Uploaded service-request photos are stored under `uploads/service-requests/` by default; set `UPLOAD_DIR` to change that location.

Switching from H2 to MySQL starts a separate database; existing H2 accounts and requests are not copied automatically. Register accounts again in the MySQL-backed app unless you plan to migrate that data.

See `database/README.md` for the Workbench steps and SQL exercises.

## DSA showcase

After admin sign-in, open **DSA Lab** from the admin dashboard to run the Java demonstrations on current bookings and categories. See `docs/DSA-Walkthrough.md` for algorithms, complexity, and viva prompts.

## Useful endpoints

- `POST /api/customers` and `POST /api/customers/login`
- `POST /api/technicians` and `POST /api/technicians/login`
- `POST /api/service-requests`; `GET /api/service-requests/customer/{customerId}`
- `GET /api/technicians/requests?serviceCategory=Plumbing`
- `PUT /api/technicians/requests/{requestId}/status?technicianId=1&status=ACCEPTED`
- `GET /api/notifications?userId=1&userType=CUSTOMER`
- `GET /api/reviews/technician/{technicianId}`
- `GET /api/payments/customer/{customerId}`
- `POST /api/payments/demo-checkout?requestId=1` records a clearly labeled simulated payment for a completed job; it does not charge real money.
- `GET /api/dsa/showcase` returns the admin-only DSA examples for current HomeEase data.

Protected endpoints require `Authorization: Bearer <token>`. The frontend adds this token after a successful sign-in.
