const { Router } = require("express");
const {
  createProductController,
  listproduct,
  listproductById,
  updateProductController,
  deleteProductController,
  uploadProductImageController,
} = require("../controller/product.controller");
const isAuthenticated = require("../middleware/isAuthenticated");
const isAuthorized = require("../middleware/isAuthorized");
const upload = require("../lib/multer");
const productRouter = Router();

productRouter.post(
  "/create",
  isAuthenticated,
  isAuthorized(["admin", "superadmin"]),
  createProductController,
);
productRouter.get("/listAll", listproduct);
productRouter.get("/listAllById/:id", listproductById);
productRouter.patch("/update/:id", isAuthenticated, updateProductController);
productRouter.delete(
  "/delete/:id",
  isAuthenticated,
  isAuthorized(["admin", "user"]),
  deleteProductController,
);

productRouter.post(
  "/image/:productId",
  upload.productupload.single("file"),
  uploadProductImageController,
);

module.exports = productRouter;
