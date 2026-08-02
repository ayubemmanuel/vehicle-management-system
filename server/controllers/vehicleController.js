const Vehicle = require("../models/Vehicle");

exports.getVehicles = async (req, res) => {

    try {

        const vehicles = await Vehicle.getAll();

        res.json({
            success: true,
            data: vehicles
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
exports.createVehicle = async (req, res) => {

    try {

        const result = await Vehicle.create(req.body);

        res.status(201).json({
            success: true,
            message: "Vehicle added successfully.",
            id: result.insertId
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};