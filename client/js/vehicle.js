let vehicleTable = null;

document.addEventListener("DOMContentLoaded", () => {
    loadVehicles();

    document
        .getElementById("vehicleForm")
        .addEventListener("submit", saveVehicle);
});

// ==========================
// Load Vehicles
// ==========================
async function loadVehicles() {
    try {
        const result = await apiRequest("/vehicles");

        if (!result.success) {
            showError(result.message);
            return;
        }

        if ($.fn.DataTable.isDataTable("#vehicleTable")) {
            $("#vehicleTable").DataTable().destroy();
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
                    <td>${vehicle.color ?? ""}</td>
                    <td>${vehicle.fuel_type ?? ""}</td>
                    <td>
                        <span class="badge badge-${getStatusColor(vehicle.status)}">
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

        vehicleTable = $("#vehicleTable").DataTable({
            responsive: true,
            autoWidth: false,
            pageLength: 10
        });

    } catch (error) {
        console.error(error);
        showError("Unable to load vehicles.");
    }
}

// ==========================
// Save Vehicle
// ==========================
async function saveVehicle(e) {

    e.preventDefault();

    const id = document.getElementById("vehicleId").value;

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

        let result;

        if (id === "") {

            result = await apiRequest(
                "/vehicles",
                "POST",
                vehicle
            );

        } else {

            result = await apiRequest(
                `/vehicles/${id}`,
                "PUT",
                vehicle
            );

        }

        if (result.success) {

            showSuccess(result.message || "Vehicle saved successfully.");

            $("#vehicleModal").modal("hide");

            document.getElementById("vehicleForm").reset();

            document.getElementById("vehicleId").value = "";

            loadVehicles();

        } else {

            showError(result.message);

        }

    } catch (error) {

        console.error(error);

        showError("Server error.");

    }

}

// ==========================
// Edit Vehicle
// ==========================
async function editVehicle(id) {

    try {

        const result = await apiRequest(`/vehicles/${id}`);

        if (!result.success) {

            showError(result.message);

            return;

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

        $(".modal-title").text("Edit Vehicle");

        $("#vehicleModal").modal("show");

    } catch (error) {

        console.error(error);

        showError("Unable to load vehicle.");

    }

}

// ==========================
// Delete Vehicle
// ==========================
function deleteVehicle(id) {

    Swal.fire({

        title: "Delete Vehicle?",
        text: "This action cannot be undone.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        confirmButtonText: "Delete"

    }).then(async (result) => {

        if (!result.isConfirmed) return;

        try {

            const response = await apiRequest(
                `/vehicles/${id}`,
                "DELETE"
            );

            if (response.success) {

                showSuccess("Vehicle deleted successfully.");

                loadVehicles();

            } else {

                showError(response.message);

            }

        } catch (error) {

            console.error(error);

            showError("Unable to delete vehicle.");

        }

    });

}

// ==========================
// Status Badge Colours
// ==========================
function getStatusColor(status) {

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