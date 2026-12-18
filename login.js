
const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const showPassword = document.getElementById("showPassword");
const rememberMe = document.getElementById("rememberMe");
const loginMessage = document.getElementById("loginMessage");

// SHOW / HIDE PASSWORD

showPassword.addEventListener("change", function () {
    loginPassword.type = this.checked ? "text" : "password";
});

// LOGIN FORM

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = loginEmail.value.trim();
    const password = loginPassword.value;

    if (!email || !password) {
        loginMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (password.length < 8) {
        loginMessage.textContent =
            "Password must contain at least 8 characters.";
        return;
    }

    // GET REGISTERED USER DETAILS

    const registeredEmail =
        localStorage.getItem("NumCoreRegisteredEmail");

    const registeredName =
        localStorage.getItem("NumCoreRegisteredName");

    // CHECK REGISTERED EMAIL

    if (
        !registeredEmail ||
        registeredEmail.toLowerCase() !== email.toLowerCase()
    ) {
        loginMessage.textContent =
            "Account not found. Please register first.";
        return;
    }

    // CHECK REGISTERED NAME

    if (!registeredName || !registeredName.trim()) {
        loginMessage.textContent =
            "Your name is missing. Please register again.";
        return;
    }

    const userName = registeredName.trim();

    // SAVE LOGIN DETAILS

    const storage = rememberMe.checked
        ? localStorage
        : sessionStorage;

    const otherStorage = rememberMe.checked
        ? sessionStorage
        : localStorage;

    storage.setItem("NumCoreLoggedIn", "true");
    storage.setItem("NumCoreUserName", userName);
    storage.setItem("NumCoreUserEmail", email);

    otherStorage.removeItem("NumCoreLoggedIn");
    otherStorage.removeItem("NumCoreUserName");
    otherStorage.removeItem("NumCoreUserEmail");

    loginMessage.textContent =
        "Login successful! Redirecting...";

    setTimeout(function () {
        window.location.href = "index.html";
    }, 1000);
});
