import jwt from "jsonwebtoken";
import {validateRequiredFields} from "../../validation/common.validation.js";
import { JWT_SECRET } from "../../../config/config.service.js";
export default function generateToken(_id, role) {
  const missingFields = validateRequiredFields(_id, role);
  if (missingFields) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }
  return jwt.sign({ _id, role }, JWT_SECRET);
}
