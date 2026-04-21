import { env } from "../config/env.js";
import jwt from "jsonwebtoken";
import { apiError } from "../utils/utils.error.js";
import { successResponse } from "../utils/utils.response.js";

const checkAuth = (allowedRole) => {
    return async (req, res, next) => {
    const token = req.cookies.token;
    // console.log("Token", token)
    if (!token) {
        // return res.status(401).json({ message: "Invalid credentials" });
        throw apiError("Unauthorized", 401); 
    }

    try {
        const payload = jwt.verify(token, env.JWT_SECRET);
        console.log("Payload", payload)
        req.user = payload.id;
        if(!allowedRole.include(payload.role)){
            return next(apiError("Access denied: You do not have permission.", 403))
        }
        next();
    } catch (error) {
        // return res.status(401).json({ message: error?.message || "Unauthorized" });
        return apiError(error?.message || "Unauthorized", 401);
    }
}
}


export { checkAuth };