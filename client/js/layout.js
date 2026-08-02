async function loadComponent(id, file) {

    const response = await fetch(file);

    document.getElementById(id).innerHTML =
        await response.text();

}

window.addEventListener("DOMContentLoaded", async () => {

    if (document.getElementById("navbar")) {

        await loadComponent(
            "navbar",
            "../components/navbar.html"
        );

    }

    if (document.getElementById("sidebar")) {

        await loadComponent(
            "sidebar",
            "../components/sidebar.html"
        );

    }

    if (document.getElementById("footer")) {

        await loadComponent(
            "footer",
            "../components/footer.html"
        );

    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && document.getElementById("username")) {

        document.getElementById("username").textContent =
            user.full_name;

    }

});