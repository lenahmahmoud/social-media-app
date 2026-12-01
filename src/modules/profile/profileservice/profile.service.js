import { userModel } from "../../../DB/models/User.model.js";
import compareHash from "../../../utils/hash/compareHash.js";
import generateHash from "../../../utils/hash/generateHash.js";
import {validateRequiredFields} from "../../../validation/common.validation.js";
import validateProfileUpdate from "../../../validation/profile.validation.js";
export const getProfile = async (_id) => {
  if (validateRequiredFields(_id)) {
    throw new Error("Bad request", {
      cause: {
        status: 400,
        details: "missing fields ",
      },
    });
  }
  const existUser = await userModel.findById(_id, {
    password: 0,
    role: 0,
    confirm: 0,
  });

  if (!existUser) {
    throw new Error("Not Found", {
      cause: {
        status: 404,
        details: "user doesn't exist ",
      },
    });
  }

  return existUser;
};

export const updateProfile = async (_id, updateField, data) => {
  if (validateRequiredFields(_id, updateField, data)) {
    throw new Error("Bad request", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }

  const errosUpdateProfile = validateProfileUpdate(updateField, data);

  if (errosUpdateProfile.length > 0) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: errosUpdateProfile,
      },
    });
  }

  const existUser = await userModel.findByIdAndUpdate({ _id }, data, {
    [updateField]: 1,
    returnDocument: "after",
  });

  return existUser;
};

export const updatePassword = async (_id, { oldPass, newPass }) => {
  if (validateRequiredFields(_id, oldPass, newPass)) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "misssing fields ",
      },
    });
  }
  const existUser = await userModel.findById(_id, {
    name: 1,
    password: 1,
  });
  if (!existUser) {
    throw new Error("not found", {
      cause: {
        status: 404,
        details: "user doesn't exist",
      },
    });
  }
  const comparePasswords = await compareHash(oldPass, existUser.password);
  if (!comparePasswords) {
    throw new Error("Bad Request", {
      cause: {
        message: "invalid password",
      },
    });
  }

  const hashedPassword = await generateHash(newPass);

  await userModel.findOneAndUpdate(
    { _id },
    {
      password: hashedPassword,
    },
    {
      runValidators: true,
    },
  );
  return 
};
