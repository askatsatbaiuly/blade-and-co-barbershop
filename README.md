# BLADE & CO. — Barbershop

Web application for the **BLADE & CO.** barbershop built for the *Fundamentals of Web Technologies (CSS 2001)* Final Assessment. The project includes a responsive home page with an online booking form, a services catalog page with live search and category filtering, a hidden admin panel for managing services and viewing bookings, a Node.js + Express backend, and a PostgreSQL database.

## Team and Responsibilities

| Member | Page | JS Features (Midterm 2) | Backend / DB (Final) |
| :--- | :--- | :--- | :--- |
| Member 1 (Satbaiuly Askhat) | `index.html` (Home + Booking Form) | R1 Burger menu, R4 Form validation | `bookings` table, `POST/GET /api/bookings` |
| Member 2 (Smatulla Adilzhan) | `services.html` (Services + Filter) | R2 Dark/light theme, R3 Cards from DB with filter | `services` table, `GET/POST/DELETE /api/services` |

## Fixes Table

| Feedback (what was wrong) | What we changed | File(s) |
| :--- | :--- | :--- |
| No mistakes in the Midterm feedback (built from scratch) | — | — |

## How to Run on a New Computer

1. Install **Node.js** (v18+) and **PostgreSQL**.
2. Clone the repository and open the project folder:
   ```bash
   git clone <your-repo-url>
   cd barbershop-project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a PostgreSQL database named `barbershop_db`:
   ```sql
   CREATE DATABASE barbershop_db;
   ```
5. Run the SQL scripts to create tables and insert seed data:
   ```bash
   psql -U postgres -d barbershop_db -f database/schema.sql
   psql -U postgres -d barbershop_db -f database/seed.sql
   ```
6. Copy `.env.example` to `.env` and fill in your real PostgreSQL password:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_real_password
   DB_NAME=barbershop_db
   ```
7. Start the server:
   ```bash
   npm start
   ```
8. Open in your browser:
   * Home: `http://localhost:3000`
   * Services: `http://localhost:3000/services.html`
   * Admin panel: `http://localhost:3000/admin.html`

## API Routes

| Method | Route | What it does | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/services` | Returns all services from the database | `200` |
| `POST` | `/api/services` | Adds a new service (admin page) | `201` / `400` |
| `DELETE` | `/api/services/:id` | Deletes a service by ID (admin page) | `204` / `404` |
| `POST` | `/api/bookings` | Saves a visitor booking from the form | `201` / `400` |
| `GET` | `/api/bookings` | Returns all visitor bookings (admin page) | `200` |

## Database Tables

### 1. `services`
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `id` | `SERIAL` | `PRIMARY KEY` |
| `name` | `VARCHAR(100)` | `NOT NULL` |
| `category` | `VARCHAR(40)` | `NOT NULL` |
| `price` | `INTEGER` | `NOT NULL CHECK (price > 0)` |
| `duration` | `INTEGER` | `NOT NULL CHECK (duration > 0)` |
| `description` | `TEXT` | — |

### 2. `bookings`
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `id` | `SERIAL` | `PRIMARY KEY` |
| `client_name` | `VARCHAR(100)` | `NOT NULL` |
| `phone` | `VARCHAR(30)` | `NOT NULL` |
| `service_name` | `VARCHAR(100)` | `NOT NULL` |
| `booking_date` | `DATE` | `NOT NULL` |
| `comment` | `TEXT` | — |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` |
