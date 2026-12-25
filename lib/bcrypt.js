const bcrypt = require("bcrypt");

const hashPassword = async (password) => {
  const result = await bcrypt.hash(password, 10);
  return result;
};

const compare = async (plainPassword, hashedPassword) => {
  const com = await bcrypt.compare(plainPassword, hashedPassword);
  return com;
};

module.exports = { hashPassword, compare };
