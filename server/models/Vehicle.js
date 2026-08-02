const db = require("../config/db");

class Vehicle {

    // ==========================
    // Get All Vehicles
    // ==========================
    static async getAll() {

        const sql = `
            SELECT *
            FROM vehicles
            ORDER BY id DESC
        `;

        const [rows] = await db.query(sql);

        return rows;

    }

    // ==========================
    // Get Vehicle By ID
    // ==========================
    static async getById(id) {

        const sql = `
            SELECT *
            FROM vehicles
            WHERE id = ?
        `;

        const [rows] = await db.query(sql, [id]);

        return rows.length ? rows[0] : null;

    }

    // ==========================
    // Create Vehicle
    // ==========================
    static async create(vehicle) {

        const sql = `
            INSERT INTO vehicles (
                registration_number,
                make,
                model,
                manufacture_year,
                color,
                vehicle_type,
                fuel_type,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(sql, [
            vehicle.registration_number,
            vehicle.make,
            vehicle.model,
            vehicle.manufacture_year,
            vehicle.color,
            vehicle.vehicle_type,
            vehicle.fuel_type,
            vehicle.status
        ]);

        return {
            id: result.insertId,
            affectedRows: result.affectedRows
        };

    }

    // ==========================
    // Update Vehicle
    // ==========================
    static async update(id, vehicle) {

        const sql = `
            UPDATE vehicles
            SET
                registration_number = ?,
                make = ?,
                model = ?,
                manufacture_year = ?,
                color = ?,
                vehicle_type = ?,
                fuel_type = ?,
                status = ?
            WHERE id = ?
        `;

        const [result] = await db.query(sql, [
            vehicle.registration_number,
            vehicle.make,
            vehicle.model,
            vehicle.manufacture_year,
            vehicle.color,
            vehicle.vehicle_type,
            vehicle.fuel_type,
            vehicle.status,
            id
        ]);

        if (result.affectedRows === 0) {
            throw new Error("Vehicle not found.");
        }

        return {
            affectedRows: result.affectedRows
        };

    }

    // ==========================
    // Delete Vehicle
    // ==========================
    static async delete(id) {

        const sql = `
            DELETE FROM vehicles
            WHERE id = ?
        `;

        const [result] = await db.query(sql, [id]);

        if (result.affectedRows === 0) {
            throw new Error("Vehicle not found.");
        }

        return {
            affectedRows: result.affectedRows
        };

    }

}

module.exports = Vehicle;