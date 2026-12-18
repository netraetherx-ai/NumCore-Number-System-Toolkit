
// ======================================
// NumCore - AUTHENTICATION CHECK
// ======================================

(function () {

    const isLoggedIn =
        localStorage.getItem("NumCoreLoggedIn") === "true" ||
        sessionStorage.getItem("NumCoreLoggedIn") === "true";

    if (!isLoggedIn) {
        window.location.replace("login.html");
    }

})();


// ======================================
// LOGOUT FUNCTION
// ======================================

function logout() {

    const confirmLogout = window.confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {

        localStorage.removeItem("NumCoreLoggedIn");
        sessionStorage.removeItem("NumCoreLoggedIn");

        window.location.href = "login.html";

    }

}
