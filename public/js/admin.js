// Admin panel: list visitor bookings, add new services, and delete services
const bookingsList = document.getElementById("admin-bookings-list");
const servicesList = document.getElementById("admin-services-list");
const addForm = document.getElementById("add-service-form");
const addStatus = document.getElementById("add-status");

async function loadAdminBookings() {
    try {
        const res = await fetch("/api/bookings");
        const data = await res.json();
        bookingsList.replaceChildren();

        if (data.length === 0) {
            const p = document.createElement("p");
            p.textContent = "No bookings yet.";
            bookingsList.appendChild(p);
            return;
        }

        data.forEach((b) => {
            const row = document.createElement("div");
            row.className = "admin-item";

            const info = document.createElement("div");
            const dateStr = b.booking_date ? b.booking_date.slice(0, 10) : "";
            info.textContent = `${b.client_name} | ${b.phone} | ${b.service_name} | ${dateStr} ${b.comment ? "(" + b.comment + ")" : ""}`;

            row.appendChild(info);
            bookingsList.appendChild(row);
        });
    } catch (err) {
        bookingsList.textContent = "Error loading bookings.";
    }
}

async function loadAdminServices() {
    try {
        const res = await fetch("/api/services");
        const data = await res.json();
        servicesList.replaceChildren();

        data.forEach((s) => {
            const row = document.createElement("div");
            row.className = "admin-item";

            const info = document.createElement("span");
            info.textContent = `${s.name} (${s.category}) — ${s.price} KZT, ${s.duration} min`;

            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "btn-danger";
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", async () => {
                const delRes = await fetch(`/api/services/${s.id}`, { method: "DELETE" });
                if (delRes.ok) {
                    loadAdminServices();
                }
            });

            row.append(info, delBtn);
            servicesList.appendChild(row);
        });
    } catch (err) {
        servicesList.textContent = "Error loading services.";
    }
}

if (addForm) {
    addForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        addStatus.textContent = "";

        const payload = {
            name: document.getElementById("new-name").value,
            category: document.getElementById("new-category").value,
            price: Number(document.getElementById("new-price").value),
            duration: Number(document.getElementById("new-duration").value),
            description: document.getElementById("new-description").value,
        };

        try {
            const res = await fetch("/api/services", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const result = await res.json();
            if (!res.ok) {
                addStatus.textContent = result.error || "Error adding service.";
                return;
            }
            addStatus.textContent = "Service added!";
            addForm.reset();
            loadAdminServices();
        } catch (err) {
            addStatus.textContent = "Server connection error.";
        }
    });
}

loadAdminServices();
loadAdminBookings();
