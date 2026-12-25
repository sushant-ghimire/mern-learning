const authmodel = require("./auth.model");
const productmodel = require("./product.model");
const productImagesModel = require("./productImages");

authmodel.hasMany(productmodel, {
  foreignKey: "createdBy",
  as:"products"
});

productmodel.belongsTo(authmodel, {
  foreignKey: "createdBy",
  as:"creator"
});


productmodel.hasMany(productImagesModel,{
  foreignKey:"productId",
  as:"productImages"
})

productImagesModel.belongsTo(productmodel,{
  foreignKey:"productId",
  as:"productImages"
})
