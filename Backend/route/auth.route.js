const { Router } = require("express");
const {
  registerUserControllor,
  loginController,
  listAllfromPost,
  updateUser,
  deleteUSer,
  resetPassword,
  getme,
  refreshToken,
} = require("../controller/auth.controllor");
const isAuthenticated = require("../middleware/isAuthenticated");
const authRouterPost = Router();

authRouterPost.post("/register", registerUserControllor);
authRouterPost.post("/login", loginController);
authRouterPost.get("/listAll", listAllfromPost);
authRouterPost.get("/me", isAuthenticated, getme);
authRouterPost.patch("/update", isAuthenticated, updateUser);
authRouterPost.delete("/delete/:id", isAuthenticated, deleteUSer);
authRouterPost.patch("/reset/", isAuthenticated, resetPassword);

authRouterPost.post("/refresh", refreshToken);

module.exports = authRouterPost;
