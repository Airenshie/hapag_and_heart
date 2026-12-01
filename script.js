const bookingForm = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");
const confirmation = document.getElementById("confirmation");

let bookings = JSON.parse(localStorage.getItem("hapagBookings")) || [];

document.querySelectorAll(".choose-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById("package").value =
            button.dataset.package;

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });
    });
});

function displayBookings() {
    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.textContent = "No bookings yet. Start planning your event!";
        return;
    }

    bookings.forEach((booking, index) => {
        const card = document.createElement("div");
        card.className = "booking-card";

        const title = document.createElement("h3");
        title.textContent = booking.name;

        const details = [
            `Contact: ${booking.contact}`,
            `Event: ${booking.event}`,
            `Guests: ${booking.guests}`,
            `Date: ${booking.date}`,
            `Time: ${booking.time}`,
            `Venue: ${booking.venue}`,
            `Package: ${booking.package}`,
            `Requests: ${booking.requests || "None"}`
        ];

        card.appendChild(title);

        details.forEach(detail => {
            const p = document.createElement("p");
            p.textContent = detail;
            card.appendChild(p);
        });

        const status = document.createElement("p");
        status.textContent = "Status: Pending Confirmation";
        card.appendChild(status);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Booking";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            bookings.splice(index, 1);
            saveBookings();
            displayBookings();
        });

        card.appendChild(deleteButton);
        bookingList.appendChild(card);
    });
}

function saveBookings() {
    localStorage.setItem("hapagBookings", JSON.stringify(bookings));
}

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const booking = {
        name: document.getElementById("name").value.trim(),
        contact: document.getElementById("contact").value.trim(),
        event: document.getElementById("event").value,
        guests: document.getElementById("guests").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        venue: document.getElementById("venue").value.trim(),
        package: document.getElementById("package").value,
        requests: document.getElementById("requests").value.trim()
    };

    if (!booking.name || !booking.contact || !booking.event ||
        !booking.guests || !booking.date || !booking.time ||
        !booking.venue || !booking.package) {
        confirmation.textContent = "Please complete all required fields.";
        return;
    }

    if (booking.date < new Date().toLocaleDateString("en-CA")) {
        confirmation.textContent = "Please choose a future event date.";
        return;
    }

    bookings.push(booking);
    saveBookings();
    displayBookings();

    confirmation.textContent =
        "Your booking request has been saved successfully! Thank you for choosing Hapag & Heart.";

    bookingForm.reset();

    document.getElementById("mybookings").scrollIntoView({
        behavior: "smooth"
    });
});


document.getElementById("date").min =
    new Date().toISOString().split("T")[0];

displayBookings();
