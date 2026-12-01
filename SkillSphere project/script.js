// Login Form
function showLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("signupForm").style.display = "none";
}

// Signup Form
function showSignup() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
}

// Login Validation
let loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Login form submitted successfully!");
    });
}

// Signup Validation
let signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let password = signupForm.querySelectorAll("input")[2].value;
        let confirmPassword = signupForm.querySelectorAll("input")[3].value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
        }
        else {
            alert("Registration successful!");
            signupForm.reset();
        }
    });
}

// Contact Form
let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Your message has been submitted successfully!");

        contactForm.reset();
    });
}

function showMessage(course) {
    alert("You selected " + course + " course!");
}

function showInstructor(name, subject) {
    alert("Instructor: " + name + "\nSubject: " + subject);
}

function welcomeMessage() {
    alert("Welcome to Skill Sphere! Start Learning Today.");
}