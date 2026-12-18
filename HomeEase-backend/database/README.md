# HomeEase MySQL database

This schema matches the Spring Boot entities in `src/main/java`. It creates the normalized HomeEase tables, indexes for customer history and technician job searches, foreign keys and checks, a request-status history trigger, and `sp_open_service_requests`.

## Create the database with MySQL Workbench

1. Start your local MySQL server and open MySQL Workbench.
2. Open `schema.sql` from this folder.
3. Run the whole script. It creates `homeease_db` and the tables, then seeds the six service categories.
4. Open `queries.sql` to try the joins, subquery, aggregates, status history, and stored procedure.

The Spring Boot app can also create its tables automatically. Running the SQL file first adds the capstone trigger, stored procedure, and explicit indexes.

## Connect Spring Boot to MySQL

In a PowerShell terminal opened in the backend folder, set your MySQL account and start the `mysql` profile:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/homeease_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your-MySQL-password"
.\mvnw.cmd -Dspring-boot.run.profiles=mysql spring-boot:run
```

Use the same account and password you use in MySQL Workbench. The backend creates its admin account on first startup. It leaves your MySQL data in place between runs.
