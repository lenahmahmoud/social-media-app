import {
  signUp,
  logIn,
  resendVerificationEmail,
  confirmEmail,
} from "./authservice/auth.service.js";
import { Router } from "express";
const router = Router();

router.post("/signup", async (req, res) => {
  const user = await signUp(req.body);
  res.status(201).json({
    message: "user is created successfully",
    user,
  });
});

router.post("/login", async (req, res) => {
  const token = await logIn(req.body);
  res.status(200).json({
    message: "logged in successfully",
    token,
  });
});
router.post("/resend-email", async (req, res) => {
  const msg = await resendVerificationEmail(req.body);

  return res.status(200).json({
    message: msg,
  });
});

router.patch('/confirm-email',async (req,res)=>{

  await confirmEmail ();

  return res.status(200).json({
    message:"updated successfulyl "
  })

})

export default router;
