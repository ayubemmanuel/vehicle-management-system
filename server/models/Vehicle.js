const db = require("../config/db");

class Vehicle {

    static async getAll() {

        const [rows] = await db.query(
            "SELECT * FROM vehicles ORDER BY id DESC"
        );

        return rows;

    }

    static async getById(id) {

        const [rows] = await db.query(
            "SELECT * FROM vehicles WHERE id = ?",
            [id]
        );

        return rows[0];

    }

    static async create(vehicle) {

        const sql = `
            INSERT INTO vehicles
            (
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

        return result;

    }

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

        return result;

    }

    static async delete(id) {

        const [result] = await db.query(
            "DELETE FROM vehicles WHERE id = ?",
            [id]
        );

        return result;

    }

}

module.exports = Vehicle;