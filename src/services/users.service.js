import bcrypt from "bcryptjs";
import { prisma } from "../config/db.js";
import { apiError } from "../utils/utils.error.js";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
const registerUser = async ({ email, password, name }) => {

    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        throw apiError("User already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            name
        }
    });

    return newUser;
};

const loginUser = async ({ email, password }) => {

    const user = await prisma.user.findUnique({
        where: { email }
    });
    if (!user) {
        throw apiError("Invalid credentials", 401)
    }
    const comparePassword = await bcrypt.compare(password, user.password)

    if (!comparePassword) {
        throw apiError("Invalid credentials", 401)
    }
    // const token = jwt.sign({
    //     id: user.id,
    // }, env.JWT_SECRET, {
    //     expiresIn: '15m'
    // })
    // return token;
    return user;
}

export { registerUser, loginUser };