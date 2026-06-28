# Avenzo Backend & CRM Dashboard

A modern, responsive REST API server and CRM Lead Management Dashboard built as the backend for the **NexaBuild Website**. 

## Tech Stack
- **Backend Framework:** [Laravel 12](https://laravel.com)
- **Frontend Panel:** [React](https://reactjs.org) with [Inertia.js](https://inertiajs.com)
- **Styling:** [Tailwind CSS](https://tailwindcss.com) (Vanilla custom styles, glassmorphism, responsive grids)
- **Authentication:** Laravel Breeze
- **Database:** MySQL / SQLite

---

## Features

### 📊 CRM Admin Dashboard
* **Leads Analytics:** Real-time summary cards showing Total Leads, New Leads (Last 7 Days), and Average Client Team Size.
* **Interactive Management Panel:** Sortable, paginated-style lead listings showing company names, service badges, and metadata.
* **Service Interest Distribution:** Visual progress graphs showing popularity levels across categories.
* **Lead Detail Modal:** Premium detail viewer popup to examine full messages and submitter data.
* **Actionable Admin Commands:** Safely delete lead entries with double-confirmation dialogs.

### 🔌 Parity REST API Server
Integrates seamlessly with the NexaBuild frontend via public endpoints:
* `GET /api/healthz` - API server status check.
* `POST /api/leads` - Validates and persists contact form submissions.
* `POST /api/roi-calculator` - Calculates payroll automation savings, monthly labor efficiency, and investment break-even metrics.

---

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/DeepeshD23/Avenzo-backend.git
cd Avenzo-backend/Dashboard-Template-laravel-12
```

### 2. Install PHP Dependencies
```bash
composer install
```

### 3. Install Node Dependencies
```bash
npm install
```

### 4. Configure Environment
```bash
cp .env.example .env
php artisan key:generate
```
Open your `.env` file and set up your MySQL connection details:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=avenzo
DB_USERNAME=root
DB_PASSWORD=
```
*(Make sure to create the empty database `avenzo` in your local MySQL instance first).*

### 5. Run Migrations & Seeds
Run the migrations to create the `users` and `leads` tables, and populate them with test data (includes a default admin user and 4 sample leads):
```bash
php artisan migrate --seed
```
**Admin Credentials:**
* **Email:** `admin@admin.com`
* **Password:** `password`

---

## Running the Application

### Option A: Development Mode (Hot Reloading)
Run both terminals concurrently during active layout editing:
```bash
# Terminal 1 - Serve Laravel backend
php artisan serve --port=8080

# Terminal 2 - Run Vite server
npm run dev
```

### Option B: Standalone Mode (Recommended)
Compile the assets once. Once built, you only need to run the Laravel server without running npm in the background:
```bash
# 1. Compile assets once
npm run build

# 2. Run the server
php artisan serve --port=8080
```
*(Now, the application is accessible on `http://localhost:8080` and ready to receive API requests from your frontend website).*

---

## API Documentation

### 1. Health Status
* **Endpoint:** `GET /api/healthz`
* **Response:**
  ```json
  {
    "status": "ok"
  }
  ```

### 2. Submit Lead
* **Endpoint:** `POST /api/leads`
* **Request Payload:**
  ```json
  {
    "name": "Amit Sharma",
    "email": "amit@tcs.com",
    "phone": "+91 98765 43210",
    "company": "Tata Consultancy Services",
    "service": "payroll",
    "message": "Looking to automate our monthly payroll workflows.",
    "employees": 45
  }
  ```
  *(Service values must be one of: `payroll`, `invoice`, `crm`, `erp`, `ai-solutions`, `saas`, `laravel`, `nextjs`, `ecommerce`, `enterprise`, `other`)*
* **Response:**
  ```json
  {
    "id": 1,
    "message": "Thank you! We'll be in touch within 24 hours."
  }
  ```

### 3. ROI Calculator
* **Endpoint:** `POST /api/roi-calculator`
* **Request Payload:**
  ```json
  {
    "employees": 25,
    "currentSoftwareCost": 1200,
    "hoursSpentPerMonth": 80
  }
  ```
* **Response:**
  ```json
  {
    "annualSavings": 350640,
    "monthlyTimeSaved": 58,
    "roiPercentage": 134,
    "breakEvenMonths": 6,
    "summary": "For a team of 25 employees, NexaBuild automation saves ₹3.5L annually — recovering implementation costs in 6 months."
  }
  ```

