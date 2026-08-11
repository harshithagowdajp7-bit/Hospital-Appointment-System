// ========================================
// CHECK USER LOGIN
// ========================================

let isLoggedIn =
    localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {

    alert("Please login first.");

    window.location.href = "login.html";
}


// ========================================
// GET FORM
// ========================================

let appointmentForm =
    document.getElementById("appointmentForm");


// ========================================
// GET APPOINTMENTS FROM LOCAL STORAGE
// ========================================

let appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];


// ========================================
// CHECK EDIT MODE
// ========================================

let editingAppointmentId =
    localStorage.getItem("editingAppointmentId");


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
// ERROR ELEMENTS
// ========================================

let nameError =
    document.getElementById("nameError");

let ageError =
    document.getElementById("ageError");

let genderError =
    document.getElementById("genderError");

let phoneError =
    document.getElementById("phoneError");

let emailError =
    document.getElementById("emailError");

let departmentError =
    document.getElementById("departmentError");

let doctorError =
    document.getElementById("doctorError");

let dateError =
    document.getElementById("dateError");

let timeError =
    document.getElementById("timeError");

let symptomsError =
    document.getElementById("symptomsError");


// ========================================
// SUCCESS CARD
// ========================================

let appointmentSuccess =
    document.getElementById("appointmentSuccess");


// ========================================
// DEPARTMENT-WISE DOCTORS
// ========================================

const doctorsByDepartment = {

    "General Medicine": [
        "Dr. Meera Nair - General Physician",
        "Dr. Suresh Kumar - General Physician",
        "Dr. Kavya Rao - General Physician"
    ],

    "Cardiology": [
        "Dr. Rajesh Kumar - Cardiologist",
        "Dr. Sneha Reddy - Cardiologist",
        "Dr. Arvind Sharma - Cardiologist"
    ],

    "Dental Care": [
        "Dr. Neha Patel - Dentist",
        "Dr. Anil Kumar - Dentist",
        "Dr. Pooja Rao - Dental Surgeon"
    ],

    "Pediatrics": [
        "Dr. Ahmed Khan - Pediatrician",
        "Dr. Priya Menon - Pediatrician",
        "Dr. Rohan Sharma - Pediatrician"
    ],

    "Neurology": [
        "Dr. Priya Sharma - Neurologist",
        "Dr. Vikram Rao - Neurologist",
        "Dr. Anjali Reddy - Neurologist"
    ],

    "Emergency Care": [
        "Dr. Kiran Kumar - Emergency Physician",
        "Dr. Manisha Rao - Emergency Physician",
        "Dr. Rahul Sharma - Emergency Physician"
    ]

};


// ========================================
// LOAD DOCTORS
// ========================================

function loadDoctors(
    departmentName,
    selectedDoctor = ""
) {

    // Clear existing doctor options

    doctor.innerHTML = `
        <option value="">
            Select Doctor
        </option>
    `;


    // Get doctors for selected department

    let doctors =
        doctorsByDepartment[departmentName] || [];


    // Add doctors to dropdown

    doctors.forEach(function (doctorName) {

        let option =
            document.createElement("option");


        option.value =
            doctorName;


        option.textContent =
            doctorName;


        // Select previously saved doctor
        // when editing an appointment

        if (doctorName === selectedDoctor) {

            option.selected = true;

        }


        doctor.appendChild(option);

    });

}


// ========================================
// DEPARTMENT CHANGE
// ========================================

department.addEventListener(
    "change",
    function () {

        loadDoctors(
            department.value
        );

    }
);


// ========================================
// LOAD APPOINTMENT FOR EDITING
// ========================================

if (editingAppointmentId) {

    let existingAppointment =
        appointments.find(function (appointment) {

            return appointment.id ===
                editingAppointmentId;

        });


    if (existingAppointment) {

        // ========================================
        // LOAD PATIENT DETAILS
        // ========================================

        patientName.value =
            existingAppointment.name || "";


        age.value =
            existingAppointment.age || "";


        gender.value =
            existingAppointment.gender || "";


        phone.value =
            existingAppointment.phone || "";


        email.value =
            existingAppointment.email || "";


        // ========================================
        // LOAD DEPARTMENT
        // ========================================

        department.value =
            existingAppointment.department || "";


        // ========================================
        // LOAD DOCTORS FOR DEPARTMENT
        // AND SELECT SAVED DOCTOR
        // ========================================

        loadDoctors(
            existingAppointment.department || "",
            existingAppointment.doctor || ""
        );


        // ========================================
        // LOAD DATE AND TIME
        // ========================================

        appointmentDate.value =
            existingAppointment.date || "";


        appointmentTime.value =
            existingAppointment.time || "";


        // ========================================
        // LOAD SYMPTOMS
        // ========================================

        symptoms.value =
            existingAppointment.symptoms || "";


        // ========================================
        // CHANGE HEADING
        // ========================================

        let heading =
            document.querySelector(
                ".appointment-section h2"
            );


        if (heading) {

            heading.textContent =
                "Edit Appointment";

        }


        // ========================================
        // CHANGE PARAGRAPH
        // ========================================

        let paragraph =
            document.querySelector(
                ".appointment-section p"
            );


        if (paragraph) {

            paragraph.textContent =
                "Update your appointment details";

        }


        // ========================================
        // CHANGE SUBMIT BUTTON
        // ========================================

        let submitButton =
            appointmentForm.querySelector(
                'button[type="submit"]'
            );


        if (submitButton) {

            submitButton.textContent =
                "Update Appointment";

        }

    }

}


// ========================================
// FORM SUBMIT
// ========================================

appointmentForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // ========================================
        // CLEAR PREVIOUS ERRORS
        // ========================================

        nameError.textContent = "";

        ageError.textContent = "";

        genderError.textContent = "";

        phoneError.textContent = "";

        emailError.textContent = "";

        departmentError.textContent = "";

        doctorError.textContent = "";

        dateError.textContent = "";

        timeError.textContent = "";

        symptomsError.textContent = "";


        // ========================================
        // GET VALUES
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


        let isValid = true;


        // ========================================
        // NAME VALIDATION
        // ========================================

        if (nameValue === "") {

            nameError.textContent =
                "Please enter your name.";

            isValid = false;

        }

        else if (
            !/^[A-Za-z ]+$/.test(nameValue)
        ) {

            nameError.textContent =
                "Name should contain only letters.";

            isValid = false;

        }


        // ========================================
        // AGE VALIDATION
        // ========================================

        if (ageValue === "") {

            ageError.textContent =
                "Please enter your age.";

            isValid = false;

        }

        else if (
            Number(ageValue) < 1 ||
            Number(ageValue) > 120
        ) {

            ageError.textContent =
                "Age must be between 1 and 120.";

            isValid = false;

        }


        // ========================================
        // GENDER VALIDATION
        // ========================================

        if (genderValue === "") {

            genderError.textContent =
                "Please select your gender.";

            isValid = false;

        }


        // ========================================
        // PHONE VALIDATION
        // ========================================

        if (phoneValue === "") {

            phoneError.textContent =
                "Please enter your contact number.";

            isValid = false;

        }

        else if (
            !/^[0-9]{10}$/.test(phoneValue)
        ) {

            phoneError.textContent =
                "Phone number must contain exactly 10 digits.";

            isValid = false;

        }


        // ========================================
        // EMAIL VALIDATION
        // ========================================

        if (emailValue === "") {

            emailError.textContent =
                "Please enter your email.";

            isValid = false;

        }

        else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                emailValue
            )
        ) {

            emailError.textContent =
                "Please enter a valid email address.";

            isValid = false;

        }


        // ========================================
        // DEPARTMENT VALIDATION
        // ========================================

        if (departmentValue === "") {

            departmentError.textContent =
                "Please select a department.";

            isValid = false;

        }


        // ========================================
        // DOCTOR VALIDATION
        // ========================================

        if (doctorValue === "") {

            doctorError.textContent =
                "Please select a doctor.";

            isValid = false;

        }


        // ========================================
        // DATE VALIDATION
        // ========================================

        if (dateValue === "") {

            dateError.textContent =
                "Please select an appointment date.";

            isValid = false;

        }

        else {

            let selectedDate =
                new Date(dateValue);


            let today =
                new Date();


            today.setHours(
                0,
                0,
                0,
                0
            );


            if (selectedDate < today) {

                dateError.textContent =
                    "Appointment date cannot be in the past.";

                isValid = false;

            }

        }


        // ========================================
        // TIME VALIDATION
        // ========================================

        if (timeValue === "") {

            timeError.textContent =
                "Please select an appointment time.";

            isValid = false;

        }


        // ========================================
        // SYMPTOMS VALIDATION
        // ========================================

        if (symptomsValue === "") {

            symptomsError.textContent =
                "Please describe your symptoms or message.";

            isValid = false;

        }


        // ========================================
        // STOP IF VALIDATION FAILS
        // ========================================

        if (!isValid) {

            return;

        }
        
        // ========================================
// CHECK DUPLICATE APPOINTMENT
// ========================================

let duplicateAppointment =
    appointments.find(function (appointment) {

        return (
            appointment.doctor === doctorValue &&
            appointment.date === dateValue &&
            appointment.time === timeValue &&
            appointment.status !== "Cancelled" &&
            appointment.id !== editingAppointmentId
        );

    });


if (duplicateAppointment) {

    timeError.textContent =
        "This doctor is already booked for the selected date and time.";

    return;

}


        // ========================================
        // EDIT EXISTING APPOINTMENT
        // ========================================

        if (editingAppointmentId) {

            let appointmentIndex =
                appointments.findIndex(
                    function (appointment) {

                        return appointment.id ===
                            editingAppointmentId;

                    }
                );


            if (appointmentIndex !== -1) {

                appointments[appointmentIndex].name =
                    nameValue;


                appointments[appointmentIndex].age =
                    ageValue;


                appointments[appointmentIndex].gender =
                    genderValue;


                appointments[appointmentIndex].phone =
                    phoneValue;


                appointments[appointmentIndex].email =
                    emailValue;


                appointments[appointmentIndex].department =
                    departmentValue;


                appointments[appointmentIndex].doctor =
                    doctorValue;


                appointments[appointmentIndex].date =
                    dateValue;


                appointments[appointmentIndex].time =
                    timeValue;


                appointments[appointmentIndex].symptoms =
                    symptomsValue;


                // Keep current status

                appointments[appointmentIndex].status =
                    appointments[appointmentIndex].status ||
                    "Confirmed";


                // ========================================
                // SAVE UPDATED APPOINTMENT
                // ========================================

                localStorage.setItem(
                    "appointments",
                    JSON.stringify(appointments)
                );


                // ========================================
                // REMOVE EDIT MODE
                // ========================================

                localStorage.removeItem(
                    "editingAppointmentId"
                );


                // ========================================
                // SHOW SUCCESS CARD
                // ========================================

                showSuccessCard(
                    appointments[appointmentIndex],
                    "updated"
                );

            }


            return;

        }


        // ========================================
        // CREATE NEW APPOINTMENT
        // ========================================

        let appointmentId =
            "CC" + Date.now();


        let newAppointment = {

            id: appointmentId,

            name: nameValue,

            age: ageValue,

            gender: genderValue,

            phone: phoneValue,

            email: emailValue,

            department: departmentValue,

            doctor: doctorValue,

            date: dateValue,

            time: timeValue,

            symptoms: symptomsValue,

            status: "Confirmed"

        };


        // ========================================
        // ADD NEW APPOINTMENT
        // ========================================

        appointments.push(
            newAppointment
        );


        // ========================================
        // SAVE TO LOCAL STORAGE
        // ========================================

        localStorage.setItem(
            "appointments",
            JSON.stringify(appointments)
        );


        // ========================================
        // SHOW SUCCESS CARD
        // ========================================

        showSuccessCard(
            newAppointment,
            "booked"
        );

    }
);


// ========================================
// SHOW SUCCESS CARD
// ========================================

function showSuccessCard(
    appointment,
    action
) {

    // ========================================
    // HIDE FORM
    // ========================================

    appointmentForm.style.display =
        "none";


    // ========================================
    // SHOW SUCCESS CARD
    // ========================================

    appointmentSuccess.style.display =
        "block";


    // ========================================
    // CHANGE SUCCESS HEADING
    // ========================================

    let successHeading =
        appointmentSuccess.querySelector("h2");


    if (successHeading) {

        if (action === "updated") {

            successHeading.textContent =
                "Appointment Updated Successfully";

        }

        else {

            successHeading.textContent =
                "Appointment Confirmed";

        }

    }


    // ========================================
    // DISPLAY APPOINTMENT DETAILS
    // ========================================

    document.getElementById(
        "appointmentId"
    ).textContent =
        appointment.id;


    document.getElementById(
        "displayName"
    ).textContent =
        appointment.name;


    document.getElementById(
        "displayGender"
    ).textContent =
        appointment.gender;


    document.getElementById(
        "displayAge"
    ).textContent =
        appointment.age;


    document.getElementById(
        "displayPhone"
    ).textContent =
        appointment.phone;


    document.getElementById(
        "displayEmail"
    ).textContent =
        appointment.email;


    document.getElementById(
        "displayDepartment"
    ).textContent =
        appointment.department;


    document.getElementById(
        "displayDoctor"
    ).textContent =
        appointment.doctor;


    document.getElementById(
        "displayDate"
    ).textContent =
        appointment.date;


    document.getElementById(
        "displayTime"
    ).textContent =
        appointment.time;


    document.getElementById(
        "displaySymptoms"
    ).textContent =
        appointment.symptoms;

}


// ========================================
// LOGOUT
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