const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const user = {
        full_name: document.getElementById("full_name").value,
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        role: document.getElementById("role").value
    };

    try {

        const response = await fetch("http://localhost:5000/api/auth/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)

        });

        const data = await response.json();

        if (data.success) {

            message.innerHTML =
                '<div class="alert alert-success">' +
                data.message +
                '</div>';

            form.reset();

        } else {

            message.innerHTML =
                '<div class="alert alert-danger">' +
                data.message +
                '</div>';

        }

    } catch (error) {

        message.innerHTML =
            '<div class="alert alert-danger">' +
            'Server Error' +
            '</div>';

    }

});