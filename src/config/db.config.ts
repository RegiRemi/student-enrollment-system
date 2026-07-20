import mongoose from "mongoose";
import { env } from "./env.config";
import log from '../utils/logger'

export const connectDatabase = async (): Promise<void> => {
    try {
        await mongoose.connect(env.MONGO_URI!);
        log.info("MongoDB Connected Successfully");

    } catch (error) {
        if (error instanceof Error) {
            log.error("MongoDB Connection Failed:", error.message);
            throw error;
        }
        throw new Error("Unknown database connection error");
    }
};



//djgsabhdb
//wehrfgqwyhd


//gdsh /