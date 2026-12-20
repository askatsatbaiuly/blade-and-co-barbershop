// R4: Validate booking form and submit via POST /api/bookings
const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");

function setFieldError(id, message) {
    const el = document.getElementById(id);
    if (el) {
        el.textContent = message;
    }
}

function validateBookingForm(data) {
    let isValid = true;
    setFieldError("err-name", "");
    setFieldError("err-phone", "");
    setFieldError("err-service", "");
    setFieldError("err-date", "");

    if (data.client_name.trim() === "") {
        setFieldError("err-name", "Please enter your name.");
        isValid = false;
    }

    const phonePattern = /^[+\d\s\-()]{7,20}$/;
    if (!phonePattern.test(data.phone.trim())) {
        setFieldError("err-phone", "Please enter a valid phone number.");
        isValid = false;
    }

    if (data.service_name.trim() === "") {
        setFieldError("err-service", "Please select a service.");
        isValid = false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosenDate = new Date(data.booking_date);
    if (!data.booking_date || chosenDate < today) {
        setFieldError("err-date", "Choose a date from today on.");
        isValid = false;
    }

    return isValid;
}

if (bookingForm) {
    bookingForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        formStatus.textContent = "";
        formStatus.className = "form-status";

        const payload = {
            client_name: document.getElementById("client-name").value,
            phone: document.getElementById("client-phone").value,
            service_name: document.getElementById("service-name").value,
            booking_date: document.getElementById("booking-date").value,
            comment: document.getElementById("comment").value,
        };

        if (!validateBookingForm(payload)) {
            return;
        }

        try {
            const response = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const result = await response.json();
            if (!response.ok) {
                formStatus.textContent = result.error || "Could not submit your booking.";
                formStatus.classList.add("error");
                return;
            }

            formStatus.textContent = "Booking submitted successfully! We will contact you soon.";
            formStatus.classList.add("success");
            bookingForm.reset();
        } catch (err) {
            formStatus.textContent = "Server is not responding. Please try again later.";
            formStatus.classList.add("error");
        }
    });
}
