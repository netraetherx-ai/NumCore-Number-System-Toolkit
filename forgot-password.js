
const forgotPasswordForm =
    document.getElementById("forgotPasswordForm");

const resetEmail = document.getElementById("resetEmail");
const resetMessage = document.getElementById("resetMessage");

forgotPasswordForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = resetEmail.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        resetMessage.textContent =
            "Please enter a valid email address.";
        return;
    }

    // Frontend demonstration only.
    // No actual reset email is sent.

    sessionStorage.setItem("NumCoreDemoResetEmail", email);

    resetMessage.textContent =
        "Email format accepted. Opening demo reset page...";

    setTimeout(function () {
        window.location.href = "reset-password.html";
    }, 1200);
});
