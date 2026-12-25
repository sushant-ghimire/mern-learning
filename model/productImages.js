const { DataTypes } = require("sequelize");
const { postgres } = require("../config/database");
const productmodel = require("./product.model");

const productImagesModel = postgres.define("product_images", {
  id: {
    type: DataTypes.UUID,
    allowNull:false,
    primaryKey:true,
    defaultValue:DataTypes.UUIDV4
  },
  productId:{
    type:DataTypes.UUID,
    allowNull:false,
    references:{
        model:productmodel,
        key:"id"
    },
    onDelete:"CASCADE",
    onUpdate:"CASCADE"
  },
  imageURL:{
    type:DataTypes.STRING,
    allowNull:false
  }
});


module.exports = productImagesModel;