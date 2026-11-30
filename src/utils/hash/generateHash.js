import bcrypt from "bcrypt";
import { SALT } from "../../../config/config.service.js";
export default function generateHash(password) {
  return bcrypt.hash(password, SALT);
}
