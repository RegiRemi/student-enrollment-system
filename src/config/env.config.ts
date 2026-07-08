import dotenv from "dotenv";
import { SignOptions } from "jsonwebtoken";

dotenv.config();

interface EnvironmentConfig {
    PORT: number;
    MONGO_URI: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN: SignOptions["expiresIn"];
}

const getEnvironmentVariable = (key: string): string => {
    const value = process.env[key];
    if (!value) {
        throw new Error(`${key} is missing in environment variables`);
    }
    return value;
};

export const env: EnvironmentConfig = {
    PORT: Number(process.env.PORT) || 3000,
    MONGO_URI: getEnvironmentVariable("MONGO_URI"),
    JWT_SECRET: getEnvironmentVariable("JWT_SECRET"),
    JWT_EXPIRES_IN: getEnvironmentVariable("JWT_EXPIRES_IN") as SignOptions["expiresIn"],
};