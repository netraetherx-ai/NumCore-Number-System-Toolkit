
const resetPasswordForm =
    document.getElementById("resetPasswordForm");

const newPassword = document.getElementById("newPassword");

const confirmNewPassword =
    document.getElementById("confirmNewPassword");

const showNewPassword =
    document.getElementById("showNewPassword");

const newPasswordMessage =
    document.getElementById("newPasswordMessage");


// SHOW / HIDE PASSWORD

showNewPassword.addEventListener("change", function () {
    const type = this.checked ? "text" : "password";

    newPassword.type = type;
    confirmNewPassword.type = type;
});


// RESET PASSWORD DEMONSTRATION

resetPasswordForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const password = newPassword.value;
    const confirm = confirmNewPassword.value;

    if (password.length < 8) {
        newPasswordMessage.textContent =
            "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirm) {
        newPasswordMessage.textContent =
            "Passwords do not match.";
        return;
    }

    newPasswordMessage.textContent =
        "Demo completed! No actual password was changed.";

    sessionStorage.removeItem("NumCoreDemoResetEmail");

    setTimeout(function () {
        window.location.href = "login.html";
    }, 2000);
});
