import { signUp, logIn } from "./authservice/auth.service.js";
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

export default router;
