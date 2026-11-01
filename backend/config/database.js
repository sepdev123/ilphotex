import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ilphotex_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

// Test connection
export const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
};

// Initialize database tables
export const initDatabase = async () => {
  try {
    const ensureColumn = async (table, column, definition) => {
      const [columns] = await pool.execute(
        `SELECT COUNT(*) AS count FROM INFORMATION_SCHEMA.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
        [table, column]
      );
      if (columns[0].count === 0) {
        await pool.execute(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
      }
    };

    // Users table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        phone VARCHAR(20),
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'customer') DEFAULT 'customer',
        status ENUM('active', 'inactive') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    await ensureColumn('users', 'status', "ENUM('active', 'inactive') DEFAULT 'active'");
    await ensureColumn('users', 'account_type', "ENUM('individual', 'business', 'school') DEFAULT 'individual'");
    await ensureColumn('users', 'business_name', 'VARCHAR(150) NULL');
    await ensureColumn('users', 'school_name', 'VARCHAR(150) NULL');
    await ensureColumn('users', 'province', 'VARCHAR(100) NULL');
    await ensureColumn('users', 'district', 'VARCHAR(100) NULL');
    await ensureColumn('users', 'sector', 'VARCHAR(100) NULL');
    await ensureColumn('users', 'cell', 'VARCHAR(100) NULL');
    await ensureColumn('users', 'latitude', 'DECIMAL(10, 7) NULL');
    await ensureColumn('users', 'longitude', 'DECIMAL(10, 7) NULL');
    await ensureColumn('users', 'avatar_path', 'VARCHAR(255) NULL');

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS auth_otps (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        purpose ENUM('login', 'password_reset') NOT NULL,
        code_hash VARCHAR(255) NOT NULL,
        expires_at DATETIME NOT NULL,
        attempts TINYINT UNSIGNED DEFAULT 0,
        used_at DATETIME NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_auth_otps_lookup (user_id, purpose, used_at, expires_at),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    // Departments table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS departments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(50) UNIQUE NOT NULL,
        description TEXT,
        color VARCHAR(20),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Services table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS services (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        department_id INT,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
      )
    `);

    // Quotations table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS quotations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        reference_code VARCHAR(20) UNIQUE,
        customer_id INT,
        customer_name VARCHAR(100) NOT NULL,
        customer_email VARCHAR(150) NOT NULL,
        customer_phone VARCHAR(20),
        company VARCHAR(100),
        department_id INT,
        service_id INT,
        service_name VARCHAR(150),
        message TEXT NOT NULL,
        status ENUM('new', 'pending', 'under_review', 'need_more_info', 'quotation_preparing', 'quotation_sent', 'approved', 'rejected', 'in_progress', 'ready', 'dispatched', 'delivered', 'completed', 'cancelled') DEFAULT 'new',
        admin_notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE SET NULL,
        FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
        FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL
      )
    `);

    // Extend legacy quotation records into the service-request workflow.
    await ensureColumn('quotations', 'request_number', 'VARCHAR(30) UNIQUE');
    await ensureColumn('quotations', 'specific_service', 'VARCHAR(150)');
    await ensureColumn('quotations', 'quantity', 'DECIMAL(12,2)');
    await ensureColumn('quotations', 'location', 'VARCHAR(255)');
    await ensureColumn('quotations', 'preferred_start_date', 'DATE');
    await ensureColumn('quotations', 'preferred_completion_date', 'DATE');
    await ensureColumn('quotations', 'budget', 'DECIMAL(12,2)');
    await ensureColumn('quotations', 'additional_notes', 'TEXT');
    await ensureColumn('quotations', 'attachment_path', 'VARCHAR(255)');
    await ensureColumn('quotations', 'assigned_to', 'INT');
    await ensureColumn('quotations', 'progress_percent', 'TINYINT UNSIGNED DEFAULT 0');

    await pool.execute(`
      ALTER TABLE quotations
      MODIFY COLUMN status ENUM('new', 'pending', 'under_review', 'need_more_info', 'quotation_preparing', 'quotation_sent', 'approved', 'rejected', 'in_progress', 'ready', 'dispatched', 'delivered', 'completed', 'cancelled') DEFAULT 'new'
    `);

    // Operational tables required by orders, projects, finance and logistics.
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_number VARCHAR(30) UNIQUE NOT NULL,
        quotation_id INT NOT NULL,
        customer_id INT,
        status ENUM('approved', 'in_progress', 'ready', 'dispatched', 'delivered', 'completed', 'cancelled') DEFAULT 'approved',
        total_amount DECIMAL(12,2) DEFAULT 0,
        balance_due DECIMAL(12,2) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (quotation_id) REFERENCES quotations(id) ON DELETE RESTRICT,
        FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS projects (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        name VARCHAR(180) NOT NULL,
        status ENUM('planned', 'in_progress', 'review', 'completed', 'cancelled') DEFAULT 'planned',
        progress_percent TINYINT UNSIGNED DEFAULT 0,
        start_date DATE,
        due_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS news_events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type ENUM('UPDATE', 'TRAINING', 'EVENT', 'NEWS') NOT NULL DEFAULT 'NEWS',
        title VARCHAR(255) NOT NULL,
        reference_code VARCHAR(80),
        excerpt TEXT NOT NULL,
        body LONGTEXT,
        primary_photo VARCHAR(255),
        secondary_photos JSON,
        video_path VARCHAR(255),
        published_at DATETIME NOT NULL,
        created_by INT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_news_events_published (published_at, id),
        FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS invoices (
        id INT AUTO_INCREMENT PRIMARY KEY,
        invoice_number VARCHAR(30) UNIQUE NOT NULL,
        order_id INT NOT NULL,
        amount DECIMAL(12,2) NOT NULL DEFAULT 0,
        amount_paid DECIMAL(12,2) NOT NULL DEFAULT 0,
        status ENUM('unpaid', 'partially_paid', 'paid', 'void') DEFAULT 'unpaid',
        due_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        invoice_id INT NOT NULL,
        amount DECIMAL(12,2) NOT NULL,
        payment_method VARCHAR(50),
        reference VARCHAR(100) NOT NULL,
        paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE RESTRICT
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS vehicles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        plate_number VARCHAR(30) UNIQUE NOT NULL,
        type VARCHAR(80) NOT NULL,
        capacity INT,
        status ENUM('available', 'assigned', 'maintenance', 'inactive') DEFAULT 'available',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS drivers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        phone VARCHAR(20),
        vehicle_id INT,
        status ENUM('available', 'assigned', 'inactive') DEFAULT 'available',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE SET NULL
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS transport_bookings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        booking_number VARCHAR(30) UNIQUE NOT NULL,
        quotation_id INT,
        customer_id INT,
        customer_name VARCHAR(120),
        customer_email VARCHAR(150),
        customer_phone VARCHAR(30),
        pickup_location VARCHAR(255) NOT NULL,
        destination VARCHAR(255) NOT NULL,
        scheduled_at DATETIME,
        passengers INT,
        cargo_details TEXT,
        vehicle_id INT,
        driver_id INT,
        quoted_amount DECIMAL(12,2),
        customer_connected TINYINT(1) DEFAULT 0,
        status ENUM('requested', 'confirmed', 'assigned', 'on_trip', 'completed', 'cancelled') DEFAULT 'requested',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (quotation_id) REFERENCES quotations(id) ON DELETE SET NULL,
        FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE SET NULL,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE SET NULL,
        FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS transport_passengers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        booking_id INT NOT NULL,
        passenger_name VARCHAR(120) NOT NULL,
        passenger_phone VARCHAR(30) NOT NULL,
        destination VARCHAR(255) NOT NULL,
        fare_amount DECIMAL(12,2) DEFAULT 0,
        attendance ENUM('not_road', 'still_road', 'on_board', 'absent') DEFAULT 'not_road',
        FOREIGN KEY (booking_id) REFERENCES transport_bookings(id) ON DELETE CASCADE
      )
    `);
    await ensureColumn('transport_passengers', 'destination', 'VARCHAR(255)');
    await ensureColumn('transport_passengers', 'fare_amount', 'DECIMAL(12,2) DEFAULT 0');
    await ensureColumn('transport_bookings', 'customer_name', 'VARCHAR(120)');
    await ensureColumn('transport_bookings', 'customer_email', 'VARCHAR(150)');
    await ensureColumn('transport_bookings', 'customer_phone', 'VARCHAR(30)');
    await ensureColumn('transport_bookings', 'quoted_amount', 'DECIMAL(12,2)');
    await ensureColumn('transport_bookings', 'customer_connected', 'TINYINT(1) DEFAULT 0');

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS deliveries (
        id INT AUTO_INCREMENT PRIMARY KEY,
        delivery_number VARCHAR(30) UNIQUE NOT NULL,
        order_id INT,
        sender VARCHAR(120),
        receiver VARCHAR(120),
        pickup_address VARCHAR(255),
        dropoff_address VARCHAR(255),
        status ENUM('pending', 'dispatched', 'delivered', 'cancelled') DEFAULT 'pending',
        proof_of_delivery VARCHAR(255),
        delivered_at DATETIME,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS notifications (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        title VARCHAR(180) NOT NULL,
        message TEXT NOT NULL,
        read_at TIMESTAMP NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS notification_settings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        setting_key VARCHAR(80) UNIQUE NOT NULL,
        setting_value VARCHAR(20) NOT NULL DEFAULT '1',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    await pool.execute(`
      INSERT IGNORE INTO notification_settings (setting_key, setting_value) VALUES
      ('email_notifications', '1'), ('in_app_notifications', '1'), ('status_updates', '1')
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS market_categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(120) NOT NULL UNIQUE,
        slug VARCHAR(120) NOT NULL UNIQUE,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS market_products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        category_id INT,
        name VARCHAR(180) NOT NULL,
        short_description VARCHAR(255),
        description TEXT,
        price DECIMAL(12,2) NOT NULL DEFAULT 0,
        stock_quantity INT NOT NULL DEFAULT 0,
        sku VARCHAR(120),
        image_url VARCHAR(255),
        gallery_images JSON,
        video_url VARCHAR(255),
        reviews_count INT UNSIGNED NOT NULL DEFAULT 0,
        is_featured TINYINT(1) DEFAULT 0,
        is_active TINYINT(1) DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES market_categories(id) ON DELETE SET NULL
      )
    `);
    await ensureColumn('market_products', 'is_featured', 'TINYINT(1) DEFAULT 0');
    await ensureColumn('market_products', 'is_active', 'TINYINT(1) DEFAULT 1');
    await ensureColumn('market_products', 'short_description', 'VARCHAR(255)');
    await ensureColumn('market_products', 'gallery_images', 'JSON');
    await ensureColumn('market_products', 'video_url', 'VARCHAR(255)');
    await ensureColumn('market_products', 'reviews_count', 'INT UNSIGNED NOT NULL DEFAULT 0');

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS market_product_views (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        visitor_key VARCHAR(128) NOT NULL,
        viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_product_visitor (product_id, visitor_key),
        FOREIGN KEY (product_id) REFERENCES market_products(id) ON DELETE CASCADE
      )
    `);

    await pool.execute(`
      INSERT IGNORE INTO market_categories (name, slug, description) VALUES
      ('Electronics', 'electronics', 'Electronic devices and power instruments'),
      ('Components', 'components', 'Resistors, capacitors, wires and component parts'),
      ('Sensors', 'sensors', 'Detection and measurement sensors for smart systems'),
      ('Starter Kits', 'starter-kits', 'Project and learning starter kits')
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_id INT NOT NULL,
        sender_id INT NOT NULL,
        request_id INT,
        message TEXT NOT NULL,
        attachment_path VARCHAR(255),
        attachment_name VARCHAR(255),
        attachment_type VARCHAR(100),
        read_at TIMESTAMP NULL,
        resolved_at TIMESTAMP NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (request_id) REFERENCES quotations(id) ON DELETE SET NULL
      )
    `);
    await ensureColumn('messages', 'attachment_path', 'VARCHAR(255)');
    await ensureColumn('messages', 'attachment_name', 'VARCHAR(255)');
    await ensureColumn('messages', 'attachment_type', 'VARCHAR(100)');

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS audit_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        action VARCHAR(100) NOT NULL,
        entity_type VARCHAR(80),
        entity_id INT,
        details JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `);

    // Insert default departments
    await pool.execute(`
      INSERT IGNORE INTO departments (name, slug, description, color) VALUES
      ('Education', 'education', 'School systems, uniforms, books, printing, training', '#173A9B'),
      ('ICT Solutions', 'ict', 'Web, software, mobile apps, networking, CCTV, hosting', '#0879C9'),
      ('Transport', 'transport', 'School transport, hire, delivery, logistics, tours', '#2563EB'),
      ('Business', 'business', 'Marketing, branding, consultancy, training', '#4338CA')
    `);

    // Insert default services
    await pool.execute(`
      INSERT IGNORE INTO services (name, department_id) VALUES
      ('School Management Systems', 1),
      ('Books & Learning Materials', 1),
      ('Printing Services', 1),
      ('Training & Workshops', 1),
      ('Web Development & Hosting', 2),
      ('Mobile App Development', 2),
      ('Networking & CCTV', 2),
      ('Cloud & Server Solutions', 2),
      ('Cybersecurity Services', 2),
      ('School Transport Services', 3),
      ('Delivery & Logistics', 3),
      ('Tour & Travel Services', 3),
      ('Vehicle Hire', 3),
      ('Business Consultancy', 4),
      ('Marketing & Advertising', 4),
      ('Branding & Design', 4),
      ('Corporate Training', 4)
    `);

    // Insert the default admin when the database has no admin account yet.
    const bcrypt = await import('bcrypt');
    const hashedPassword = await bcrypt.hash('Admin12345$', 12);
    await pool.execute(`
      INSERT IGNORE INTO users (name, email, phone, password, role) VALUES
      ('Admin User', 'pacifiquesepa@gmail.com', '+250788000000', ?, 'admin')
    `, [hashedPassword]);

    console.log('✅ Database tables initialized');
    return true;
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    return false;
  }
};

export default pool;
