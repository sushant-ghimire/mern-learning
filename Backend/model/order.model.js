const { DataTypes } = require("sequelize");
const { postgres } = require("../config/connectPostgres");
const productModel = require("./product.model");

const orderModel = postgres.define("order", {
  oId: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue:DataTypes.UUIDV4,
    allowNull: false,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  pId: {
    type: DataTypes.UUID,
    allowNull: false,
  },

  oQty: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = orderModel;
