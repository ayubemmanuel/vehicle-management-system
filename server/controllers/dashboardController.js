const db = require("../config/db");

exports.getStatistics = async (req, res) => {

    try {

        const [[vehicles]] = await db.query(
            "SELECT COUNT(*) AS total FROM vehicles"
        );

        const [[drivers]] = await db.query(
            "SELECT COUNT(*) AS total FROM drivers"
        );

        const [[trips]] = await db.query(
            "SELECT COUNT(*) AS total FROM trips WHERE status='Ongoing'"
        );

        const [[maintenance]] = await db.query(
            "SELECT COUNT(*) AS total FROM maintenance"
        );

        // Status Breakdown
        const [statusBreakdown] = await db.query(
            "SELECT status, COUNT(*) as count FROM vehicles GROUP BY status"
        );

        // Vehicle Type Breakdown
        const [typeBreakdown] = await db.query(
            "SELECT vehicle_type, COUNT(*) as count FROM vehicles GROUP BY vehicle_type"
        );

        // Recent Vehicles for Dashboard Gallery
        const [recentVehicles] = await db.query(
            "SELECT id, registration_number, make, model, manufacture_year, color, vehicle_type, fuel_type, status, image_url FROM vehicles ORDER BY id DESC LIMIT 6"
        );

        res.json({
            success: true,
            data: {
                vehicles: vehicles.total,
                drivers: drivers.total,
                activeTrips: trips.total,
                maintenance: maintenance.total,
                statusBreakdown,
                typeBreakdown,
                recentVehicles
            }
        });

    } catch (error) {

        console.error("Dashboard Controller Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};