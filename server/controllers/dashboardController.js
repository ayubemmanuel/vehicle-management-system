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

        res.json({
            success: true,
            data: {
                vehicles: vehicles.total,
                drivers: drivers.total,
                activeTrips: trips.total,
                maintenance: maintenance.total
            }
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};