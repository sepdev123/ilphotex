# ILPHOTEX LTD - Backend API

Node.js + Express + MySQL backend for the ILPHOTEX management system.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Create .env file
```bash
cp .env.example .env
```
Edit `.env` with your database credentials.

### 3. Initialize database
```bash
npm run init-db
```

### 4. Start development server
```bash
npm run dev
```

### 5. Start production server
```bash
npm start
```

The API runs at `http://127.0.0.1:5001` by default. Set `PORT` in `.env` to use a different available port.

## Default Admin Credentials
- **Email:** pacifiquesepa@gmail.com
- **Password:** Admin12345$

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/login/verify-otp` - Verify the login OTP
- `POST /api/auth/password/forgot` - Send a password reset OTP by email
- `POST /api/auth/password/reset` - Verify the reset OTP and set a new password
- `GET /api/auth/me` - Get current user

### Email / OTP configuration
Copy `.env.example` to `.env` and set valid SMTP credentials. For Gmail, enable 2-Step Verification and use a Gmail App Password as `SMTP_PASS`; a normal Gmail password will not work. The backend verifies the SMTP connection before it can deliver login and password-reset OTPs.

### Quotations
- `POST /api/quotations` - Create quotation (public)
- `GET /api/quotations` - Get all quotations (admin)
- `GET /api/quotations/:id` - Get single quotation (admin)
- `PATCH /api/quotations/:id/status` - Update status (admin)
- `DELETE /api/quotations/:id` - Delete quotation (admin)

### Customers
- `GET /api/customers` - Get all customers (admin)
- `GET /api/customers/:id` - Get single customer (admin)
- `PATCH /api/customers/:id` - Update customer (admin)
- `DELETE /api/customers/:id` - Delete customer (admin)

### Admin
- `GET /api/admin/dashboard` - Dashboard stats (admin)
- `GET /api/admin/departments` - Get departments
- `GET /api/admin/services/:departmentId` - Get services

### Transport (admin)
- `GET /api/transport` - Vehicles, drivers, bookings and deliveries
- `POST /api/transport/vehicles` - Register a vehicle
- `POST /api/transport/drivers` - Register a driver and assign a vehicle
- `POST /api/transport/bookings` - Create a transport booking
- `PATCH /api/transport/bookings/:id` - Assign vehicle/driver or update trip status
- `POST /api/transport/deliveries` - Create a delivery record
- `PATCH /api/transport/deliveries/:id` - Update delivery status and proof reference

## Security Features
- JWT authentication
- Bcrypt password hashing
- Input validation & sanitization
- CORS protection
- Role-based access control (admin/customer)
- SQL injection prevention (parameterized queries)
- XSS protection
