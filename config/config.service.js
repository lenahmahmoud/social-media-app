import { config } from "dotenv";
import { resolve } from "node:path";
config({
  path: resolve("./config/.env"),
});

export const PORT = process.env.PORT;
export const MONGO_URI = process.env.MONGO_URI;
export const SALT = Number(process.env.SALT);
export const JWT_SECRET = process.env.JWT_SECRET;
export const SMTP_USER = process.env.SMTP_USER;
export const SMTP_PASS = process.env.SMTP_PASS;
export const REDIS_URL= process.env.REDIS_URL