const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'server/.env') });
const db = require('./server/config/db');

async function updateFleet() {
    console.log("Updating fleet with realistic vehicles & photos...");

    // Update existing 3 vehicles with realistic image URLs and vehicle types
    await db.query("UPDATE vehicles SET image_url = 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop&q=80', color = 'White', vehicle_type = 'Sedan' WHERE id = 1");
    await db.query("UPDATE vehicles SET image_url = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&auto=format&fit=crop&q=80', color = 'Silver', vehicle_type = 'Station Wagon' WHERE id = 2");
    await db.query("UPDATE vehicles SET image_url = 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop&q=80', color = 'Midnight Blue', vehicle_type = 'Station Wagon' WHERE id = 5");

    // Check if new vehicles already inserted
    const [existing] = await db.query("SELECT * FROM vehicles WHERE registration_number = 'KDC 891M'");
    if (existing.length === 0) {
        const sql = `INSERT INTO vehicles (registration_number, make, model, manufacture_year, color, vehicle_type, fuel_type, status, image_url) VALUES 
        ('KDC 891M', 'Toyota', 'Land Cruiser Prado', 2023, 'Black', 'SUV 4x4', 'Diesel', 'Available', 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&auto=format&fit=crop&q=80'),
        ('KDD 552X', 'Mercedes-Benz', 'E250 AMG', 2022, 'Obsidian Black', 'Luxury Sedan', 'Petrol', 'Available', 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&auto=format&fit=crop&q=80'),
        ('KDE 104P', 'Isuzu', 'D-Max V-Cross', 2023, 'Silver Metallic', 'Pickup Truck', 'Diesel', 'On Trip', 'https://images.unsplash.com/photo-1559416523-140ddc322364?w=600&auto=format&fit=crop&q=80'),
        ('KDF 773L', 'Isuzu', 'FRR Box Truck', 2021, 'White', 'Commercial Lorry', 'Diesel', 'Maintenance', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&auto=format&fit=crop&q=80'),
        ('KDG 202E', 'Tesla', 'Model Y Long Range', 2024, 'Pearl White', 'Electric SUV', 'Electric', 'Available', 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&auto=format&fit=crop&q=80')`;
        await db.query(sql);
    }

    console.log("✅ Fleet Database successfully updated with realistic vehicles & photos!");
    process.exit(0);
}

updateFleet().catch(err => {
    console.error("Error updating database:", err);
    process.exit(1);
});
