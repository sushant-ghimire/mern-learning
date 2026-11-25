const { DataTypes, UUIDV4 } = require("sequelize");
const { postgres } = require("../config/connectPostgres");
const { applyTimestamps } = require("./user.model");

const productModel = postgres.define(
  "product",
  {
    pId: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: UUIDV4,
      allowNull: false,
    },

    PName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    pQty: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    pPrice: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    pDescreption: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    pBrand: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "auths",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },

    updatedBy:{
      type :DataTypes.UUID,
      allowNull:false,
      defaultValue:null
    }
  },
  { Timestamps: true, paranoid: true },
);

module.exports = productModel;
