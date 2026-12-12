import { createClient } from "redis";
import { REDIS_URL } from "../../config/config.service.js";
export const client = createClient({
  url: REDIS_URL,
});
export const redisConnection = async () => {
  try {
    await client.connect();
    console.log("created");
  } catch (err) {
    console.log(err);
    throw err;
  }
};
