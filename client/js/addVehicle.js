const form = document.getElementById("vehicleForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const vehicle = {
        registration_number: document.getElementById("registration_number").value,
        make: document.getElementById("make").value,
        model: document.getElementById("model").value,
        manufacture_year: document.getElementById("manufacture_year").value,
        color: document.getElementById("color").value,
        vehicle_type: document.getElementById("vehicle_type").value,
        fuel_type: document.getElementById("fuel_type").value,
        status: document.getElementById("status").value
    };

    try {
        const response = await fetch("http://localhost:5000/api/vehicles", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(vehicle)
        });

        const data = await response.json();

        if (data.success) {
            message.innerHTML =
                '<div class="alert alert-success">Vehicle added successfully!</div>';
            form.reset();
        } else {
            message.innerHTML =
                `<div class="alert alert-danger">${data.message}</div>`;
        }

    } catch (error) {
        console.error(error);
        message.innerHTML =
            '<div class="alert alert-danger">Server error. Please try again.</div>';
    }
});