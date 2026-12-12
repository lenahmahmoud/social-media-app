import { dbConnection } from "./DB/DBconnection.js";
import authRouter from "./modules/auth/auth.controller.js";
import profileRouter from "./modules/profile/profile.controller.js";
import postsRouter from './modules/posts/posts.controller.js'
import { redisConnection } from "./DB/redisConnection.js";
export const bootsrap = async (app, express) => {
  app.use(express.json());
  await dbConnection();
  await redisConnection()
 
  app.use("/auth", authRouter);
  app.use("/profile", profileRouter);
  app.use("/posts" ,postsRouter)

  app.use("/{*any}", (req, res) => {
    res.status(404).json({
      message: "route doesn't exist ",
    });
  });

  app.use((error, req, res, next) => {
    const msg = error.message || "server error ";
    const status = error.cause?.status || 500;
    const details = error.cause?.details || undefined;

    res.status(status).json({
      msg,
      details,
    });
  });
};
