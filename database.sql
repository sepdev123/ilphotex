-- ILPHOTEX production schema for MySQL 8.0+ / MariaDB 10.6+
-- Select your cPanel database before importing this file.
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','super_admin','customer','customer_support','marketing','developer') NOT NULL DEFAULT 'customer',
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  account_type ENUM('individual','business','school') NOT NULL DEFAULT 'individual',
  business_name VARCHAR(150) NULL,
  school_name VARCHAR(150) NULL,
  province VARCHAR(100) NULL,
  district VARCHAR(100) NULL,
  sector VARCHAR(100) NULL,
  cell VARCHAR(100) NULL,
  latitude DECIMAL(10,7) NULL,
  longitude DECIMAL(10,7) NULL,
  avatar_path VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS auth_otps (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  purpose ENUM('login','registration','password_reset') NOT NULL,
  code_hash VARCHAR(255) NOT NULL,
  expires_at DATETIME NOT NULL,
  attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
  used_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_auth_otps_lookup (user_id,purpose,used_at,expires_at),
  CONSTRAINT fk_auth_otps_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE users
  MODIFY COLUMN role ENUM('admin','super_admin','customer','customer_support','marketing','developer') NOT NULL DEFAULT 'customer';

ALTER TABLE auth_otps
  MODIFY COLUMN purpose ENUM('login','registration','password_reset') NOT NULL;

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

CREATE TABLE IF NOT EXISTS academy_gallery (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(160) NOT NULL,
  caption VARCHAR(1000) NULL,
  image_path VARCHAR(255) NOT NULL,
  created_by INT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_academy_gallery_created (created_at, id),
  CONSTRAINT fk_academy_gallery_admin FOREIGN KEY (created_by) REFERENCES users(id)
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS recent_documents (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(150) NOT NULL,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  published_year YEAR NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  cover_path VARCHAR(255) NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 0,
  is_default TINYINT(1) NOT NULL DEFAULT 0,
  created_by INT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_recent_documents_slug (slug),
  KEY idx_recent_documents_published (is_published, created_at, id),
  CONSTRAINT fk_recent_documents_admin FOREIGN KEY (created_by) REFERENCES users(id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO recent_documents
  (slug,title,description,published_year,file_path,cover_path,is_published,is_default,created_by)
VALUES
  (
    'internal-internship-program-curriculum',
    'ILPHOTEX Academy Internal Internship Program: Course Guide',
    'A practical guide to the internship learning tracks, course topics, hands-on activities, and project outcomes.',
    YEAR(CURRENT_DATE),
    '/recent-documents/internal-internship-program-curriculum.pdf',
    '/recent-documents/internal-internship-program-cover.svg',
    1,
    1,
    NULL
  ),
  (
    'ilphotex-company-solutions-guide',
    'ILPHOTEX LTD: Company Solutions Guide',
    'An illustrated overview of custom school and business systems, payment workflows, mobile apps, online commerce, logistics, and other digital solutions ILPHOTEX can plan with organizations.',
    YEAR(CURRENT_DATE),
    '/recent-documents/ilphotex-company-solutions-guide.pdf',
    '/recent-documents/ilphotex-company-solutions-guide-cover.svg',
    1,
    0,
    NULL
  ),
  (
    'inoni-school-management-system-guide',
    'INONI School Management System: Coming Soon',
    'An English-language launch overview of INONI by ILPHOTEX: school portals, academic and finance management, SDMS integration, bank fee payments, protected information handling, and free access through ILPHOTEX education support.',
    YEAR(CURRENT_DATE),
    '/recent-documents/inoni-school-management-system-guide.pdf',
    '/recent-documents/inoni-school-management-system-cover.svg',
    1,
    0,
    NULL
  ),
  (
    'ilphotex-academy-academic-services-charter',
    'ILPHOTEX Academy Academic Services Charter',
    'A practical guide to ILPHOTEX Academy learning programs, admissions, assessment, learner rights and responsibilities, support, and internship pathways.',
    YEAR(CURRENT_DATE),
    '/recent-documents/ilphotex-academy-academic-services-charter.pdf',
    '/recent-documents/ilphotex-academy-academic-services-charter-cover.svg',
    1,
    0,
    NULL
  );

CREATE TABLE IF NOT EXISTS departments (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(50) NOT NULL,
  description TEXT NULL,
  color VARCHAR(20) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_departments_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS services (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  department_id INT UNSIGNED NULL,
  description TEXT NULL,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  estimated_duration_minutes SMALLINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_services_department (department_id),
  CONSTRAINT fk_services_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quotations (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  reference_code VARCHAR(20) NULL,
  request_number VARCHAR(30) NULL,
  customer_id INT UNSIGNED NULL,
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(150) NOT NULL,
  customer_phone VARCHAR(20) NULL,
  company VARCHAR(100) NULL,
  department_id INT UNSIGNED NULL,
  service_id INT UNSIGNED NULL,
  service_name VARCHAR(150) NULL,
  specific_service VARCHAR(150) NULL,
  message TEXT NOT NULL,
  quantity DECIMAL(12,2) NULL,
  location VARCHAR(255) NULL,
  preferred_start_date DATE NULL,
  preferred_completion_date DATE NULL,
  budget DECIMAL(12,2) NULL,
  additional_notes TEXT NULL,
  attachment_path VARCHAR(255) NULL,
  status ENUM('new','pending','under_review','need_more_info','quotation_preparing','quotation_sent','approved','rejected','in_progress','ready','dispatched','delivered','completed','cancelled') NOT NULL DEFAULT 'new',
  admin_notes TEXT NULL,
  assigned_to INT UNSIGNED NULL,
  progress_percent TINYINT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_quotations_reference_code (reference_code),
  UNIQUE KEY uq_quotations_request_number (request_number),
  KEY idx_quotations_customer (customer_id),
  KEY idx_quotations_department (department_id),
  KEY idx_quotations_service (service_id),
  KEY idx_quotations_status_created (status,created_at),
  CONSTRAINT fk_quotations_customer FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_quotations_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
  CONSTRAINT fk_quotations_service FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS orders (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_number VARCHAR(30) NOT NULL,
  quotation_id INT UNSIGNED NOT NULL,
  customer_id INT UNSIGNED NULL,
  status ENUM('approved','in_progress','ready','dispatched','delivered','completed','cancelled') NOT NULL DEFAULT 'approved',
  total_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  balance_due DECIMAL(12,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_orders_order_number (order_number),
  KEY idx_orders_quotation (quotation_id),
  KEY idx_orders_customer (customer_id),
  CONSTRAINT fk_orders_quotation FOREIGN KEY (quotation_id) REFERENCES quotations(id) ON DELETE RESTRICT,
  CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS projects (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id INT UNSIGNED NOT NULL,
  name VARCHAR(180) NOT NULL,
  status ENUM('planned','in_progress','review','completed','cancelled') NOT NULL DEFAULT 'planned',
  progress_percent TINYINT UNSIGNED NOT NULL DEFAULT 0,
  start_date DATE NULL,
  due_date DATE NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_projects_order (order_id),
  CONSTRAINT fk_projects_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS project_milestones (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  project_id INT UNSIGNED NOT NULL,
  title VARCHAR(180) NOT NULL,
  description TEXT NULL,
  due_date DATE NULL,
  status ENUM('planned','in_progress','completed','cancelled') NOT NULL DEFAULT 'planned',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_project_milestones_project (project_id),
  CONSTRAINT fk_project_milestones_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS news_events (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  type ENUM('UPDATE','TRAINING','EVENT','NEWS') NOT NULL DEFAULT 'NEWS',
  title VARCHAR(255) NOT NULL,
  reference_code VARCHAR(80) NULL,
  excerpt TEXT NOT NULL,
  body LONGTEXT NULL,
  primary_photo VARCHAR(255) NULL,
  secondary_photos JSON NULL,
  video_path VARCHAR(255) NULL,
  published_at DATETIME NOT NULL,
  created_by INT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_news_events_published (published_at,id),
  KEY idx_news_events_created_by (created_by),
  CONSTRAINT fk_news_events_user FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS invoices (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  invoice_number VARCHAR(30) NOT NULL,
  order_id INT UNSIGNED NOT NULL,
  amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  amount_paid DECIMAL(12,2) NOT NULL DEFAULT 0,
  status ENUM('unpaid','partially_paid','paid','void') NOT NULL DEFAULT 'unpaid',
  due_date DATE NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_invoices_invoice_number (invoice_number),
  KEY idx_invoices_order (order_id),
  CONSTRAINT fk_invoices_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS payments (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  invoice_id INT UNSIGNED NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  payment_method VARCHAR(50) NULL,
  reference VARCHAR(100) NOT NULL,
  paid_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_payments_invoice (invoice_id),
  CONSTRAINT fk_payments_invoice FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS vehicles (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  plate_number VARCHAR(30) NOT NULL,
  type VARCHAR(80) NOT NULL,
  capacity INT NULL,
  status ENUM('available','assigned','maintenance','inactive') NOT NULL DEFAULT 'available',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_vehicles_plate_number (plate_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS drivers (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NULL,
  vehicle_id INT UNSIGNED NULL,
  status ENUM('available','assigned','inactive') NOT NULL DEFAULT 'available',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_drivers_vehicle (vehicle_id),
  CONSTRAINT fk_drivers_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS transport_bookings (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  booking_number VARCHAR(30) NOT NULL,
  quotation_id INT UNSIGNED NULL,
  customer_id INT UNSIGNED NULL,
  customer_name VARCHAR(120) NULL,
  customer_email VARCHAR(150) NULL,
  customer_phone VARCHAR(30) NULL,
  pickup_location VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  scheduled_at DATETIME NULL,
  passengers INT NULL,
  cargo_details TEXT NULL,
  vehicle_id INT UNSIGNED NULL,
  driver_id INT UNSIGNED NULL,
  quoted_amount DECIMAL(12,2) NULL,
  customer_connected TINYINT(1) NOT NULL DEFAULT 0,
  status ENUM('requested','confirmed','assigned','on_trip','completed','cancelled') NOT NULL DEFAULT 'requested',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_transport_bookings_number (booking_number),
  KEY idx_transport_bookings_quotation (quotation_id),
  KEY idx_transport_bookings_customer (customer_id),
  KEY idx_transport_bookings_vehicle (vehicle_id),
  KEY idx_transport_bookings_driver (driver_id),
  CONSTRAINT fk_transport_bookings_quotation FOREIGN KEY (quotation_id) REFERENCES quotations(id) ON DELETE SET NULL,
  CONSTRAINT fk_transport_bookings_customer FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_transport_bookings_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE SET NULL,
  CONSTRAINT fk_transport_bookings_driver FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS transport_passengers (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  booking_id INT UNSIGNED NOT NULL,
  passenger_name VARCHAR(120) NOT NULL,
  passenger_phone VARCHAR(30) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  fare_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  attendance ENUM('not_road','still_road','on_board','absent') NOT NULL DEFAULT 'not_road',
  PRIMARY KEY (id),
  KEY idx_transport_passengers_booking (booking_id),
  CONSTRAINT fk_transport_passengers_booking FOREIGN KEY (booking_id) REFERENCES transport_bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS deliveries (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  delivery_number VARCHAR(30) NOT NULL,
  order_id INT UNSIGNED NULL,
  sender VARCHAR(120) NULL,
  receiver VARCHAR(120) NULL,
  pickup_address VARCHAR(255) NULL,
  dropoff_address VARCHAR(255) NULL,
  status ENUM('pending','dispatched','delivered','cancelled') NOT NULL DEFAULT 'pending',
  proof_of_delivery VARCHAR(255) NULL,
  delivered_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_deliveries_number (delivery_number),
  KEY idx_deliveries_order (order_id),
  CONSTRAINT fk_deliveries_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS notifications (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  title VARCHAR(180) NOT NULL,
  message TEXT NOT NULL,
  read_at TIMESTAMP NULL DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_notifications_user_created (user_id,created_at),
  CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS notification_settings (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  setting_key VARCHAR(80) NOT NULL,
  setting_value VARCHAR(20) NOT NULL DEFAULT '1',
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_notification_settings_key (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS messages (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_id INT UNSIGNED NOT NULL,
  sender_id INT UNSIGNED NOT NULL,
  request_id INT UNSIGNED NULL,
  message TEXT NOT NULL,
  attachment_path VARCHAR(255) NULL,
  attachment_name VARCHAR(255) NULL,
  attachment_type VARCHAR(100) NULL,
  read_at TIMESTAMP NULL DEFAULT NULL,
  resolved_at TIMESTAMP NULL DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_messages_customer_created (customer_id,created_at),
  KEY idx_messages_sender (sender_id),
  KEY idx_messages_request (request_id),
  CONSTRAINT fk_messages_customer FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_messages_sender FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_messages_request FOREIGN KEY (request_id) REFERENCES quotations(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS support_requests (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  phone VARCHAR(30) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new','contacted','resolved') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_support_requests_status_created (status,created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS audit_logs (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(80) NULL,
  entity_id INT UNSIGNED NULL,
  details JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_audit_logs_user (user_id),
  CONSTRAINT fk_audit_logs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

INSERT IGNORE INTO departments (name,slug,description,color) VALUES
  ('Education','education','School systems, uniforms, books, printing, training','#173A9B'),
  ('ICT Solutions','ict','Web, software, mobile apps, networking, CCTV, hosting','#0879C9'),
  ('Transport','transport','School transport, hire, delivery, logistics, tours','#2563EB'),
  ('Business','business','Marketing, branding, consultancy, training','#4338CA');

INSERT IGNORE INTO services (name,department_id) VALUES
  ('School Management Systems',1),('Books & Learning Materials',1),('Printing Services',1),('Training & Workshops',1),
  ('Web Development & Hosting',2),('Mobile App Development',2),('Networking & CCTV',2),('Cloud & Server Solutions',2),
  ('Cybersecurity Services',2),('School Transport Services',3),('Delivery & Logistics',3),('Tour & Travel Services',3),
  ('Vehicle Hire',3),('Business Consultancy',4),('Marketing & Advertising',4),('Branding & Design',4),('Corporate Training',4);

INSERT IGNORE INTO notification_settings (setting_key,setting_value) VALUES
  ('email_notifications','1'),('in_app_notifications','1'),('status_updates','1');

  ('Electronics','electronics','Electronic devices and power instruments'),
  ('Components','components','Resistors, capacitors, wires and component parts'),
  ('Sensors','sensors','Detection and measurement sensors for smart systems'),
  ('Starter Kits','starter-kits','Project and learning starter kits');
