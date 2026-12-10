CREATE TABLE IF NOT EXISTS academy_settings (
  id TINYINT UNSIGNED NOT NULL,
  applications_open TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT chk_academy_settings_singleton CHECK (id = 1)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO academy_settings (id, applications_open) VALUES (1, 1);

CREATE TABLE IF NOT EXISTS academy_applications (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  first_name VARCHAR(60) NOT NULL,
  last_name VARCHAR(60) NOT NULL,
  username VARCHAR(30) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  application_type ENUM('individual','company','school') NOT NULL,
  institution_name VARCHAR(150) NULL,
  academic_level VARCHAR(80) NOT NULL,
  specialization VARCHAR(120) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  campus ENUM('Kigali Campus','Musanze Campus','Nyagatare Campus') NOT NULL,
  has_school TINYINT(1) NOT NULL DEFAULT 1,
  has_computer TINYINT(1) NOT NULL,
  guardian_contact VARCHAR(20) NULL,
  status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  review_note VARCHAR(1000) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_academy_username (username),
  UNIQUE KEY uq_academy_email (email),
  UNIQUE KEY uq_academy_phone (phone),
  KEY idx_academy_status_created (status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
