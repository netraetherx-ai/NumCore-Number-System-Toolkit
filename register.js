
const registerForm = document.getElementById("registerForm");

const registerName = document.getElementById("registerName");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const confirmPassword = document.getElementById("confirmPassword");

const showRegisterPassword =
    document.getElementById("showRegisterPassword");

const registerMessage =
    document.getElementById("registerMessage");

const passwordStrength =
    document.getElementById("passwordStrength");

const strengthContainer =
    document.querySelector(".password-strength-bars");


// SHOW / HIDE PASSWORD

showRegisterPassword.addEventListener("change", function () {
    const type = this.checked ? "text" : "password";

    registerPassword.type = type;
    confirmPassword.type = type;
});


// PASSWORD STRENGTH CHECKER

registerPassword.addEventListener("input", function () {
    const password = this.value;
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    strengthContainer.className = "password-strength-bars";

    if (password.length === 0) {
        passwordStrength.textContent = "Password strength: Not entered";
    } else if (score <= 2) {
        strengthContainer.classList.add("strength-weak");
        passwordStrength.textContent = "Password strength: Weak";
    } else if (score <= 4) {
        strengthContainer.classList.add("strength-medium");
        passwordStrength.textContent = "Password strength: Medium";
    } else {
        strengthContainer.classList.add("strength-strong");
        passwordStrength.textContent = "Password strength: Strong";
    }
});


// REGISTRATION FORM

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = registerName.value.trim();
    const email = registerEmail.value.trim();
    const password = registerPassword.value;
    const confirm = confirmPassword.value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !password || !confirm) {
        registerMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (name.length < 2) {
        registerMessage.textContent = "Please enter a valid name.";
        return;
    }

    if (!emailPattern.test(email)) {
        registerMessage.textContent = "Please enter a valid email address.";
        return;
    }

    if (password.length < 8) {
        registerMessage.textContent =
            "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirm) {
        registerMessage.textContent = "Passwords do not match.";
        return;
    }

    // SAVE REGISTERED USER DETAILS

    localStorage.setItem("NumCoreRegisteredName", name);
    localStorage.setItem("NumCoreRegisteredEmail", email);

    // SAVE CURRENT USER DETAILS

    localStorage.setItem("NumCoreUserName", name);
    localStorage.setItem("NumCoreUserEmail", email);

    // SET LOGIN STATUS

    localStorage.setItem("NumCoreLoggedIn", "true");

    sessionStorage.removeItem("NumCoreLoggedIn");
    sessionStorage.removeItem("NumCoreUserName");
    sessionStorage.removeItem("NumCoreUserEmail");

    registerMessage.textContent =
        "Registration successful! Redirecting...";

    setTimeout(function () {
        window.location.href = "index.html";
    }, 1000);
});
