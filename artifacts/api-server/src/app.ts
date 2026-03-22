import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import mongoose from "mongoose";
import router from "./routes/index.js";
import { logger } from "./lib/logger.js";
import { seedDatabase } from "./seed.js";

const app: Express = express();

const mongoUri = process.env["MONGODB_URI"];
if (!mongoUri) {
  throw new Error("MONGODB_URI must be set");
}

async function connectWithRetry(retries = 5, delayMs = 3000): Promise<void> {
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(mongoUri!, {
        serverSelectionTimeoutMS: 15000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 15000,
        tlsAllowInvalidCertificates: true,
      });
      logger.info("Connected to MongoDB Atlas");
      await seedDatabase();
      return;
    } catch (err) {
      logger.warn({ err, attempt: i + 1 }, `MongoDB connection attempt ${i + 1} failed`);
      if (i < retries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  logger.error("All MongoDB connection attempts failed");
  process.exit(1);
}

connectWithRetry();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
