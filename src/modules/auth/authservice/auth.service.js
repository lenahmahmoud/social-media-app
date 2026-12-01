import { userModel } from "../../../DB/models/User.model.js";
import {
  validateSignUp,
  validateLogin,
} from "../../../validation/auth.validation.js";
import {validateRequiredFields}  from "../../../validation/common.validation.js";
import generateHash from "../../../utils/hash/generateHash.js";
import compareHash from "../../../utils/hash/compareHash.js";
import generateToken from "../../../utils/security/generateToken.js";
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
  const existUser = await userModel.findOne( {email} );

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
    email,
    password: hashedPass,
    gender,
    phone,
    DOB,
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
  const existUser = await userModel.findOne({ email });

  if (!existUser) {
    throw new Error("unuthorized", {
      cause: {
        status: 401,
        details: "invalid email or password",
      },
    });
  }
  const comparePass =await compareHash(password, existUser.password);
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
