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
- **PHP 8+ / PDO** - Application API (`api/`)
- **MySQL 8+ / MariaDB** - Database
- **JWT** - Authentication
- **Bcrypt-compatible password hashes** - Password storage

The Node.js/Express API has been removed. Node.js is used only for the React/Vite frontend development and build tools; PHP serves the application API.

## Quick Start

### Prerequisites
- Node.js (for Vite frontend tooling)
- PHP 8+ with `pdo_mysql` and `fileinfo`
- MySQL or MariaDB (XAMPP)

### 1. Clone and Setup

```bash
# Navigate to project
cd ilphotex
```

### 2. Configure XAMPP and the PHP API

```bash
copy api\config\.env.example api\config\.env
```

Edit `api/config/.env` with the database credentials for your XAMPP MySQL database and set a unique `JWT_SECRET` of at least 32 characters. Import the repository-root `database.sql` into that database using phpMyAdmin. PHP's `pdo_mysql` and `fileinfo` extensions must be enabled.

For an existing database, run these migrations once in phpMyAdmin, in order: `database/migrations/add-super-admin-role.sql`, `database/migrations/add-company-staff-roles.sql`, `database/migrations/create-support-requests.sql`, `database/migrations/create-academy-applications.sql`, `database/migrations/create-academy-gallery.sql`, `database/migrations/create-recent-documents.sql`, `database/migrations/seed-ilphotex-solutions-guide.sql`, `database/migrations/seed-inoni-education-guide.sql`, `database/migrations/update-inoni-guide-description-english.sql`, and `database/migrations/seed-ilphotex-academy-charter.sql`.

To create the initial Super Admin, set `SUPER_ADMIN_EMAIL` and `SUPER_ADMIN_PASSWORD` in your local PowerShell session, then run `php api\scripts\create-super-admin.php` from the repository root. The script hashes the password, creates an active account, and refuses to overwrite an existing account. It does not save the credentials in the repository. Login still requires the configured email OTP.

Company staff accounts are created by a Super Admin under **Users & Roles**. Customer Support can access customer messages, customer records, requests, quotations and public help requests; Marketing can manage public news/events, Academy Gallery photos and service information; Developers can manage service information and view system settings. Super Admins manage staff roles and have unrestricted administrative access. Existing `admin` accounts have Customer Support access and should be assigned a specific role by a Super Admin.

Academy applicants use `/academy/apply` and `/academy/login`, which are separate from regular customer accounts. Their applications are reviewed at `/admin/academy-applications`; only a Super Admin can review applications or open and close applications. Applicants can sign in immediately to view their application status. Academy Gallery photos are managed at `/admin/academy-gallery`; two built-in Academy photos appear by default, and Marketing staff or a Super Admin can add or delete additional photos. Public photos appear at `/academy/gallery`.

Recent Documents are managed by a Super Admin at `/admin/recent-documents`. Upload a PDF guide, optionally add a cover image, and choose whether it is public or a draft. Published documents appear in the Recent Documents section above Our Partners and on `/recent-documents`; visitors can read or download each PDF. The database migrations seed the Academy internship curriculum, company solutions guide, INONI school-management launch guide, and ILPHOTEX Academy Academic Services Charter at `/recent-documents/internal-internship-program-curriculum.pdf`, `/recent-documents/ilphotex-company-solutions-guide.pdf`, `/recent-documents/inoni-school-management-system-guide.pdf`, and `/recent-documents/ilphotex-academy-academic-services-charter.pdf`. The INONI launch guide is in English. Regenerate the company guide and its branded cover with `node frontend\scripts\generate-ilphotex-solutions-guide.mjs`, the INONI guide and cover with `node frontend\scripts\generate-inoni-education-guide.mjs`, or the Academy charter and cover with `node frontend\scripts\generate-ilphotex-academy-charter.mjs`, from the repository root.

### 3. Install and start the frontend

```bash
cd frontend
npm install
npm run dev
```

This starts the PHP API on `http://127.0.0.1:8000` and Vite on port `5173` (or the next available port). `/api` and `/uploads` requests are proxied to PHP.

### 4. Access the Application

- Frontend: http://localhost:5173
- PHP API health check: http://127.0.0.1:8000/api/health

## cPanel Shared Hosting Deployment

The React UI is built unchanged into static files; the PHP API and MySQL schema are in the repository root. `database.sql` is the MySQL/MariaDB schema used by the PHP API.

### Build the frontend

From the repository root, run:

```sh
cd frontend
npm install
npm run build
```

The static site is generated in `frontend/dist/`. The build uses root-relative asset paths and includes the SPA rewrite file.

### Prepare the cPanel database and PHP API

1. In cPanel, create a MySQL database and database user, and grant the user all privileges on that database.
2. Import the repository-root `database.sql` into the new database using phpMyAdmin.
3. Copy `api/config/local.php.example` to `api/config/local.php`. Set the cPanel database host/name/user/password, a unique random `jwt_secret` (at least 32 characters), the sender address used by PHP `mail()`, and the HTTPS site URL. Keep `local.php` private; `api/config/.htaccess` denies web access to this directory.
4. Configure PHP mail delivery in cPanel before enabling OTP login/password reset. If the host's `mail()` transport is unavailable, configure the domain's supported mail transport.
5. Set PHP's `upload_max_filesize` to at least `50M` and `post_max_size` to at least `60M` for news/event media uploads (through cPanel's MultiPHP INI Editor when available).

### Upload checklist

Before building the frontend, choose the API URL in `frontend/.env.production`:

- Same cPanel domain: `VITE_API_URL=/api`
- Separate API domain: `VITE_API_URL=https://api.your-domain.example/api`
- Set `VITE_SITE_URL=https://your-domain.example`

Local development uses `frontend/.env.development` and proxies `/api` to PHP through `VITE_API_PROXY_TARGET`. Copy `frontend/.env.example` as a reference if environment settings need to be changed.

Upload the **contents** of `frontend/dist/` to `public_html/` (not the enclosing `dist` folder), and also upload:

- The repository-root `.htaccess` (or use the identical build-copied `frontend/public/.htaccess`).
- The full `api/` directory, including its `.htaccess` files and the configured `api/config/local.php`.
- `database.sql` for future reference; it does not need to be web-accessible after import.
- A writable `uploads/` directory with its `.htaccess`; existing media is stored there.

Enable **Show Hidden Files** in the cPanel file manager when uploading `.htaccess` files. Ensure PHP can write to `uploads/` and its subdirectories. The upload directory blocks PHP execution.

After the files are live, register an account through the site, then promote that account to Super Admin in phpMyAdmin:

```sql
UPDATE users SET role = 'super_admin' WHERE email = 'your-admin-email@example.com';
```

No shared default administrator password is seeded by `database.sql`.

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
├── api/                     # PHP 8+ API
└── database.sql             # MySQL/MariaDB schema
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

The PHP API route handlers are in [api/routes/](api/routes/).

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
