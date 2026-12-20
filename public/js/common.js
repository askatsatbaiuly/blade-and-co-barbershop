// R1: Burger menu — toggles mobile navigation on every page
const burgerBtn = document.getElementById("burger-btn");
const mainNav = document.getElementById("main-nav");

if (burgerBtn && mainNav) {
    burgerBtn.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    const navLinks = mainNav.querySelectorAll("a");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            burgerBtn.setAttribute("aria-expanded", "false");
        });
    });
}

// R2: Dark/light theme toggle persisted in localStorage
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const currentTheme = document.body.classList.contains("dark") ? "dark" : "light";
        localStorage.setItem("theme", currentTheme);
    });
}
