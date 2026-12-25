const jwt = require("jsonwebtoken");

const secrete = "sushant";

const signInToken = (accessPayload, Time) => {
  try {
    const accessToken = jwt.sign(accessPayload, secrete, { expiresIn: Time });
    console.log(accessToken);
    return accessToken;
  } catch (error) {
    throw new Error(error.message);
  }
};

const refreshToken = (accessPayload, Time) => {
  try {
    const refreshToken = jwt.sign(accessPayload, secrete, { expiresIn: Time });
    console.log(refreshToken);
    return refreshToken;
  } catch (error) {
    throw new Error("Errror from refresh in  Token function");
  }
};

const verifyToken =async (token) => {
  try {
    const result =await jwt.verify(token, secrete);

    return result;
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = { signInToken, verifyToken };
