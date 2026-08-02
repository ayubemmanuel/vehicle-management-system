document.addEventListener("DOMContentLoaded", async () => {

    try {

        const result = await apiRequest("/dashboard/statistics");

        if (result.success) {

            document.getElementById("totalVehicles").textContent =
                result.data.vehicles;

            document.getElementById("totalDrivers").textContent =
                result.data.drivers;

            document.getElementById("activeTrips").textContent =
                result.data.activeTrips;

            document.getElementById("maintenanceCount").textContent =
                result.data.maintenance;

        }

    } catch (error) {

        console.error("Dashboard Error:", error);

    }

});