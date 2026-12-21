require("dotenv").config();
const express = require("express");
const { Pool } = require("pg");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// 1. GET /api/services — return all services
app.get("/api/services", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM services ORDER BY id ASC");
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

// 2. POST /api/services — add a new service (admin page)
app.post("/api/services", async (req, res) => {
    const { name, category, price, duration, description } = req.body;
    if (!name || typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ error: "Name is required" });
    }
    if (!category || typeof category !== "string" || category.trim() === "") {
        return res.status(400).json({ error: "Category is required" });
    }
    const numPrice = Number(price);
    if (!Number.isInteger(numPrice) || numPrice <= 0) {
        return res.status(400).json({ error: "Price must be a positive integer" });
    }
    const numDuration = Number(duration);
    if (!Number.isInteger(numDuration) || numDuration <= 0) {
        return res.status(400).json({ error: "Duration must be a positive integer" });
    }

    try {
        const result = await pool.query(
            "INSERT INTO services (name, category, price, duration, description) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [name.trim(), category.trim(), numPrice, numDuration, description ? description.trim() : ""]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

// 3. DELETE /api/services/:id — delete a service (admin page)
app.delete("/api/services/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "Invalid service ID" });
    }

    try {
        const result = await pool.query("DELETE FROM services WHERE id = $1", [id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Service not found" });
        }
        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

// 4. POST /api/bookings — save a visitor booking
app.post("/api/bookings", async (req, res) => {
    const { client_name, phone, service_name, booking_date, comment } = req.body;
    if (!client_name || typeof client_name !== "string" || client_name.trim() === "") {
        return res.status(400).json({ error: "Please enter your name." });
    }
    if (!phone || typeof phone !== "string" || phone.trim().length < 7) {
        return res.status(400).json({ error: "Please enter a valid phone number." });
    }
    if (!service_name || typeof service_name !== "string" || service_name.trim() === "") {
        return res.status(400).json({ error: "Please select a service." });
    }
    if (!booking_date) {
        return res.status(400).json({ error: "Please choose a booking date." });
    }

    try {
        const result = await pool.query(
            "INSERT INTO bookings (client_name, phone, service_name, booking_date, comment) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [
                client_name.trim(),
                phone.trim(),
                service_name.trim(),
                booking_date,
                comment ? comment.trim() : "",
            ]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

// 5. GET /api/bookings — return all bookings (admin page)
app.get("/api/bookings", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM bookings ORDER BY created_at DESC");
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`);
});
