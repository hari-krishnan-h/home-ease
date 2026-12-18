CREATE DATABASE IF NOT EXISTS homeease_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;
USE homeease_db;

CREATE TABLE IF NOT EXISTS admins (
  admin_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS customers (
  customer_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  address VARCHAR(500)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS technicians (
  technician_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  service_category VARCHAR(80) NOT NULL,
  address VARCHAR(500),
  verified BOOLEAN NOT NULL DEFAULT FALSE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS service_categories (
  category_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  description VARCHAR(500),
  active BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS service_requests (
  request_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  customer_id BIGINT NOT NULL,
  technician_id BIGINT NULL,
  service_category VARCHAR(80) NOT NULL,
  description VARCHAR(1000) NOT NULL,
  address VARCHAR(400) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
  preferred_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  image_path VARCHAR(500),
  CONSTRAINT fk_service_request_customer FOREIGN KEY (customer_id)
    REFERENCES customers(customer_id),
  CONSTRAINT fk_service_request_technician FOREIGN KEY (technician_id)
    REFERENCES technicians(technician_id),
  CONSTRAINT chk_service_request_status CHECK (status IN
    ('PENDING','ACCEPTED','REJECTED','IN_PROGRESS','COMPLETED','PAID','CANCELLED')),
  INDEX idx_request_customer_date (customer_id, preferred_date),
  INDEX idx_request_technician_status (technician_id, status),
  INDEX idx_request_open_category (status, service_category, preferred_date, preferred_time)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS notifications (
  notification_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  user_type VARCHAR(20) NOT NULL,
  message VARCHAR(500) NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at DATETIME(6) NOT NULL,
  INDEX idx_notification_owner (user_type, user_id, is_read, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS payments (
  payment_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  request_id BIGINT NOT NULL UNIQUE,
  amount DOUBLE NOT NULL,
  payment_status VARCHAR(30) NOT NULL,
  payment_date DATETIME(6),
  CONSTRAINT fk_payment_request FOREIGN KEY (request_id)
    REFERENCES service_requests(request_id),
  CONSTRAINT chk_payment_amount CHECK (amount > 0)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS reviews (
  review_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  customer_id BIGINT NOT NULL,
  technician_id BIGINT NOT NULL,
  service_request_id BIGINT NOT NULL UNIQUE,
  rating INT NOT NULL,
  comment VARCHAR(1000),
  created_at DATETIME(6) NOT NULL,
  CONSTRAINT fk_review_customer FOREIGN KEY (customer_id)
    REFERENCES customers(customer_id),
  CONSTRAINT fk_review_technician FOREIGN KEY (technician_id)
    REFERENCES technicians(technician_id),
  CONSTRAINT fk_review_request FOREIGN KEY (service_request_id)
    REFERENCES service_requests(request_id),
  CONSTRAINT chk_review_rating CHECK (rating BETWEEN 1 AND 5),
  INDEX idx_review_technician_created (technician_id, created_at),
  INDEX idx_review_customer_created (customer_id, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ratings_reviews (
  rating_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  customer_id BIGINT NOT NULL,
  technician_id BIGINT NOT NULL,
  request_id BIGINT NOT NULL UNIQUE,
  rating INT NOT NULL,
  review VARCHAR(1000),
  created_at DATETIME(6) NOT NULL,
  CONSTRAINT fk_rating_customer FOREIGN KEY (customer_id)
    REFERENCES customers(customer_id),
  CONSTRAINT fk_rating_technician FOREIGN KEY (technician_id)
    REFERENCES technicians(technician_id),
  CONSTRAINT fk_rating_request FOREIGN KEY (request_id)
    REFERENCES service_requests(request_id),
  CONSTRAINT chk_rating_value CHECK (rating BETWEEN 1 AND 5),
  INDEX idx_rating_technician_created (technician_id, created_at),
  INDEX idx_rating_customer (customer_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS service_request_status_history (
  history_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  request_id BIGINT NOT NULL,
  old_status VARCHAR(32) NOT NULL,
  new_status VARCHAR(32) NOT NULL,
  changed_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_status_history_request FOREIGN KEY (request_id)
    REFERENCES service_requests(request_id) ON DELETE CASCADE,
  INDEX idx_status_history_request_date (request_id, changed_at)
) ENGINE=InnoDB;

INSERT IGNORE INTO service_categories (name, description, active) VALUES
  ('Plumbing', 'Leaks, taps and pipe repairs', TRUE),
  ('Electrical', 'Lighting, wiring and safe repairs', TRUE),
  ('AC repair', 'Air conditioner service and repair', TRUE),
  ('Cleaning', 'Home cleaning services', TRUE),
  ('Painting', 'Interior painting and touch-ups', TRUE),
  ('Carpentry', 'Furniture and woodwork', TRUE);

DROP TRIGGER IF EXISTS trg_service_request_status_history;
DELIMITER $$
CREATE TRIGGER trg_service_request_status_history
AFTER UPDATE ON service_requests
FOR EACH ROW
BEGIN
  IF OLD.status <> NEW.status THEN
    INSERT INTO service_request_status_history (request_id, old_status, new_status)
    VALUES (NEW.request_id, OLD.status, NEW.status);
  END IF;
END$$

DROP PROCEDURE IF EXISTS sp_open_service_requests$$
CREATE PROCEDURE sp_open_service_requests(IN requested_category VARCHAR(80))
BEGIN
  SELECT request_id, service_category, description, address, preferred_date,
         preferred_time, status
  FROM service_requests
  WHERE status = 'PENDING'
    AND technician_id IS NULL
    AND service_category = requested_category
  ORDER BY preferred_date, preferred_time;
END$$
DELIMITER ;
