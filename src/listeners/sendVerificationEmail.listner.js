import { eventEmitter } from "../events/eventEmitter.js";
import { AUTH_EVENTS } from "../events/auth.events.js";
import { HTMLFormat, sendMail } from "../utils/mail/sendMail.js";
import generateHash from "../utils/hash/generateHash.js";
import { client } from "../DB/redisConnection.js";
eventEmitter.on(AUTH_EVENTS.SEND_VERIFICATION_EMAIL, async ({ email, otp }) => {
  const html = HTMLFormat({
    header: "confirm your email",
    description: "this opt will expire in 2 minutes",
    button: otp,
  });

  await sendMail({
    toEmail: email,
    subject: "verify your email",
    html,
  });

  const otpHashed =await  generateHash(otp);
  await client.set(`confirm${email}`, otpHashed, { EX: 60 });
});
