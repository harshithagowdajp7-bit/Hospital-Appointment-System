// ========================================
// LOGIN PROTECTION
// ========================================

let isLoggedIn =
    localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {

    alert("Please login first.");

    window.location.href =
        "login.html";

}


// ========================================
// GET APPOINTMENTS
// ========================================

let appointments =
    JSON.parse(
        localStorage.getItem("appointments")
    ) || [];


// ========================================
// GET EDITING ID
// ========================================

let editingAppointmentId =
    localStorage.getItem(
        "editingAppointmentId"
    );


// ========================================
// FIND APPOINTMENT
// ========================================

let appointment =
    appointments.find(function(appointment) {

        return appointment.id ===
            editingAppointmentId;

    });


if (!appointment) {

    alert("Appointment not found.");

    window.location.href =
        "appointments.html";

}


// ========================================
// FORM ELEMENTS
// ========================================

let patientName =
    document.getElementById("patientName");

let age =
    document.getElementById("age");

let gender =
    document.getElementById("gender");

let phone =
    document.getElementById("phone");

let email =
    document.getElementById("email");

let department =
    document.getElementById("department");

let doctor =
    document.getElementById("doctor");

let appointmentDate =
    document.getElementById("appointmentDate");

let appointmentTime =
    document.getElementById("appointmentTime");

let symptoms =
    document.getElementById("symptoms");


// ========================================
// LOAD EXISTING DETAILS
// ========================================

patientName.value =
    appointment.name || "";

age.value =
    appointment.age || "";

gender.value =
    appointment.gender || "";

phone.value =
    appointment.phone || "";

email.value =
    appointment.email || "";

department.value =
    appointment.department || "";

doctor.value =
    appointment.doctor || "";

appointmentDate.value =
    appointment.date || "";

appointmentTime.value =
    appointment.time || "";

symptoms.value =
    appointment.symptoms || "";


// ========================================
// EDIT FORM
// ========================================

let editForm =
    document.getElementById(
        "editAppointmentForm"
    );


editForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        // ========================================
        // GET UPDATED VALUES
        // ========================================

        let nameValue =
            patientName.value.trim();

        let ageValue =
            age.value.trim();

        let genderValue =
            gender.value;

        let phoneValue =
            phone.value.trim();

        let emailValue =
            email.value.trim();

        let departmentValue =
            department.value;

        let doctorValue =
            doctor.value;

        let dateValue =
            appointmentDate.value;

        let timeValue =
            appointmentTime.value;

        let symptomsValue =
            symptoms.value.trim();


        // ========================================
        // BASIC VALIDATION
        // ========================================

        if (nameValue === "") {

            alert("Please enter patient name.");

            return;

        }


        if (ageValue === "") {

            alert("Please enter age.");

            return;

        }


        if (genderValue === "") {

            alert("Please select gender.");

            return;

        }


        if (phoneValue === "") {

            alert("Please enter phone number.");

            return;

        }


        if (!/^[0-9]{10}$/.test(phoneValue)) {

            alert(
                "Phone number must contain exactly 10 digits."
            );

            return;

        }


        if (emailValue === "") {

            alert("Please enter email.");

            return;

        }


        if (departmentValue === "") {

            alert("Please select department.");

            return;

        }


        if (doctorValue === "") {

            alert("Please select doctor.");

            return;

        }


        if (dateValue === "") {

            alert("Please select appointment date.");

            return;

        }


        if (timeValue === "") {

            alert("Please select appointment time.");

            return;

        }


        if (symptomsValue === "") {

            alert(
                "Please describe your symptoms or message."
            );

            return;

        }


        // ========================================
        // UPDATE APPOINTMENT
        // ========================================

        appointment.name =
            nameValue;

        appointment.age =
            ageValue;

        appointment.gender =
            genderValue;

        appointment.phone =
            phoneValue;

        appointment.email =
            emailValue;

        appointment.department =
            departmentValue;

        appointment.doctor =
            doctorValue;

        appointment.date =
            dateValue;

        appointment.time =
            timeValue;

        appointment.symptoms =
            symptomsValue;


        // Keep status

        appointment.status =
            appointment.status || "Confirmed";


        // ========================================
        // SAVE
        // ========================================

        localStorage.setItem(
            "appointments",
            JSON.stringify(appointments)
        );


        // Remove edit mode

        localStorage.removeItem(
            "editingAppointmentId"
        );


        // Success message

        alert(
            "Appointment updated successfully!"
        );


        // Go back to appointments

        window.location.href =
            "appointments.html";

    }
);