import mongoose, { Schema } from "mongoose";
import { gender_enum, role_enum } from "../../utils/enums/user.enum.js";
const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      enum: Object.values(gender_enum),
    },
    role: {
      type: String,
      required: true,
      enum: Object.values(role_enum),
      default:"user"
    },
    DOB: Date,
    confirm: {
      type: Boolean,
      default: true,
    },
    profileImg: {
      type: String,
    },
  },
  {
    timestamps :true,
    collection: "gdg-users",
  },
);

export const userModel =
  mongoose.models.User || mongoose.model("User", UserSchema);
