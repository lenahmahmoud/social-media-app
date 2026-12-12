import express from "express";
import { PORT } from "./config/config.service.js";
import { bootsrap } from "./src/app.controller.js";
import { sendMail } from "./src/utils/mail/sendMail.js";
const app = express();
app.get("/", (req, res) => {
  return res.status(200).json({
    message: "welcome",
  });
});
bootsrap(app, express);

app.listen(PORT, () => {
  console.log(`server is running on  port ${PORT}`);
});
