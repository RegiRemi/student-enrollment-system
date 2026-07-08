import dotenv from "dotenv";
import app from "./app";
import { env } from "./config/env.config";
import { connectDatabase } from "./config/db.config";
import log from "./utils/logger";

dotenv.config();

const startServer = async (): Promise<void> => {
  let port = env.PORT
  try {
    await connectDatabase();

    app.listen(env.PORT, () => {
      log.info(`Server running on port ${port}`);
      log.info(`Health check: http://localhost:${port}/health`);
    });

  } catch (error) {
    if (error instanceof Error) {
      log.error("Server startup failed:", error.message);
      process.exit(1);
    }
  }
};

startServer();