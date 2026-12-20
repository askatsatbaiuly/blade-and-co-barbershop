// R3: Load services via fetch, filter by category, and search by name
const servicesGrid = document.getElementById("services-grid");
const servicesStatus = document.getElementById("services-status");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");

let allServices = [];
let activeCategory = "all";

function renderServices(list) {
    servicesGrid.replaceChildren();

    if (list.length === 0) {
        servicesStatus.textContent = "No services match your search.";
        return;
    }

    servicesStatus.textContent = "";

    list.forEach((service) => {
        const card = document.createElement("article");
        card.className = "card";

        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = service.category;

        const title = document.createElement("h3");
        title.textContent = service.name;

        const desc = document.createElement("p");
        desc.textContent = service.description || "";

        const meta = document.createElement("div");
        meta.className = "card-meta";

        const price = document.createElement("span");
        price.textContent = `${service.price} KZT`;

        const duration = document.createElement("span");
        duration.textContent = `${service.duration} min`;

        meta.append(price, duration);
        card.append(badge, title, desc, meta);
        servicesGrid.appendChild(card);
    });
}

function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const filtered = allServices.filter((service) => {
        const matchCategory = activeCategory === "all" || service.category === activeCategory;
        const matchQuery = service.name.toLowerCase().includes(query);
        return matchCategory && matchQuery;
    });
    renderServices(filtered);
}

async function loadServices() {
    servicesStatus.textContent = "Loading...";
    try {
        const response = await fetch("/api/services");
        if (!response.ok) {
            throw new Error("Server error");
        }
        allServices = await response.json();
        applyFilters();
    } catch (err) {
        servicesStatus.textContent = "Failed to load services. Please check if the server is running.";
    }
}

if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        applyFilters();
    });
});

loadServices();
