const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// =======================
// Register User
// =======================
exports.register = async (req, res) => {

    const {
        full_name,
        username,
        email,
        password,
        role
    } = req.body;

    try {

        db.query(
            "SELECT * FROM users WHERE email = ? OR username = ?",
            [email, username],
            async (err, results) => {

                if (err)
                    return res.status(500).json(err);

                if (results.length > 0) {
                    return res.status(400).json({
                        success: false,
                        message: "User already exists"
                    });
                }

                const hashedPassword = await bcrypt.hash(password, 10);

                db.query(
                    `INSERT INTO users(full_name,username,email,password,role)
                     VALUES(?,?,?,?,?)`,
                    [
                        full_name,
                        username,
                        email,
                        hashedPassword,
                        role || "staff"
                    ],
                    (err) => {

                        if (err)
                            return res.status(500).json(err);

                        res.status(201).json({
                            success: true,
                            message: "User registered successfully"
                        });

                    }
                );

            }
        );

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// =======================
// Login User
// =======================
exports.login = (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, results) => {

            if (err)
                return res.status(500).json(err);

            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            const user = results[0];

            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "24h"
                }
            );

            res.json({
                success: true,
                token,
                user: {
                    id: user.id,
                    full_name: user.full_name,
                    email: user.email,
                    role: user.role
                }
            });

        }
    );

};
