const Vehicle = require("../models/Vehicle");

// =====================================
// Get All Vehicles
// GET /api/v1/vehicles
// =====================================
exports.getVehicles = async (req, res) => {

    try {

        const vehicles = await Vehicle.getAll();

        res.status(200).json({
            success: true,
            count: vehicles.length,
            data: vehicles
        });

    } catch (error) {

        console.error("Get Vehicles Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve vehicles.",
            error: error.message
        });

    }

};

// =====================================
// Get Vehicle By ID
// GET /api/v1/vehicles/:id
// =====================================
exports.getVehicleById = async (req, res) => {

    try {

        const { id } = req.params;

        const vehicle = await Vehicle.getById(id);

        if (!vehicle) {

            return res.status(404).json({
                success: false,
                message: "Vehicle not found."
            });

        }

        res.status(200).json({
            success: true,
            data: vehicle
        });

    } catch (error) {

        console.error("Get Vehicle Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve vehicle.",
            error: error.message
        });

    }

};

// =====================================
// Create Vehicle
// POST /api/v1/vehicles
// =====================================
exports.createVehicle = async (req, res) => {

    try {

        const vehicle = await Vehicle.create(req.body);

        res.status(201).json({
            success: true,
            message: "Vehicle created successfully.",
            data: vehicle
        });

    } catch (error) {

        console.error("Create Vehicle Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create vehicle.",
            error: error.message
        });

    }

};

// =====================================
// Update Vehicle
// PUT /api/v1/vehicles/:id
// =====================================
exports.updateVehicle = async (req, res) => {

    try {

        const { id } = req.params;

        await Vehicle.update(id, req.body);

        const updatedVehicle = await Vehicle.getById(id);

        res.status(200).json({
            success: true,
            message: "Vehicle updated successfully.",
            data: updatedVehicle
        });

    } catch (error) {

        console.error("Update Vehicle Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// =====================================
// Delete Vehicle
// DELETE /api/v1/vehicles/:id
// =====================================
exports.deleteVehicle = async (req, res) => {

    try {

        const { id } = req.params;

        await Vehicle.delete(id);

        res.status(200).json({
            success: true,
            message: "Vehicle deleted successfully."
        });

    } catch (error) {

        console.error("Delete Vehicle Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};