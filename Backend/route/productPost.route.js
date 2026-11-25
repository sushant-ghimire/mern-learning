const { Router } = require("express");
const {createproductPost, listProduct, deleteProduct, updateProduct} = require("../controller/productPostgress");
const isAuthenticated = require("../middleware/isAuthenticated");

const productPost = Router();

productPost.post("/createPost",isAuthenticated,createproductPost);
productPost.post("/listProduct",isAuthenticated,listProduct);
productPost.delete("/deleteProduct/:id",isAuthenticated,deleteProduct);
productPost.patch("/updateProduct/:id",isAuthenticated,updateProduct);

module.exports = productPost