// ========================================
// ADMIN LOGIN PROTECTION
// ========================================

let isAdminLoggedIn =
    localStorage.getItem("isAdminLoggedIn");

if (isAdminLoggedIn !== "true") {

    window.location.href = "admin-login.html";

}


// ========================================
// GET APPOINTMENTS
// ========================================

let appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];


// ========================================
// UPDATE STATISTICS
// ========================================

function updateStatistics() {

    let total = appointments.length;

    let confirmed =
        appointments.filter(function(appointment) {

            return (appointment.status || "Confirmed")
                === "Confirmed";

        }).length;


    let cancelled =
        appointments.filter(function(appointment) {

            return (appointment.status || "Confirmed")
                === "Cancelled";

        }).length;


    let completed =
        appointments.filter(function(appointment) {

            return (appointment.status || "Confirmed")
                === "Completed";

        }).length;


    document.getElementById("totalAppointments")
        .textContent = total;

    document.getElementById("confirmedAppointments")
        .textContent = confirmed;

    document.getElementById("cancelledAppointments")
        .textContent = cancelled;

    document.getElementById("completedAppointments")
        .textContent = completed;

}


// ========================================
// DISPLAY APPOINTMENTS
// ========================================

function displayAdminAppointments(appointmentList) {

    let adminAppointments =
        document.getElementById("adminAppointments");

    adminAppointments.innerHTML = "";


    if (appointmentList.length === 0) {

        adminAppointments.innerHTML = `
            <tr>
                <td colspan="9" class="text-center">
                    No appointments found.
                </td>
            </tr>
        `;

        return;
    }


    appointmentList.forEach(function(appointment) {

        let status =
            appointment.status || "Confirmed";


        let statusClass =
            status.toLowerCase();


        adminAppointments.innerHTML += `

            <tr>

                <td>${appointment.id}</td>

                <td>${appointment.name}</td>

                <td>${appointment.doctor}</td>

                <td>${appointment.department}</td>

                <td>${appointment.date}</td>

                <td>${appointment.time}</td>

                <td>

                    <span class="status-${statusClass}">
                        ${status}
                    </span>

                </td>


                <td>

                    <button
                        type="button"
                        class="view-details-btn"
                        onclick="viewAppointmentDetails('${appointment.id}')">

                        View Details

                    </button>

                </td>


                <td>

                    <select
                        class="status-select"
                        onchange="changeAppointmentStatus(
                            '${appointment.id}',
                            this.value
                        )">

                        <option
                            value="Confirmed"
                            ${status === "Confirmed" ? "selected" : ""}>

                            Confirmed

                        </option>

                        <option
                            value="Cancelled"
                            ${status === "Cancelled" ? "selected" : ""}>

                            Cancelled

                        </option>

                        <option
                            value="Completed"
                            ${status === "Completed" ? "selected" : ""}>

                            Completed

                        </option>

                    </select>


                    <button
                        type="button"
                        class="delete-btn"
                        onclick="deleteAppointment('${appointment.id}')">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

}


// ========================================
// SEARCH APPOINTMENTS
// ========================================

function searchAdminAppointments() {

    let searchText =
        document.getElementById("adminSearch")
        .value
        .toLowerCase()
        .trim();


    let activeButton =
        document.querySelector(".filter-btn.active");


    let selectedStatus =
        activeButton
            ? activeButton.textContent.trim()
            : "All";


    let filteredAppointments =
        appointments.filter(function(appointment) {

            let id =
                String(appointment.id || "")
                .toLowerCase();


            let name =
                String(appointment.name || "")
                .toLowerCase();


            let doctor =
                String(appointment.doctor || "")
                .toLowerCase();


            let department =
                String(appointment.department || "")
                .toLowerCase();


            let status =
                appointment.status || "Confirmed";


            let matchesSearch =
                id.includes(searchText) ||
                name.includes(searchText) ||
                doctor.includes(searchText) ||
                department.includes(searchText);


            let matchesStatus =
                selectedStatus === "All" ||
                status === selectedStatus;


            return matchesSearch && matchesStatus;

        });


    displayAdminAppointments(filteredAppointments);

}


// ========================================
// CLEAR SEARCH
// ========================================

function clearAdminSearch() {

    document.getElementById("adminSearch").value = "";

    displayAdminAppointments(appointments);

}


// ========================================
// FILTER BY STATUS
// ========================================

function filterAppointments(status, button) {

    let buttons =
        document.querySelectorAll(".filter-btn");


    buttons.forEach(function(btn) {

        btn.classList.remove("active");

    });


    button.classList.add("active");


    let searchText =
        document.getElementById("adminSearch")
        .value
        .toLowerCase()
        .trim();


    let filteredAppointments =
        appointments.filter(function(appointment) {

            let id =
                String(appointment.id || "")
                .toLowerCase();


            let name =
                String(appointment.name || "")
                .toLowerCase();


            let doctor =
                String(appointment.doctor || "")
                .toLowerCase();


            let department =
                String(appointment.department || "")
                .toLowerCase();


            let appointmentStatus =
                appointment.status || "Confirmed";


            let matchesSearch =
                id.includes(searchText) ||
                name.includes(searchText) ||
                doctor.includes(searchText) ||
                department.includes(searchText);


            let matchesStatus =
                status === "All" ||
                appointmentStatus === status;


            return matchesSearch && matchesStatus;

        });


    displayAdminAppointments(filteredAppointments);

}


// ========================================
// CHANGE APPOINTMENT STATUS
// ========================================

function changeAppointmentStatus(id, newStatus) {

    let appointment =
        appointments.find(function(appointment) {

            return appointment.id === id;

        });


    if (!appointment) {

        alert("Appointment not found.");

        return;

    }


    appointment.status = newStatus;


    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );


    updateStatistics();

    displayAdminAppointments(appointments);


    alert(
        "Appointment status changed to " +
        newStatus
    );

}


// ========================================
// VIEW APPOINTMENT DETAILS
// ========================================

function viewAppointmentDetails(id) {

    let appointment =
        appointments.find(function(appointment) {

            return appointment.id === id;

        });


    if (!appointment) {

        alert("Appointment not found.");

        return;

    }


    let status =
        appointment.status || "Confirmed";


    let detailsContent =
        document.getElementById(
            "appointmentDetailsContent"
        );


    detailsContent.innerHTML = `

        <div class="appointment-detail-box">

            <div class="detail-item">
                <strong>Appointment ID:</strong>
                <span>${appointment.id}</span>
            </div>

            <div class="detail-item">
                <strong>Patient Name:</strong>
                <span>${appointment.name}</span>
            </div>

            <div class="detail-item">
                <strong>Age:</strong>
                <span>${appointment.age}</span>
            </div>

            <div class="detail-item">
                <strong>Gender:</strong>
                <span>${appointment.gender}</span>
            </div>

            <div class="detail-item">
                <strong>Phone:</strong>
                <span>${appointment.phone}</span>
            </div>

            <div class="detail-item">
                <strong>Email:</strong>
                <span>${appointment.email}</span>
            </div>

            <div class="detail-item">
                <strong>Department:</strong>
                <span>${appointment.department}</span>
            </div>

            <div class="detail-item">
                <strong>Doctor:</strong>
                <span>${appointment.doctor}</span>
            </div>

            <div class="detail-item">
                <strong>Date:</strong>
                <span>${appointment.date}</span>
            </div>

            <div class="detail-item">
                <strong>Time:</strong>
                <span>${appointment.time}</span>
            </div>

            <div class="detail-item">
                <strong>Symptoms:</strong>
                <span>${appointment.symptoms}</span>
            </div>

            <div class="detail-item">
                <strong>Status:</strong>

                <span class="status-${status.toLowerCase()}">
                    ${status}
                </span>

            </div>

        </div>

    `;


    let modalElement =
        document.getElementById(
            "appointmentDetailsModal"
        );


    let modal =
        new bootstrap.Modal(modalElement);


    modal.show();

}


// ========================================
// DELETE APPOINTMENT
// ========================================

function deleteAppointment(id) {

    let confirmDelete =
        confirm(
            "Are you sure you want to delete this appointment?"
        );


    if (!confirmDelete) {

        return;

    }


    appointments =
        appointments.filter(function(appointment) {

            return appointment.id !== id;

        });


    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );


    updateStatistics();

    displayAdminAppointments(appointments);


    alert(
        "Appointment deleted successfully!"
    );

}


// ========================================
// ADMIN LOGOUT
// ========================================

function adminLogout() {

    let confirmLogout =
        confirm(
            "Are you sure you want to logout?"
        );


    if (!confirmLogout) {

        return;

    }


    localStorage.removeItem(
        "isAdminLoggedIn"
    );


    window.location.href =
        "admin-login.html";

}


// ========================================
// INITIAL LOAD
// ========================================

updateStatistics();

displayAdminAppointments(appointments);