ALTER TABLE users
  MODIFY COLUMN role ENUM('admin','super_admin','customer','customer_support','marketing','developer') NOT NULL DEFAULT 'customer';
