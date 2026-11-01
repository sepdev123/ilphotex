# ILPHOTEX LTD - Management System

A complete full-stack management system for ILPHOTEX LTD, featuring Education, ICT, Transport, and Business services.

## Tech Stack

### Frontend
- **React 19** - UI framework
- **Tailwind CSS 4** - Styling
- **React Router 7** - Routing
- **React Hook Form** - Form handling
- **Chart.js** - Data visualization
- **React Icons** - Icons

### Backend
- **Node.js** - Runtime
- **Express 5** - Web framework
- **MySQL 8** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## Quick Start

### Prerequisites
- Node.js 18+
- MySQL 8+

### 1. Clone and Setup

```bash
# Navigate to project
cd ilphotex
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MySQL credentials
npm run init-db
npm run dev
```

### 3. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5001/api

## Default Admin Login

- **Email:** admin@ilphotex.rw
- **Password:** Admin@123

## Project Structure

```
ilphotex/
├── frontend/                 # React frontend
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── layout/      # Navbar, Footer, Sidebar
│   │   │   └── ui/          # UI components
│   │   ├── context/         # React context
│   │   ├── pages/           # Page components
│   │   │   ├── admin/       # Admin pages
│   │   │   ├── auth/        # Login, Register
│   │   │   └── public/      # Public pages
│   │   └── utils/           # Utilities
│   └── package.json
│
└── backend/                 # Node.js backend
    ├── config/              # Configuration
    ├── middleware/           # Auth & validation
    ├── routes/              # API routes
    ├── scripts/             # Database scripts
    └── package.json
```

## Features

### Public Website
- Homepage with hero section
- Services catalog (Education, ICT, Transport, Business)
- About page
- Contact form
- Quotation request form

### Admin Dashboard
- Dashboard with statistics
- Quotation management
- Customer management
- Reports
- Settings

### Security
- JWT authentication
- Password hashing (bcrypt)
- Input validation & sanitization
- XSS protection
- CSRF protection
- SQL injection prevention
- Session timeout
- Rate limiting
- Role-based access control

## API Documentation

See [backend/README.md](backend/README.md) for complete API documentation.

## Color System

See [frontend/src/index.css](frontend/src/index.css) for the complete ILPHOTEX color system.

| Color | HEX | Usage |
|-------|-----|-------|
| Navy | #4917ec | Brand, navbar, footer |
| Blue | #173A9B | Primary buttons, links |
| Light Blue | #0879C9 | CTA, highlights |
| Background | #F5F7FB | Page background |
| Success | #16A34A | Approved status |
| Warning | #F59E0B | Pending status |
| Danger | #DC2626 | Error, rejected |

## License

ILPHOTEX LTD - All rights reserved
