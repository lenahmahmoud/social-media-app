import { gender_enum } from "../utils/enums/user.enum.js";

const phoneRegex = /^01[0125][0-9]{8}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.(com|org)$/i;

export const validateSignUp = ({
  name,
  email,
  password,
  gender,
  phone,
  DOB,
} = {}) => {
  const errors = [];

  if (name.length < 8) {
    errors.push({
      message: "name must be 8 char long",
    });
  }
  if (!Object.values(gender_enum).includes(gender)) {
    errors.push({
      message: "gender is invalid",
    });
  }
  if (password.length < 8) {
    errors.push({
      message: "password  must be 8 char long",
    });
  }
  if (new Date(DOB) > new Date()) {
    errors.push({
      message: "DOB can't be in the future",
    });
  }
  if (!emailRegex.test(email)) {
    errors.push({
      message: "invalid email format",
    });
  }

  if (!phoneRegex.test(phone)) {
    errors.push({
      message: "invalid phone format",
    });
  }

  return errors;
};

export const validateLogin = (email) => {
  const errors = [];

  if (!emailRegex.test(email)) {
    errors.push({
      message: "invalid email format",
    });
  }
  return errors;
};
