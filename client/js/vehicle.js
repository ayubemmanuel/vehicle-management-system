let vehicleTable = null;

// ===============================
// Curated Realistic Vehicle Stock Photos (Unsplash High-Res)
// ===============================
const REALISTIC_VEHICLE_IMAGES = {
    sedan: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&auto=format&fit=crop&q=80",
    suv: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&auto=format&fit=crop&q=80",
    truck: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=500&auto=format&fit=crop&q=80",
    van: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=500&auto=format&fit=crop&q=80",
    pickup: "https://images.unsplash.com/photo-1559416523-140ddc322364?w=500&auto=format&fit=crop&q=80",
    electric: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=500&auto=format&fit=crop&q=80",
    bus: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=500&auto=format&fit=crop&q=80",
    default: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&auto=format&fit=crop&q=80"
};

function getVehicleImageUrl(vehicle) {
    if (vehicle.image_url && vehicle.image_url.trim() !== "") {
        return vehicle.image_url;
    }

    const type = (vehicle.vehicle_type || "").toLowerCase();
    const make = (vehicle.make || "").toLowerCase();
    const fuel = (vehicle.fuel_type || "").toLowerCase();

    if (type.includes("suv") || make.includes("land cruiser") || make.includes("prado")) {
        return REALISTIC_VEHICLE_IMAGES.suv;
    }
    if (type.includes("truck") || type.includes("lorry") || type.includes("tipper")) {
        return REALISTIC_VEHICLE_IMAGES.truck;
    }
    if (type.includes("van") || type.includes("transit") || type.includes("matatu")) {
        return REALISTIC_VEHICLE_IMAGES.van;
    }
    if (type.includes("pickup") || make.includes("hilux") || make.includes("isuzu")) {
        return REALISTIC_VEHICLE_IMAGES.pickup;
    }
    if (type.includes("bus")) {
        return REALISTIC_VEHICLE_IMAGES.bus;
    }
    if (fuel.includes("electric") || make.includes("tesla")) {
        return REALISTIC_VEHICLE_IMAGES.electric;
    }
    if (type.includes("sedan") || type.includes("saloon") || make.includes("toyota") || make.includes("benz") || make.includes("bmw")) {
        return REALISTIC_VEHICLE_IMAGES.sedan;
    }

    return REALISTIC_VEHICLE_IMAGES.default;
}

function previewVehicleImage(url, title) {
    Swal.fire({
        title: title,
        imageUrl: url,
        imageAlt: title,
        imageWidth: 600,
        imageHeight: 380,
        customClass: {
            image: "rounded shadow"
        },
        confirmButtonText: "Close",
        confirmButtonColor: "#007bff"
    });
}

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
            const imgUrl = getVehicleImageUrl(vehicle);
            const titleEscaped = `${vehicle.make} ${vehicle.model} (${vehicle.registration_number})`.replace(/'/g, "\\'");

            tbody.innerHTML += `
                <tr>
                    <td class="text-center align-middle" style="width: 85px;">
                        <img src="${imgUrl}"
                             alt="${vehicle.make} ${vehicle.model}"
                             class="vehicle-avatar rounded shadow-sm"
                             title="Click for full-screen photo"
                             onclick="previewVehicleImage('${imgUrl}', '${titleEscaped}')"
                             onerror="this.src='${REALISTIC_VEHICLE_IMAGES.default}'">
                    </td>
                    <td class="align-middle">
                        <span class="license-plate-badge">${vehicle.registration_number}</span>
                    </td>
                    <td class="align-middle font-weight-bold" style="color: #1e293b;">${vehicle.make}</td>
                    <td class="align-middle">${vehicle.model}</td>
                    <td class="align-middle">${vehicle.manufacture_year || "-"}</td>
                    <td class="align-middle">${vehicle.color || "-"}</td>
                    <td class="align-middle"><span class="badge badge-light border">${vehicle.fuel_type || "Petrol"}</span></td>
                    <td class="align-middle">
                        <span class="badge badge-${statusColor(vehicle.status)}" style="font-size: 0.82rem; padding: 0.35rem 0.65rem;">
                            ${vehicle.status}
                        </span>
                    </td>
                    <td class="align-middle text-center">

                        <button
                            class="btn btn-warning btn-sm mr-1"
                            onclick="editVehicle(${vehicle.id})"
                            title="Edit Vehicle">

                            <i class="fas fa-edit"></i>

                        </button>

                        <button
                            class="btn btn-danger btn-sm"
                            onclick="deleteVehicle(${vehicle.id})"
                            title="Delete Vehicle">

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
    const imageUrlInput = document.getElementById("image_url") ? document.getElementById("image_url").value.trim() : "";

    const vehicle = {
        registration_number: document.getElementById("registration_number").value.trim(),
        make: document.getElementById("make").value.trim(),
        model: document.getElementById("model").value.trim(),
        manufacture_year: document.getElementById("manufacture_year").value,
        color: document.getElementById("color").value.trim(),
        vehicle_type: document.getElementById("vehicle_type").value.trim(),
        fuel_type: document.getElementById("fuel_type").value,
        status: document.getElementById("status").value,
        image_url: imageUrlInput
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
        if (document.getElementById("image_url")) {
            document.getElementById("image_url").value = "";
        }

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
        document.getElementById("vehicle_type").value = vehicle.vehicle_type || "";
        document.getElementById("fuel_type").value = vehicle.fuel_type;
        document.getElementById("status").value = vehicle.status;
        if (document.getElementById("image_url")) {
            document.getElementById("image_url").value = vehicle.image_url || "";
        }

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