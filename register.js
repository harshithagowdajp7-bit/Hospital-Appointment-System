let registerForm = document.getElementById("registerForm");


registerForm.addEventListener("submit", function(event) {

    event.preventDefault();


    let name =
        document.getElementById("registerName").value.trim();

    let email =
        document.getElementById("registerEmail").value.trim();

    let password =
        document.getElementById("registerPassword").value;

    let confirmPassword =
        document.getElementById("confirmPassword").value;


    // Check name

    if (name === "") {

        alert("Please enter your name.");

        return;
    }


    // Check password length

    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;
    }


    // Check password match

    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;
    }


    // Create user object

    let user = {

        name: name,
        email: email,
        password: password

    };


    // Save user in Local Storage

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );


    alert("Registration successful!");


    // Go to login page

    window.location.href = "login.html";

});