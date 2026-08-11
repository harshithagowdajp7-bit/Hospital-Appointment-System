let loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();

    let password = document.getElementById("loginPassword").value;


    // Get registered user from Local Storage

    let savedUser = JSON.parse(localStorage.getItem("user"));


    // Check if user is registered

    if (savedUser === null) {

        alert("No account found. Please register first.");

        return;
    }


    // Check email

    if (email !== savedUser.email) {

        alert("Incorrect email address.");

        return;
    }


    // Check password

    if (password !== savedUser.password) {

        alert("Incorrect password.");

        return;
    }


    // Login successful

    alert("Login successful!");


    // Save login status

    localStorage.setItem("isLoggedIn", "true");


    // Open appointments page

    window.location.href = "appointments.html";

});