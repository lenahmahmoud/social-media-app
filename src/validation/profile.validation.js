import { gender_enum } from "../utils/enums/user.enum.js";
import { updateFields_enum } from "../utils/enums/profile.enum.js";

export default function validateProfileUpdate(updateField, data) {
  const errors = [];

  if (!Object.values(updateFields_enum).includes(updateField)) {
    errors.push({ message: "invalid update field" });
    return errors;
  }

  const value = data?.[updateField];

  if (updateField === updateFields_enum.name) {
    if (typeof value !== "string" || value.trim().length < 8) {
      errors.push({ message: "name must be at least 8 characters" });
    }
  } else if (updateField === updateFields_enum.gender) {
    if (!Object.values(gender_enum).includes(value)) {
      errors.push({ message: "invalid gender type" });
    }
  } else if (updateField === updateFields_enum.DOB) {
    const date = new Date(value);
    if (value === undefined || isNaN(date)) {
      errors.push({ message: "DOB must be a valid date" });
    } else if (date > new Date()) {
      errors.push({ message: "DOB can't be in the future" });
    }
  }

  return errors;
}
