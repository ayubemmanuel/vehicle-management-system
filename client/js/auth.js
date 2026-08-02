function isLoggedIn() {

    return localStorage.getItem("token") !== null;

}

function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "../auth/login.html";

}

function getUser() {

    return JSON.parse(localStorage.getItem("user"));

}