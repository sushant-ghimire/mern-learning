const { Router } = require("express");
const {
  registerUser,
  login,
  verify,
  resendEmail,
  forgetPassword,
  resetPassword,
  updatePassword,
  deleteUser,
  refreshTokenController,
  userImageUploadController,
} = require("../controller/auth.controller");
const isAuthenticated = require("../middleware/isAuthenticated");
const { userupload } = require("../lib/multer");

const authRouter = Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", login);
authRouter.get("/verify", verify);
authRouter.get("/resend", resendEmail);
authRouter.post("/forgetPassword", forgetPassword);
authRouter.post("/resetPassword", resetPassword);
authRouter.patch("/updatePassword", isAuthenticated, updatePassword);
authRouter.delete("/delete", isAuthenticated, deleteUser);
authRouter.post("/refreshToken", refreshTokenController);
authRouter.post("/image",userupload.single("file"),userImageUploadController);

module.exports = authRouter;
