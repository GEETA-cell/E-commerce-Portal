function validateRegister() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("pass").value;
    let cpass = document.getElementById("cpass").value;

    if (name === "" || email === "" || pass === "" || cpass === "") {
        alert("All fields are required!");
        return false;
    }
    if (!email.includes("@")) {
        alert("Enter a valid email!");
        return false;
    }
    if (pass.length < 6) {
        alert("Password should be at least 6 characters!");
        return false;
    }
    if (pass !== cpass) {
        alert("Passwords do not match!");
        return false;
    }
    alert("Registration Successful!");
    return true;
}

function validateLogin() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;

    if (email === "" || pass === "") {
        alert("All fields are required!");
        return false;
    }
    alert("Login Successful!");
    return true;
}