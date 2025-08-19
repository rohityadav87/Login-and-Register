// Toggle between Login and Registration Forms
document.getElementById("show-register").addEventListener("click", function(e) {
    e.preventDefault();
    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "block";
});

document.getElementById("show-login").addEventListener("click", function(e) {
    e.preventDefault();
    document.getElementById("register-form").style.display = "none";
    document.getElementById("login-form").style.display = "block";
});

// Login Form Validation
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;
    const errorMessage = document.getElementById("login-error");

    // Example validation (replace with real auth)
    if (username === "admin" && password === "12345") {
        errorMessage.textContent = "";
        alert("Login successful! Redirecting...");
        // window.location.href = "dashboard.html";
    } else {
        errorMessage.textContent = "Invalid username or password!";
    }
});

// Registration Form Validation
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const username = document.getElementById("reg-username").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;
    const confirmPassword = document.getElementById("reg-confirm-password").value;
    const errorMessage = document.getElementById("register-error");

    if (password !== confirmPassword) {
        errorMessage.textContent = "Passwords do not match!";
    } else {
        errorMessage.textContent = "";
        alert("Registration successful! You can now login.");
        // Switch back to login form
        document.getElementById("register-form").style.display = "none";
        document.getElementById("login-form").style.display = "block";
        // Clear form (optional)
        document.getElementById("registerForm").reset();
    }
})