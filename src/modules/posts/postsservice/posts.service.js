import { postModel } from "../../../DB/models/Post.model.js";
import { validateRequiredFields } from "../../../validation/common.validation.js";
import validatePost from "../../../validation/posts.validation.js";
import { validateObjectId } from "../../../validation/common.validation.js";
export const createPost = async (
  _id,
  { caption = "", images = [], comments = [] },
) => {
  if (validateRequiredFields(_id, caption)) {
    throw new Error("Bad Requet ", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }
  const postsErrors = validatePost(caption, images, comments);
  if (postsErrors.length > 0) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: postsErrors,
      },
    });
  }

  return await postModel.create({
    createdBy: _id,
    images: images,
    comments: comments,
    caption,
  });
};

export const updatePost = async (_id, postId, data) => {
  const { caption, images } = data;
  if (validateRequiredFields(_id, postId)) {
    throw new Error("Bad Requet ", {
      cause: {
        status: 400,
        details: "missing fields",
      },
    });
  }
  if (!validateObjectId(postId)) {
    throw new Error("Bad Requet ", {
      cause: {
        status: 400,
        details: "invalid post ID",
      },
    });
  }
  const postsErrors = validatePost(caption, images);
  if (postsErrors.length > 0) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: postsErrors,
      },
    });
  }

  const isExistPost = await postModel.findOne({ _id: postId, createdBy: _id });
  if (!isExistPost) {
    throw new Error("Not found", {
      cause: {
        status: 404,
        details: "post is not found ",
      },
    });
  }

  return await postModel.findByIdAndUpdate(postId, data, {
    returnDocument: "after",
    runValidators: true,
  });
};

export const deletePost = async (_id, postId) => {
  if (validateRequiredFields(_id, postId)) {
    throw new Error("Bad Request", {
      cause: {
        status: 400,
        details: "missign fields ",
      },
    });
  }
  if (!validateObjectId(postId)) {
    throw new Error("Bad Requet ", {
      cause: {
        status: 400,
        details: "invalid post ID",
      },
    });
  }
  const isExistPost = await postModel.findOne({ _id: postId, createdBy: _id });
  if (!isExistPost) {
    throw new Error("Not found", {
      cause: {
        status: 404,
        details: "post is not found ",
      },
    });
  }
  await postModel.deleteOne({ _id: postId });
  return;
};
