# Dashboard Template - Laravel 12 & React

A modern, responsive admin dashboard template built with the latest technologies.

## Tech Stack
- **Framework:** [Laravel 12](https://laravel.com)
- **Frontend:** [React](https://reactjs.org) with [Inertia.js](https://inertiajs.com)
- **Styling:** [Tailwind CSS](https://tailwindcss.com)
- **Authentication:** Laravel Breeze

## Features
- 🔐 **Secure Authentication**: Login, Register, Password Reset (Laravel Breeze).
- 📊 **Modern Dashboard**:
  - Statistics Cards (Total Users, Sales, Active Sessions).
  - Recent Users Table.
- 🎨 **Beautiful UI**:
  - Split-screen Login Page.
  - Glassmorphism effects.
  - Dark Mode support.
- 📱 **Responsive Design**: Fully optimized for mobile and desktop.
- 💾 **Database**: Ready configurations for MySQL/SQLite.

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DeepeshD23/Dashboard-Template-laravel-12.git
   cd Dashboard-Template-laravel-12
   ```

2. **Install PHP Dependencies**
   ```bash
   composer install
   ```

3. **Install Node Dependencies**
   ```bash
   npm install
   ```

4. **Environment Setup**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   *Configure your database settings in the `.env` file.*

5. **Run Migrations & Seeders**
   ```bash
   php artisan migrate --seed
   ```
   *This will create an Admin user:*
   - **Email:** `admin@admin.com`
   - **Password:** `password`

6. **Start Development Servers**
   ```bash
   # Terminal 1 - Laravel Server
   php artisan serve

   # Terminal 2 - Vite Server
   npm run dev
   ```

## Screenshots
*(Add your screenshots here)*

## License
The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
