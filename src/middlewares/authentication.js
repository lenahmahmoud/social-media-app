import { userModel } from "../DB/models/User.model.js";
import verifyToken from "../utils/security/verifyToken.js";
export const authentication = async (req, res, next) => {
  const token = req.headers?.authorization;
  const { _id } = verifyToken(token);
  const existUser = await userModel.findById(
     _id ,
    {
      name: 1,
    },
  );

  if (!existUser?.name) {
    throw new Error("not found", {
      cause: {
        status: 404,
        details: "user doesnt exist",
      },
    });
  }
  req.user= existUser;

  next();
};
