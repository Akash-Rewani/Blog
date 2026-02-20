import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";

// export const verifyToken = async (req, res) => {
//     try {
//         const authHeader = req.headers.authorization;
//         if (!authHeader || !authHeader.startsWith("Bearer")) {
//             return res.status(401).json({
//                 success: true,
//                 message: "Token authorization invalid or not found!"
//             });
//         }
//         else {
//             const token = authHeader.split(" ")[1];
//             jwt.verify(token, process.env.secretKey, async (err, decoded) => {
//                 if (err) {
//                     if (err.message === "TokenExpiredError") {
//                         return res.status(401).json({
//                             success: false,
//                             message: "Token expired!"
//                         })
//                     }
//                     return res.status(401).json({
//                         success: false,
//                         message: "Token invalid!"
//                     })
//                 }
//                 else {
//                     const { id } = decoded;
//                     const user = await userSchema.findById(id);
//                     if (!user) {
//                         return res.status(401).json({
//                             success: false,
//                             message: "User not found!"
//                         })
//                     }
//                     else {
//                         user.token = null;
//                         user.isVerified = true;
//                         await user.save();
//                         return res.status(200).json({
//                             success: true,
//                             message: "User verified successfully!"
//                         })
//                     }
//                 }
//             })
//         }
//     } catch (e) {
//         return res.status(500).jason({
//             success: false,
//             message: e.message
//         })
//     }
// }


export const verifyToken = async (req, res) => {
    try {
        const { token } = req.params;

        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Token missing"
            });
        }

        const decoded = jwt.verify(token, process.env.secretKey);

        const user = await userSchema.findById(decoded.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        user.isVerified = true;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Email verified successfully!"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
