const form = document.getElementById("bookingForm");
const result = document.getElementById("result");
const dateInput = document.getElementById("date");

// Set today's date as minimum booking date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value;
    const date = dateInput.value;
    const seva = document.getElementById("seva").value;
    const tickets = Number(
        document.getElementById("tickets").value
    );

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10 digit mobile number!");
        return;
    }

    if (tickets < 1 || tickets > 10) {
        alert("Please select 1 to 10 tickets.");
        return;
    }

    const ticketID = "JAG" + Date.now();

    const booking = {
        ticketID: ticketID,
        name: name,
        mobile: mobile,
        date: date,
        seva: seva,
        tickets: tickets
    };

    // Save booking in browser
    const bookings = JSON.parse(
        localStorage.getItem("templeBookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "templeBookings",
        JSON.stringify(bookings)
    );

    // Display ticket
    result.innerHTML = `
        <div class="ticket">
            <h2>🙏 Jai Jagannath 🙏</h2>
            <h3>Prasad Sevan Ticket</h3>
            <hr>

            <p><b>Ticket ID:</b> ${ticketID}</p>
            <p><b>Name:</b> ${name}</p>
            <p><b>Mobile:</b> ${mobile}</p>
            <p><b>Date:</b> ${date}</p>
            <p><b>Seva Type:</b> ${seva}</p>
            <p><b>Number of Tickets:</b> ${tickets}</p>

            <h3>Booking Confirmed!</h3>
            <p>Thank you for choosing Prasad Sevan.</p>
            <p>Jai Jagannath 🙏</p>

            <button onclick="window.print()">
                Print Ticket
            </button>
        </div>
    `;

    form.reset();
    dateInput.min = localToday;
});