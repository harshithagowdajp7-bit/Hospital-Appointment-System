// Get the form
let form = document.getElementById("appointmentForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get all input values
    let patientName = document.getElementById("patientName").value.trim();
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let department = document.getElementById("department").value;
    let doctor = document.getElementById("doctor").value;
    let appointmentDate = document.getElementById("appointmentDate").value;
    let appointmentTime = document.getElementById("appointmentTime").value;
    let symptoms = document.getElementById("symptoms").value.trim();

    // Clear all previous error messages
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("ageError").innerHTML = "";
    document.getElementById("genderError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("departmentError").innerHTML = "";
    document.getElementById("doctorError").innerHTML = "";
    document.getElementById("dateError").innerHTML = "";
    document.getElementById("timeError").innerHTML = "";
    document.getElementById("symptomsError").innerHTML = "";

    let isValid = true;

    // Patient Name Validation
    if (patientName === "") {
        document.getElementById("nameError").innerHTML = "Please enter your name";
        isValid = false;
    }

    // Age Validation
    if (age === "" || age < 1 || age > 120) {
        document.getElementById("ageError").innerHTML = "Please enter a valid age";
        isValid = false;
    }

    // Gender Validation
    if (gender === "") {
        document.getElementById("genderError").innerHTML = "Please select your gender";
        isValid = false;
    }

    // Phone Validation
    if (!/^[0-9]{10}$/.test(phone)) {
        document.getElementById("phoneError").innerHTML = "Enter a valid 10-digit phone number";
        isValid = false;
    }

    // Email Validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailError").innerHTML = "Enter a valid email address";
        isValid = false;
    }

    // Department Validation
    if (department === "") {
        document.getElementById("departmentError").innerHTML = "Please select a department";
        isValid = false;
    }

    // Doctor Validation
    if (doctor === "") {
        document.getElementById("doctorError").innerHTML = "Please select a doctor";
        isValid = false;
    }

    // Date Validation
    if (appointmentDate === "") {
        document.getElementById("dateError").innerHTML = "Please select an appointment date";
        isValid = false;
    } else {

        let today = new Date().toISOString().split("T")[0];

        if (appointmentDate < today) {
            document.getElementById("dateError").innerHTML = "Please select today or a future date";
            isValid = false;
        }
    }

    // Time Validation
    if (appointmentTime === "") {
        document.getElementById("timeError").innerHTML = "Please select appointment time";
        isValid = false;
    }

    // Symptoms Validation
    if (symptoms === "") {
        document.getElementById("symptomsError").innerHTML = "Please describe your symptoms";
        isValid = false;
    }

    // Success
    if (isValid) {

    // Create Appointment ID
    let appointmentId =
        "CC" + Math.floor(Math.random() * 9000 + 1000);


    // Create appointment object
    let appointment = {

        id: appointmentId,
        name: patientName,
        age: age,
        gender: gender,
        phone: phone,
        email: email,
        department: department,
        doctor: doctor,
        date: appointmentDate,
        time: appointmentTime,
        symptoms: symptoms,
        status: "Confirmed"

    };


    // Get existing appointments
    let appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];


    // Add new appointment
    appointments.push(appointment);


    // Save appointments
    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );


    // Show success card
    document.getElementById("appointmentSuccess").style.display = "block";

    document.getElementById("appointmentId").innerHTML = appointmentId;

    document.getElementById("displayName").innerHTML = patientName;

    document.getElementById("displayGender").innerHTML = gender;

    document.getElementById("displayAge").innerHTML = age;

    document.getElementById("displayPhone").innerHTML = phone;

    document.getElementById("displayEmail").innerHTML = email;

    document.getElementById("displayDepartment").innerHTML = department;

    document.getElementById("displayDoctor").innerHTML = doctor;

    document.getElementById("displayDate").innerHTML = appointmentDate;

    document.getElementById("displayTime").innerHTML = appointmentTime;

    document.getElementById("displaySymptoms").innerHTML = symptoms;


    // Clear form
    form.reset();

    }
});