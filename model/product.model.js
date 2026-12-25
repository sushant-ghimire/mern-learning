const { DataTypes } = require("sequelize");
const { postgres } = require("../config/database");

const productmodel = postgres.define("products", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  quantity: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  brand: {
    type: DataTypes.ENUM("nike", "puma", "ordan"),
    allowNull: true,
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      key: "id",
      model: "auths",
    },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
});

module.exports = productmodel;
