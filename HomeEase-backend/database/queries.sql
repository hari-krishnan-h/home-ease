USE homeease_db;

-- SELECT: newest customer requests
SELECT request_id, service_category, status, preferred_date, preferred_time
FROM service_requests
ORDER BY preferred_date DESC, preferred_time DESC;

-- JOIN: customer and assigned technician names for each request
SELECT sr.request_id, c.name AS customer_name, t.name AS technician_name,
       sr.service_category, sr.status
FROM service_requests sr
JOIN customers c ON c.customer_id = sr.customer_id
LEFT JOIN technicians t ON t.technician_id = sr.technician_id;

-- Subquery: technicians whose average review is above the platform average
SELECT t.technician_id, t.name,
       (SELECT AVG(r.rating) FROM reviews r
        WHERE r.technician_id = t.technician_id) AS average_rating
FROM technicians t
WHERE (SELECT AVG(r.rating) FROM reviews r
       WHERE r.technician_id = t.technician_id) >
      (SELECT AVG(rating) FROM reviews);

-- Aggregation: request demand by category and status
SELECT service_category, status, COUNT(*) AS request_count
FROM service_requests
GROUP BY service_category, status
ORDER BY request_count DESC;

-- DML example: safely test a status change inside a transaction, then undo it.
-- Replace 1 with an existing request_id before running.
-- START TRANSACTION;
-- UPDATE service_requests SET status = 'CANCELLED'
-- WHERE request_id = 1 AND status = 'PENDING';
-- SELECT * FROM service_request_status_history WHERE request_id = 1;
-- ROLLBACK;

-- Stored procedure: pending work for a specific service category
CALL sp_open_service_requests('Plumbing');

-- DDL and index examples are created by schema.sql:
-- service_requests has customer-history, technician-jobs, and open-category indexes.
-- The status-history trigger records every lifecycle change.
