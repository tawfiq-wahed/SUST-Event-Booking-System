CREATE DATABASE IF NOT EXISTS sust_event_booking
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sust_event_booking;

CREATE TABLE IF NOT EXISTS users (
  id                  INT AUTO_INCREMENT PRIMARY KEY,
  name                VARCHAR(120) NOT NULL,
  registration_number VARCHAR(50)  NOT NULL UNIQUE,
  email               VARCHAR(150) NOT NULL UNIQUE,
  password_hash       VARCHAR(255) NOT NULL,
  role                ENUM('student','batch-cr','club-representative','admin') NOT NULL DEFAULT 'student',
  batch               VARCHAR(20)  NOT NULL DEFAULT '',
  phone               VARCHAR(30)  NOT NULL DEFAULT '',
  department          VARCHAR(120) NOT NULL DEFAULT '',
  status              ENUM('active','inactive') NOT NULL DEFAULT 'active',
  status_updated_at   DATETIME NULL,
  created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS venues (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(150) NOT NULL,
  capacity     INT NOT NULL,
  location     VARCHAR(200) NOT NULL,
  image        TEXT NULL,
  facilities   JSON NULL,
  availability VARCHAR(30) NOT NULL DEFAULT 'Available',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS bookings (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  user_id       INT NOT NULL,
  venue_id      INT NOT NULL,
  event_title   VARCHAR(200) NOT NULL,
  organizer     VARCHAR(200) NOT NULL,
  category      VARCHAR(80)  NOT NULL DEFAULT 'Campus Event',
  booking_date  DATE NOT NULL,
  booking_end_date DATE NULL,
  start_time    TIME NOT NULL,
  end_time      TIME NOT NULL,
  time_label    VARCHAR(255) NOT NULL,
  attendees     INT NOT NULL,
  purpose       TEXT NOT NULL,
  poster_url    TEXT NULL,
  poster_key    CHAR(36) NULL UNIQUE,
  poster_mime   VARCHAR(40) NULL,
  poster_data   LONGBLOB NULL,
  status        ENUM('Pending','Approved','Rejected','Cancelled') NOT NULL DEFAULT 'Pending',
  event_created TINYINT(1) NOT NULL DEFAULT 0,
  event_id      VARCHAR(50) NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_booking_user  FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE,
  CONSTRAINT fk_booking_venue FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  INDEX idx_booking_lookup (venue_id, booking_date, status),
  INDEX idx_booking_user (user_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS booking_slots (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  booking_id  INT NOT NULL,
  start_time  TIME NOT NULL,
  end_time    TIME NOT NULL,
  label       VARCHAR(60) NOT NULL,
  CONSTRAINT fk_slot_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS notifications (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT NOT NULL,
  booking_id  INT NULL,
  title       VARCHAR(150) NOT NULL,
  message     TEXT NOT NULL,
  type        ENUM('info','success','error','warning') NOT NULL DEFAULT 'info',
  is_read     TINYINT(1) NOT NULL DEFAULT 0,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_notif_user (user_id, is_read)
) ENGINE=InnoDB;
