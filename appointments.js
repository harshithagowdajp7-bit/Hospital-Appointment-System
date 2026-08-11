// ========================================
// LOGIN PROTECTION
// ========================================

let isLoggedIn =
    localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {

    alert("Please login first.");

    window.location.href = "login.html";
}


// ========================================
// GET APPOINTMENTS
// ========================================

let appointments =
    JSON.parse(
        localStorage.getItem("appointments")
    ) || [];


// ========================================
// DISPLAY APPOINTMENTS
// ========================================

function displayAppointments(appointmentList) {

    let container =
        document.getElementById(
            "appointmentsContainer"
        );


    container.innerHTML = "";


    // ========================================
    // NO APPOINTMENTS
    // ========================================

    if (appointmentList.length === 0) {

        container.innerHTML = `

            <div class="no-appointments">

                <h3>
                    No Appointments Found
                </h3>

                <p>
                    You have not booked any appointments yet.
                </p>

                <a
                    href="appointment.html"
                    class="btn btn-primary">

                    Book an Appointment

                </a>

            </div>

        `;

        return;

    }


    // ========================================
    // DISPLAY APPOINTMENTS
    // ========================================

    appointmentList.forEach(function (appointment) {

        let status =
            appointment.status || "Confirmed";


        // ========================================
        // STATUS CLASS
        // ========================================

        let statusClass =
            status === "Cancelled"
                ? "status-cancelled"
                : status === "Completed"
                ? "status-completed"
                : "status-confirmed";


        // ========================================
        // ACTION BUTTONS
        // ========================================

        let actionButtons = "";


        if (
            status !== "Cancelled" &&
            status !== "Completed"
        ) {

            actionButtons = `

                <button
                    type="button"
                    class="btn btn-primary appointment-edit-btn"
                    onclick="editAppointment('${appointment.id}')">

                    Edit Appointment

                </button>


                <button
                    type="button"
                    class="btn btn-danger appointment-cancel-btn"
                    onclick="cancelAppointment('${appointment.id}')">

                    Cancel Appointment

                </button>

            `;

        }


        // ========================================
        // APPOINTMENT CARD
        // ========================================

        container.innerHTML += `

            <div class="appointment-card">

                <h3>
                    Appointment Details
                </h3>


                <p>
                    <strong>Appointment ID:</strong>
                    ${appointment.id}
                </p>


                <p>
                    <strong>Patient Name:</strong>
                    ${appointment.name}
                </p>


                <p>
                    <strong>Age:</strong>
                    ${appointment.age}
                </p>


                <p>
                    <strong>Gender:</strong>
                    ${appointment.gender}
                </p>


                <p>
                    <strong>Phone:</strong>
                    ${appointment.phone}
                </p>


                <p>
                    <strong>Email:</strong>
                    ${appointment.email}
                </p>


                <p>
                    <strong>Department:</strong>
                    ${appointment.department}
                </p>


                <p>
                    <strong>Doctor:</strong>
                    ${appointment.doctor}
                </p>


                <p>
                    <strong>Date:</strong>
                    ${appointment.date}
                </p>


                <p>
                    <strong>Time:</strong>
                    ${appointment.time}
                </p>


                <p>
                    <strong>Symptoms:</strong>
                    ${appointment.symptoms}
                </p>


                <p>

                    <strong>Status:</strong>

                    <span class="${statusClass}">
                        ${status}
                    </span>

                </p>


                <!-- ============================= -->
                <!-- ACTION BUTTONS -->
                <!-- ============================= -->

                <div
                    class="appointment-actions">

                    ${actionButtons}

                </div>

            </div>

        `;

    });

}


// ========================================
// EDIT APPOINTMENT
// ========================================

function editAppointment(id) {

    let appointment =
        appointments.find(function (appointment) {

            return appointment.id === id;

        });


    if (!appointment) {

        alert("Appointment not found.");

        return;

    }


    let status =
        appointment.status || "Confirmed";


    if (status === "Cancelled") {

        alert(
            "Cancelled appointments cannot be edited."
        );

        return;

    }


    if (status === "Completed") {

        alert(
            "Completed appointments cannot be edited."
        );

        return;

    }


    // Save appointment ID

    localStorage.setItem(
        "editingAppointmentId",
        appointment.id
    );


    // Open appointment page

    window.location.href =
        "appointment.html";

}


// ========================================
// CANCEL APPOINTMENT
// ========================================

function cancelAppointment(id) {

    let confirmCancel =
        confirm(
            "Are you sure you want to cancel this appointment?"
        );


    if (!confirmCancel) {

        return;

    }


    appointments =
        appointments.map(function (appointment) {

            if (appointment.id === id) {

                appointment.status =
                    "Cancelled";

            }

            return appointment;

        });


    // Save updated appointments

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );


    alert(
        "Appointment cancelled successfully!"
    );


    displayAppointments(
        appointments
    );

}


// ========================================
// SEARCH APPOINTMENTS
// ========================================

function searchAppointments() {

    let searchText =
        document.getElementById(
            "searchAppointment"
        )
        .value
        .toLowerCase()
        .trim();


    let filteredAppointments =
        appointments.filter(function (appointment) {

            let patientName =
                String(
                    appointment.name || ""
                )
                .toLowerCase();


            let appointmentId =
                String(
                    appointment.id || ""
                )
                .toLowerCase();


            return (
                patientName.includes(searchText) ||
                appointmentId.includes(searchText)
            );

        });


    displayAppointments(
        filteredAppointments
    );

}


// ========================================
// CLEAR SEARCH
// ========================================

function clearSearch() {

    document.getElementById(
        "searchAppointment"
    ).value = "";


    displayAppointments(
        appointments
    );

}


// ========================================
// USER LOGOUT
// ========================================

function logout() {

    let confirmLogout =
        confirm(
            "Are you sure you want to logout?"
        );


    if (!confirmLogout) {

        return;

    }


    localStorage.removeItem(
        "isLoggedIn"
    );


    localStorage.removeItem(
        "editingAppointmentId"
    );


    window.location.href =
        "login.html";

}


// ========================================
// LOAD APPOINTMENTS
// ========================================

displayAppointments(
    appointments
);