import { authentication } from "../../middlewares/authentication.js";
import {
  getProfile,
  updateProfile,
  updatePassword,
} from "./profileservice/profile.service.js";
import { Router } from "express";
const router = Router();
router.get("/get-profile", authentication, async (req, res) => {
  const user = await getProfile(req.user._id);
  res.status(200).json({
    message: "profile is returned",
    user,
  });
});

router.patch("/update-password", authentication, async (req, res) => {
  await updatePassword(req.user._id, req.body);

  res.status(200).json({
    message:"password updated successfully"
  });
});

router.patch(
  "/update-profile/:updateField",
  authentication,
  async (req, res) => {
    const updateField = req.params.updateField;
    const updatedProfile = await updateProfile(
      req.user._id,
      updateField,
      req.body,
    );
    res.status(200).json({
      message: "updated succefully",
      updatedProfile,
    });
  },
);

export default router;
