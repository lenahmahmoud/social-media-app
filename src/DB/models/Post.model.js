import mongoose, {  Schema } from "mongoose";

const postSchema = new Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "gdg-users",
      required: true,
    },
    caption: {
      type: String,
      trim: true,
      maxLength: [2000, "max chars is 2000 "],
      default: "",
    },
    images: {
      type: [String],
      default: [],
    },
    likesCount: {
      type: Number,
      default: 0,
      min: [0, "min length is 0"],
      validate: {
        validator: Number.isInteger,
        message: "likes count must be int ",
      },
    },
    comments: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: "gdg-posts",
  },
);

export const postModel = mongoose.models.Post || mongoose.model("Post", postSchema);
