const jwt = require("jsonwebtoken");

const isAuthenticated = async (req, res, next) => {
  try {
    const rawToken = req.headers.authorization;
    if (!rawToken) {
      throw new Error("not token found");
    }
    const tokenArray = rawToken.split(" ");
    const token = tokenArray[1];

    const isvarifyToken = jwt.verify(token, process.env.SECRET_KEY);

    if (!isvarifyToken) {
      throw new Error("not verifyed token");
    }
    if (isvarifyToken.type !== "access") {
      throw new Error("Token should be access token");
    }
    req.id = isvarifyToken.id;
    next();
  } catch (error) {
    res.status(401).json({
      error: error.message,
    });
  }
};

module.exports = isAuthenticated;
