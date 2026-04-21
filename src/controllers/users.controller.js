import * as UserService from "../services/users.service.js";
import { successResponse } from "../utils/utils.response.js";
import { apiError } from "../utils/utils.error.js";
import jwt from 'jsonwebtoken'
import { env } from "../config/env.js";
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
        if (user) {
            const token = jwt.sign({
                id: user.id,
                role: user.role
            }, env.JWT_SECRET, {
                expiresIn: '15m'
            });
            res.cookie('token', token, {
                maxAge: 15 * 24 * 60 * 60 * 1000,
                httpOnly: true,
                sameSite: "strict",
                secure: false
            })
            return successResponse(res, user, "Login successfully", 201);
        }
        return successResponse(res, null, "Login failed", 401);

        // if (user) {
        //     res.cookie("token", user, {
        //         httpOnly: true,
        //         secure: true,
        //         maxAge: 15 * 60 * 1000,
        //         sameSite: "strict"
        //     })
        //     return successResponse(res, user, "Login successfully", 201);
        // }


    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message
        })
    }
}

export { registerUser, loginuser };