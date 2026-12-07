const form = document.getElementById("reservationForm");
const feedback = document.getElementById("feedback");
const dateInput = document.getElementById("date");

const fields = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    contact: document.getElementById("contact"),
    guests: document.getElementById("guests"),
    date: dateInput,
    time: document.getElementById("time"),
    occasion: document.getElementById("occasion")
};



function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

dateInput.min = getToday();



function getGroup(element) {
    return element.closest(".form-group");
}



function setFieldError(element, message) {
    const group = getGroup(element);

    group.classList.add("has-error");

    element.setAttribute("aria-invalid", "true");

    if (element.name === "seating") {
        document.querySelectorAll('input[name="seating"]').forEach(radio => {
            radio.setAttribute("aria-invalid", "true");
        });
    }

    let errorMessage = group.querySelector(".field-error");

    if (!errorMessage) {
        errorMessage = document.createElement("span");
        errorMessage.className = "field-error";
        errorMessage.setAttribute("role", "alert");

        group.appendChild(errorMessage);
    }

    errorMessage.textContent = message;

    const errorId = element.name === "seating"
        ? "seating-error"
        : element.id + "-error";

    errorMessage.id = errorId;

    element.setAttribute("aria-describedby", errorId);
}



function clearFieldError(element) {
    const group = getGroup(element);

    group.classList.remove("has-error");

    const errorMessage = group.querySelector(".field-error");

    if (errorMessage) {
        errorMessage.remove();
    }

    if (element.name === "seating") {
        document.querySelectorAll('input[name="seating"]').forEach(radio => {
            radio.removeAttribute("aria-invalid");
            radio.removeAttribute("aria-describedby");
        });
    } else {
        element.removeAttribute("aria-invalid");
        element.removeAttribute("aria-describedby");
    }
}



function validateField(fieldName) {
    const element = fields[fieldName];

    let message = "";

    const value = element.value.trim();

    if (fieldName === "fullName") {
        if (!value) {
            message = "Please enter your full name.";
        }
    }

    if (fieldName === "email") {
        if (!value) {
            message = "Please enter your email address.";
        } else if (!element.validity.valid) {
            message = "Please enter a valid email address.";
        }
    }

    if (fieldName === "contact") {
        if (!/^09[0-9]{9}$/.test(value)) {
            message = "Enter an 11-digit Philippine mobile number starting with 09.";
        }
    }

    if (fieldName === "guests") {
        const guests = Number(value);

        if (!value || !Number.isInteger(guests) || guests < 1 || guests > 12) {
            message = "Please enter between 1 and 12 guests.";
        }
    }

    if (fieldName === "date") {
        if (!value) {
            message = "Please select a reservation date.";
        } else if (value < getToday()) {
            message = "The reservation date cannot be in the past.";
        }
    }

    if (fieldName === "time") {
        if (!value) {
            message = "Please select a reservation time.";
        } else if (value < "10:00" || value > "22:00") {
            message = "Choose a time between 10:00 AM and 10:00 PM.";
        }
    }

    if (fieldName === "occasion") {
        if (!value) {
            message = "Please select an occasion.";
        }
    }

    if (message) {
        setFieldError(element, message);
        return false;
    }

    clearFieldError(element);
    return true;
}



function validateSeating() {
    const seating = document.querySelector(
        'input[name="seating"]:checked'
    );

    const firstRadio = document.querySelector(
        'input[name="seating"]'
    );

    if (!seating) {
        setFieldError(
            firstRadio,
            "Please choose Indoor or Outdoor seating."
        );

        return false;
    }

    clearFieldError(firstRadio);

    return true;
}



function validateForm() {
    let isValid = true;

    Object.keys(fields).forEach(fieldName => {
        if (!validateField(fieldName)) {
            isValid = false;
        }
    });

    if (!validateSeating()) {
        isValid = false;
    }

    return isValid;
}



Object.keys(fields).forEach(fieldName => {
    const element = fields[fieldName];

    element.addEventListener("input", function() {
        const group = getGroup(element);

        if (group.classList.contains("has-error")) {
            validateField(fieldName);
        }
    });

    element.addEventListener("change", function() {
        const group = getGroup(element);

        if (group.classList.contains("has-error")) {
            validateField(fieldName);
        }
    });
});

document.querySelectorAll('input[name="seating"]').forEach(radio => {
    radio.addEventListener("change", function() {
        validateSeating();
    });
});



form.addEventListener("submit", function(event) {
    event.preventDefault();

    feedback.className = "feedback";
    feedback.innerHTML = "";

    const isValid = validateForm();

    if (!isValid) {
        feedback.className = "feedback error";
        feedback.textContent =
            "Please correct the highlighted fields before submitting your reservation.";

        const firstError = form.querySelector(".has-error");

        if (firstError) {
            firstError.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            const firstInput = firstError.querySelector(
                "input, select, textarea"
            );

            if (firstInput) {
                setTimeout(() => firstInput.focus(), 400);
            }
        }

        return;
    }


    const name = fields.fullName.value.trim();
    const email = fields.email.value.trim();
    const contact = fields.contact.value.trim();
    const guests = Number(fields.guests.value);
    const date = fields.date.value;
    const time = fields.time.value;

    const seatingElement = document.querySelector(
        'input[name="seating"]:checked'
    );

    const seating = seatingElement.value;
    const occasion = fields.occasion.value;

    const requests = document.getElementById("requests").value.trim();



    const formattedDate = new Date(
        date + "T12:00:00"
    ).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const formattedTime = new Date(
        "2000-01-01T" + time + ":00"
    ).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit"
    });



    feedback.className = "feedback success";

    feedback.innerHTML = `
        <h3>✓ Reservation Request Received!</h3>

        <p>
            Thank you, <strong>${escapeHTML(name)}</strong>!
            Your reservation request has been received.
        </p>

        <h4>Reservation Summary</h4>

        <ul>
            <li><strong>Name:</strong> ${escapeHTML(name)}</li>
            <li><strong>Email:</strong> ${escapeHTML(email)}</li>
            <li><strong>Contact Number:</strong> ${escapeHTML(contact)}</li>
            <li><strong>Reservation Date:</strong> ${escapeHTML(formattedDate)}</li>
            <li><strong>Reservation Time:</strong> ${escapeHTML(formattedTime)}</li>
            <li><strong>Number of Guests:</strong> ${guests}</li>
            <li><strong>Seating Preference:</strong> ${escapeHTML(seating)}</li>
            <li><strong>Occasion:</strong> ${escapeHTML(occasion)}</li>
        </ul>

        <p>
            <strong>Special Requests:</strong>
            ${requests ? escapeHTML(requests) : "None"}
        </p>

        <p>
            We appreciate you choosing Dine & Delight.
            We look forward to welcoming you!
        </p>
    `;

    feedback.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});



function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}
