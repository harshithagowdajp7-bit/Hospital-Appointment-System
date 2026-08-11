let adminLoginForm = document.getElementById("adminLoginForm");

adminLoginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("adminEmail").value.trim();
    let password = document.getElementById("adminPassword").value;

    let adminEmail = "admin@citycare.com";
    let adminPassword = "admin123";

    if (email === adminEmail && password === adminPassword) {

        localStorage.setItem("isAdminLoggedIn", "true");

        alert("Admin login successful!");

        window.location.href = "admin.html";

    } else {

        alert("Invalid admin email or password.");

    }

});