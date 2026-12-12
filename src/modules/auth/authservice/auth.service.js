import { userModel } from "../../../DB/models/User.model.js";
import {
  validateSignUp,
  validateLogin,
} from "../../../validation/auth.validation.js";
import { validateRequiredFields } from "../../../validation/common.validation.js";
import generateHash from "../../../utils/hash/generateHash.js";
import compareHash from "../../../utils/hash/compareHash.js";
import generateToken from "../../../utils/security/generateToken.js";
import { generateOtp } from "../../../utils/otp/generateOtp.js";
import { eventEmitter } from "../../../events/eventEmitter.js";
import { AUTH_EVENTS } from "../../../events/auth.events.js";
import "../../../listeners/sendVerificationEmail.listner.js";
import { client } from "../../../DB/redisConnection.js";

export const signUp = async ({
  name,
  email,
  password,
  gender,
  phone,
  DOB,
} = {}) => {
  const errorsSignUp = validateSignUp({
    name,
    email,
    password,
    gender,
    phone,
    DOB,
  });
  const missingFields = validateRequiredFields(name, email, password, gender);
  if (errorsSignUp.length > 0) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: errorsSignUp,
      },
    });
  }
  if (missingFields) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }
  const normalizedEmail = email.trim().toLowerCase();
  const existUser = await userModel.findOne({ email: normalizedEmail });

  if (existUser) {
    throw new Error("conflict", {
      cause: {
        status: 409,
        details: "user is already existed ",
      },
    });
  }

  const hashedPass = await generateHash(password);
  const user = await userModel.create({
    name,
    email: normalizedEmail,
    password: hashedPass,
    gender,
    phone,
    DOB,
  });

  const otp = generateOtp();

  eventEmitter.emit(AUTH_EVENTS.SEND_VERIFICATION_EMAIL, {
    email: user.email,
    otp,
  });

  return user;
};

export const logIn = async ({ email, password }) => {
  const errorsLogin = validateLogin(email);
  const missingFields = validateRequiredFields(email, password);
  if (errorsLogin.length > 0) {
    throw new Error("Bad request", {
      cause: {
        status: 400,
        details: errorsLogin,
      },
    });
  }
  if (missingFields) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }
  const normalizedEmai = email.trim().toLowerCase();
  const existUser = await userModel.findOne({
    email: normalizedEmai,
    confirm: { $exists: true },
  });

  if (!existUser) {
    throw new Error("unuthorized", {
      cause: {
        status: 401,
        details: "invalid email or password",
      },
    });
  }
  const comparePass = await compareHash(password, existUser.password);
  if (!comparePass) {
    throw new Error("unuthorized", {
      cause: {
        status: 401,
        details: "invalid email or password",
      },
    });
  }

  const accessToken = generateToken(existUser._id, existUser.role);

  return accessToken;
};

export const resendVerificationEmail = async ({ email }) => {
  if (validateRequiredFields(email)) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existUser = await userModel.findOne({ email: normalizedEmail });

  if (!existUser) {
    throw new Error("not found", {
      cause: {
        status: 404,
        details: "user doesnt exist",
      },
    });
  }
  if (existUser.confirm) {
    throw new Error("Bad Request", {
      cause: {
        satus: 400,
        details: "email is already verified",
      },
    });
  }
  const otp = generateOtp();

  eventEmitter.emit(AUTH_EVENTS.SEND_VERIFICATION_EMAIL, {
    email: user.email,
    otp,
  });

  return { message: "verification email is send successfully" };
};

export const confirmEmail = async ({ email, OTP } = {}) => {
  if (validateRequiredFields(email, OTP)) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }
  const normalizedEmail = email.trim().toLowerCase();
  const hashedOtp = await client.get(`confirm${normalizedEmail}`);
  if (!hashedOtp) {
    throw new Error("Bad Requets", {
      cause: {
        status: 400,
        details: "OTP is expired or invalid",
      },
    });
  }

  const existUser = await userModel.findOne({
    email: normalizedEmail,
    confirm: { $exists: true },
  });

  if (!existUser) {
    throw new Error("Not Found", {
      cause: {
        status: 404,
        details: "user doesnt exist  ",
      },
    });
  }
  if (existUser.confirm) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "email is already confirmed",
      },
    });
  }
  const compareOtp = await compareHash(OTP, hashedOtp);

  if (!compareOtp) {
    throw new Error("Invalid OTP", {
      cause: {
        status: 400,
        details: "OTP is incorrect",
      },
    });
  }

  await userModel.updateOne(
    {
      emai: normalizedEmail,
    },
    {
      confirm: new Date(),
    },
    {
      runValidators: true,
    },
  );

  await client.delete(`confirm${user.email}`);
};
