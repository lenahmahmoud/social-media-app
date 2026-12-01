import { Router } from "express";
import { authentication } from "../../middlewares/authentication.js";
import { updatePost } from "./postsservice/posts.service.js";
import { createPost } from "./postsservice/posts.service.js";
import { deletePost } from "./postsservice/posts.service.js";
const router = Router();

router.post("/add-post", authentication, async (req, res) => {
  const post = await createPost(req.user._id, req.body);
  res.status(201).json({
    message: "post is created successfully",
    post,
  });
});

router.patch("/update-post/:postId", authentication, async (req, res) => {
  const updatedPost = await updatePost(
    req.user._id,
    req.params.postId,
    req.body,
  );

  res.status(200).json({
    message: "updated sucessfully",
    updatedPost,
  });
});
router.delete("/delete-post/:postId", authentication, async (req, res) => {
  await deletePost(req.user._id ,req.params.postId)
  res.status(204).json({
    message:"deleted sucessfully"
  });
});

export default router;
