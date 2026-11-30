import mongoose from "mongoose";
import { MONGO_URI } from "../../config/config.service.js";

export const dbConnection = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("mongodb is connected ");
  } catch (err) {
    throw new Error(`something is wrong with mongodb :${err}`);
  }
};
