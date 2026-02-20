import userSchema from "../models/userSchema.js";
import jwt from "jsonwebtoken";

export const authUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authorization token missing or invalid",
            });
        }

        const token = authHeader.split(" ")[1];

        jwt.verify(token, process.env.secretKey, async (err, decoded) => {
            if (err) {
                if (err.name === "TokenExpiredError") {
                    return res.status(401).json({
                        success: false,
                        message: "Token expired!",
                    });
                }

                return res.status(401).json({
                    success: false,
                    message: "Invalid token!",
                });
            }

            const { id } = decoded;

            const user = await userSchema.findById(id);
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "User not found!",
                });
            }

            req.userId = id; // attach user id to request
            next(); //pass control to next middleware/route
        });

    } catch (e) {
        return res.status(500).json({
            success: false,
            message: e.message,
        });
    }
};
