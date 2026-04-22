import { config } from "dotenv";

config();

if (!process.env.PORT) {
    throw new Error("PORT is not defined in .env");
}

export const env = {
    PORT: process.env.PORT,
    JWT_SECRET: process.env.JWT_SECRET,
    BASE_URL: process.env.BASE_URL
};