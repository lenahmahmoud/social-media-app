import bcrypt from "bcrypt";
export default function compareHash(pass, hashed) {
  return bcrypt.compare(pass, hashed);
}
