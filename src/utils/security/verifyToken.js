import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../../config/config.service.js";
import {validateRequiredFields} from "../../validation/common.validation.js";
export default function verifyToken(token) {
  if (validateRequiredFields(token)) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }

  const payload = jwt.verify(token, JWT_SECRET);
  if (!payload) {
    throw new Error("Unuthorized", {
      cause: {
        status: 401,
        details: "invalid token",
      },
    });
  }
  return payload
}
