const { DataTypes } = require("sequelize");
const { postgres } = require("../config/database");

const orderModel = postgres.define("orders", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  productId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "products",
      key: "id",
    },
  },
  quantity: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 1,
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

module.exports = orderModel;
