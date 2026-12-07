const form = document.getElementById("reservationForm");
const feedback = document.getElementById("feedback");
const dateInput = document.getElementById("date");


function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

dateInput.min = getToday();


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const contact = document.getElementById("contact").value.trim();

    const guests = Number(document.getElementById("guests").value);

    const date = dateInput.value;

    const time = document.getElementById("time").value;

    const seatingElement = document.querySelector(
        'input[name="seating"]:checked'
    );

    const seating = seatingElement ? seatingElement.value : "";

    const occasion = document.getElementById("occasion").value;

    const requests = document.getElementById("requests").value.trim();

    feedback.className = "feedback";
    feedback.innerHTML = "";

    if (!/^09[0-9]{9}$/.test(contact)) {

        showError(
            "Please enter a valid 11-digit Philippine mobile number starting with 09."
        );

        return;
    }


    if (!Number.isInteger(guests) || guests < 1 || guests > 12) {

        showError(
            "Please enter a number of guests between 1 and 12."
        );

        return;
    }


    if (date < getToday()) {

        showError(
            "The reservation date cannot be in the past. Please select today or a future date."
        );

        return;
    }

    if (time < "10:00" || time > "22:00") {

        showError(
            "Our restaurant is open from 10:00 AM to 10:00 PM. Please choose a valid reservation time."
        );

        return;
    }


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
            <li>
                <strong>Name:</strong>
                ${escapeHTML(name)}
            </li>

            <li>
                <strong>Email:</strong>
                ${escapeHTML(email)}
            </li>

            <li>
                <strong>Contact Number:</strong>
                ${escapeHTML(contact)}
            </li>

            <li>
                <strong>Reservation Date:</strong>
                ${escapeHTML(formattedDate)}
            </li>

            <li>
                <strong>Reservation Time:</strong>
                ${escapeHTML(formattedTime)}
            </li>

            <li>
                <strong>Number of Guests:</strong>
                ${guests}
            </li>

            <li>
                <strong>Seating Preference:</strong>
                ${escapeHTML(seating)}
            </li>

            <li>
                <strong>Occasion:</strong>
                ${escapeHTML(occasion)}
            </li>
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


function showError(message) {

    feedback.className = "feedback error";

    feedback.textContent = "Reservation Error: " + message;

    feedback.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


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
