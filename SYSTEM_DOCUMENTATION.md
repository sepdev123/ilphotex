# ILPHOTEX LTD - System Documentation

## Table of Contents
1. [System Overview](#system-overview)
2. [Architecture](#architecture)
3. [Database Schema](#database-schema)
4. [API Reference](#api-reference)
5. [Security](#security)
6. [Color System](#color-system)
7. [Deployment](#deployment)

---

## System Overview

ILPHOTEX LTD is a full-stack management system for handling customer quotations across four departments: Education, ICT Solutions, Transport, and Business Services.

### Key Features
- Customer quotation request system
- Admin dashboard for managing quotations and customers
- Role-based access control (Admin/Customer)
- Responsive design
- Real-time statistics

---

## Architecture

### Frontend (React + Tailwind CSS)
- **Framework:** React 19 with Vite
- **Styling:** Tailwind CSS 4
- **State Management:** React Context
- **Routing:** React Router 7
- **Forms:** React Hook Form

### Backend (PHP)
- **Runtime:** PHP 8+
- **Database access:** PDO with MySQL 8 / MariaDB
- **Authentication:** JWT + Bcrypt-compatible password hashes

The Node.js/Express API has been removed. Node.js is used only for the React/Vite frontend development and build tools; PHP serves the application API.

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'customer') DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Departments Table
```sql
CREATE TABLE departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  color VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Services Table
```sql
CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  department_id INT,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
);
```

### Quotations Table
```sql
CREATE TABLE quotations (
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
  status ENUM('new', 'pending', 'approved', 'rejected') DEFAULT 'new',
  admin_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL
);
```

---

## API Reference

### Authentication

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "0788123456",
  "password": "SecurePass123"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@ilphotex.rw",
  "password": "Admin@123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@ilphotex.rw",
    "role": "admin"
  }
}
```

### Quotations

#### Create Quotation (Public)
```
POST /api/quotations
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "0788987654",
  "company": "ABC Corp",
  "department_id": 2,
  "service_name": "Web Development",
  "message": "I need a website for my business..."
}
```

#### Get All Quotations (Admin)
```
GET /api/quotations?status=all&page=1&limit=20
Authorization: Bearer <token>
```

#### Update Status (Admin)
```
PATCH /api/quotations/1/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "approved",
  "admin_notes": "Approved for development"
}
```

### Customers

#### Get All Customers (Admin)
```
GET /api/customers?page=1&limit=20&search=john
Authorization: Bearer <token>
```

### Admin

#### Dashboard Stats
```
GET /api/admin/dashboard
Authorization: Bearer <token>
```

**Response:**
```json
{
  "stats": {
    "quotations": {
      "total": 24,
      "new_count": 5,
      "pending_count": 6,
      "approved_count": 10,
      "rejected_count": 3
    },
    "customers": 156
  },
  "recentQuotations": [...],
  "departmentStats": [...],
  "monthlyStats": [...]
}
```

---

## Security

### Authentication
- JWT tokens with 24-hour expiration
- Bcrypt password hashing (12 rounds)
- Token stored in localStorage

### Input Validation
- Email format validation
- Phone number validation (Rwanda format)
- Password strength requirements
- XSS sanitization

### CSRF Protection
- CSRF token generated on login
- Token included in all API requests
- Token validated on server

### SQL Injection Prevention
- Parameterized queries throughout
- No raw SQL concatenation

### Session Security
- 30-minute inactivity timeout
- 2-minute warning before timeout
- Activity tracking (mouse, keyboard, scroll, touch)

### Rate Limiting
- 3-second cooldown between form submissions
- Per-form tracking

---

## Color System

### Brand Colors
| Color | HEX | Usage |
|-------|-----|-------|
| Navy | #12004A | Navbar, footer, sidebar, headings |
| Corporate Blue | #173A9B | Primary buttons, links, active states |
| Technology Blue | #0879C9 | CTA buttons, icons, highlights |
| Background | #F5F7FB | Page background |
| White | #FFFFFF | Cards, forms, navbar |
| Text | #172033 | Primary text |
| Muted | #64748B | Secondary text, descriptions |
| Border | #E2E8F0 | Input borders, card borders |

### Department Colors
| Department | HEX | Usage |
|------------|-----|-------|
| Education | #173A9B | Education services |
| ICT | #0879C9 | ICT services |
| Transport | #2563EB | Transport services |
| Business | #4338CA | Business services |

### Status Colors
| Status | HEX | Background |
|--------|-----|------------|
| Success/Approved | #16A34A | bg-green-50 |
| Warning/Pending | #F59E0B | bg-amber-50 |
| Danger/Rejected | #DC2626 | bg-red-50 |
| Info/New | #0879C9 | bg-sky-50 |

---

## Deployment

### Production Build (Frontend)
```bash
cd frontend
npm run build
```

### Production Start (Backend)
```bash
cd backend
NODE_ENV=production npm start
```

### Environment Variables
```env
# Server
PORT=5000
NODE_ENV=production
CLIENT_URL=https://yourdomain.com

# Database
DB_HOST=your-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=ilphotex_db

# JWT
JWT_SECRET=your-secure-random-secret
JWT_EXPIRES_IN=24h
```

---

## Support

For support, contact:
- Email: info@ilphotex.rw
- Phone: 0795975339

---

ILPHOTEX LTD - Innovate • Connect • Grow
