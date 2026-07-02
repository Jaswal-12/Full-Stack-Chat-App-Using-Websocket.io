import jwt from 'jsonwebtoken';
import User from '../models/userModels.js'; 

export const isLogin = async (req, res, next) => { 
    try {
        const token = req.cookies.jwt;

        if (!token) {
            return res.status(401).send({
                success: false,
                message: "User Unauthorized - No Token Provided"
            });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        if (!decode) {
            return res.status(401).send({
                success: false,
                message: "User Unauthorized - Invalid Token"
            });
        }

        // Handles both userId or _id based on your token configuration
        const user = await User.findById(decode.userId || decode._id).select("-password");

        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        // Attach user data to the request object
        req.user = user;
        
        // Pass control to the sendMessage controller
        next();
        
    } catch (error) {
        console.log(`Error in isLogin middleware: ${error.message}`);
        return res.status(500).send({
            success: false,
            message: error.message 
        });
    }
};