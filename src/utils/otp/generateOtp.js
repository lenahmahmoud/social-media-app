import { randomInt } from "node:crypto";
export const generateOtp = () => {
  let otp = "";

  for (let i = 0; i < 6; i++) {
    otp += randomInt(0, 10);
  }
  return otp;
};
