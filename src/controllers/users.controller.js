import * as UserService from "../services/users.service.js";
import { successResponse } from "../utils/utils.response.js";
const registerUser = async (req, res) => {
    try {
        const { email, password, name } = req.body;

        if (!email || !password) {
            return successResponse(res).status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await UserService.registerUser({ email, password, name });

        return successResponse(res, user, "User created successfully", 201);

    } catch (error) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message
        });
    }
};

const loginuser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return successResponse(res).status(400).json({
                message: "Email and password is required"
            });
        }
        const user = await UserService.loginUser({ email, password });
        return successResponse(res, user, "Login successfully", 201);
    } catch (error) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message
        })
    }
}

export { registerUser, loginuser };