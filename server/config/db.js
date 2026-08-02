const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function initDatabase() {
    try {
        const connection = await pool.getConnection();
        console.log("✅ Connected to MySQL Database");

        // Ensure image_url column exists in vehicles table
        try {
            await connection.query("ALTER TABLE vehicles ADD COLUMN image_url VARCHAR(500) DEFAULT NULL");
            console.log("✅ Added image_url column to vehicles table");
        } catch (err) {
            // ER_DUP_FIELDNAME / duplicate column is expected if already added
            if (err.errno !== 1060 && !err.message.includes("Duplicate column")) {
                console.log("Notice on image_url column check:", err.message);
            }
        }

        connection.release();
    } catch (error) {
        console.error("❌ Database Connection Failed");
        console.error(error.message);
    }
}

initDatabase();

module.exports = pool;