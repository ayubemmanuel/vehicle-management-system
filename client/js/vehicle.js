let vehicleTable = null;

// ===============================
// Initialize Page
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    loadVehicles();

    document
        .getElementById("vehicleForm")
        .addEventListener("submit", saveVehicle);
});

// ===============================
// Load All Vehicles
// ===============================
async function loadVehicles() {

    try {

        const result = await apiRequest("/vehicles");

        if (!result.success) {
            return Swal.fire("Error", result.message, "error");
        }

        const tbody = document.getElementById("vehicleTableBody");
        tbody.innerHTML = "";

        result.data.forEach(vehicle => {

            tbody.innerHTML += `
                <tr>
                    <td>${vehicle.registration_number}</td>
                    <td>${vehicle.make}</td>
                    <td>${vehicle.model}</td>
                    <td>${vehicle.manufacture_year}</td>
                    <td>${vehicle.color || ""}</td>
                    <td>${vehicle.fuel_type || ""}</td>
                    <td>
                        <span class="badge badge-${statusColor(vehicle.status)}">
                            ${vehicle.status}
                        </span>
                    </td>
                    <td>

                        <button
                            class="btn btn-warning btn-sm"
                            onclick="editVehicle(${vehicle.id})">

                            <i class="fas fa-edit"></i>

                        </button>

                        <button
                            class="btn btn-danger btn-sm"
                            onclick="deleteVehicle(${vehicle.id})">

                            <i class="fas fa-trash"></i>

                        </button>

                    </td>
                </tr>
            `;

        });

        if ($.fn.DataTable.isDataTable("#vehicleTable")) {
            $("#vehicleTable").DataTable().destroy();
        }

        vehicleTable = $("#vehicleTable").DataTable({
            responsive: true,
            autoWidth: false,
            pageLength: 10
        });

    } catch (error) {

        console.error(error);

        Swal.fire("Error", "Unable to load vehicles.", "error");

    }

}

// ===============================
// Save Vehicle
// ===============================
async function saveVehicle(e) {

    e.preventDefault();

    const id = document.getElementById("vehicleId").value;

    const vehicle = {
        registration_number: document.getElementById("registration_number").value.trim(),
        make: document.getElementById("make").value.trim(),
        model: document.getElementById("model").value.trim(),
        manufacture_year: document.getElementById("manufacture_year").value,
        color: document.getElementById("color").value.trim(),
        vehicle_type: document.getElementById("vehicle_type").value.trim(),
        fuel_type: document.getElementById("fuel_type").value,
        status: document.getElementById("status").value
    };

    console.log("Saving Vehicle:", vehicle);

    try {

        let response;

        if (id === "") {

            response = await apiRequest(
                "/vehicles",
                "POST",
                vehicle
            );

        } else {

            response = await apiRequest(
                `/vehicles/${id}`,
                "PUT",
                vehicle
            );

        }

        console.log(response);

        if (!response.success) {
            return Swal.fire("Error", response.message, "error");
        }

        Swal.fire({
            icon: "success",
            title: "Success",
            text: response.message,
            timer: 1500,
            showConfirmButton: false
        });

        document.getElementById("vehicleForm").reset();
        document.getElementById("vehicleId").value = "";

        $("#vehicleModal").modal("hide");

        loadVehicles();

    } catch (error) {

        console.error(error);

        Swal.fire("Error", "Failed to save vehicle.", "error");

    }

}

// ===============================
// Edit Vehicle
// ===============================
async function editVehicle(id) {

    try {

        const result = await apiRequest(`/vehicles/${id}`);

        if (!result.success) {
            return Swal.fire("Error", result.message, "error");
        }

        const vehicle = result.data;

        document.getElementById("vehicleId").value = vehicle.id;
        document.getElementById("registration_number").value = vehicle.registration_number;
        document.getElementById("make").value = vehicle.make;
        document.getElementById("model").value = vehicle.model;
        document.getElementById("manufacture_year").value = vehicle.manufacture_year;
        document.getElementById("color").value = vehicle.color;
        document.getElementById("vehicle_type").value = vehicle.vehicle_type;
        document.getElementById("fuel_type").value = vehicle.fuel_type;
        document.getElementById("status").value = vehicle.status;

        document.querySelector(".modal-title").innerText = "Edit Vehicle";

        $("#vehicleModal").modal("show");

    } catch (error) {

        console.error(error);

        Swal.fire("Error", "Unable to load vehicle.", "error");

    }

}

// ===============================
// Delete Vehicle
// ===============================
async function deleteVehicle(id) {

    const confirm = await Swal.fire({
        title: "Delete Vehicle?",
        text: "This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Delete",
        confirmButtonColor: "#d33"
    });

    if (!confirm.isConfirmed) return;

    try {

        const result = await apiRequest(
            `/vehicles/${id}`,
            "DELETE"
        );

        if (!result.success) {
            return Swal.fire("Error", result.message, "error");
        }

        Swal.fire(
            "Deleted!",
            result.message,
            "success"
        );

        loadVehicles();

    } catch (error) {

        console.error(error);

        Swal.fire(
            "Error",
            "Unable to delete vehicle.",
            "error"
        );

    }

}

// ===============================
// Badge Colour
// ===============================
function statusColor(status) {

    switch (status) {

        case "Available":
            return "success";

        case "On Trip":
            return "primary";

        case "Maintenance":
            return "warning";

        case "Inactive":
            return "secondary";

        default:
            return "info";

    }

}