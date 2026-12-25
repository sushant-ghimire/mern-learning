const { verifyToken } = require("../lib/jwt.function");

const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      const error = new Error("token is missing");
      error.statusCode = 401;

      next(error);
    }

    const splitToken = token.split(" ")[1];
    console.log(splitToken);

    if (!splitToken) {
      res.status(401).json({
        message: "No token found",
      });
    }

    const isValidToken = verifyToken(splitToken);

    if (!isValidToken) {
      res.status(401).json({
        message: "Invalid token",
      });
    }

    if (!isValidToken) {
      const error = new Error("token is invalid");
      error.statusCode = 401;

      next(error);
    }

    if (isValidToken.type !== "access" && !isValidToken) {
      res.status(401).json({
        message: "Invalid Token",
      });
    }

    req.id = isValidToken.id;
    next();
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Errror",
      error: error.message,
    });
  }
};

module.exports = isAuthenticated;
