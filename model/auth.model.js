const { DataTypes } = require("sequelize");
const { postgres } = require("../config/database");

const authmodel = postgres.define(
  "auths",
  {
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
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    // oldPassword: {
    //   type: DataTypes.STRING,
    //   allowNull: true,
    // },
    // newPassword: {
    //   type: DataTypes.STRING,
    //   allowNull: false,
    // },
    isVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    gender: {
      type: DataTypes.ENUM("male", "female", "other"),
      allowNull: true,
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    roll: {
      type: DataTypes.ENUM("admin", "user", "superadmin"),
      allowNull: false,
      defaultValue: "user",
    },
    userImageURL: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  { paranoid: true },
);

module.exports = authmodel;
