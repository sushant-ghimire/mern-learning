const authmodel = require("../model/auth.model");

const isAuthorized = (roles) => {
  return async (req, res, next) => {
    try {
      const id = req.id;
      const user = await authmodel.findByPk(id);

      if (!roles.includes(user.roll)) {
        res.status(403).json({ message: "You are not authorized" });
      }
      next();
    } catch (error) {
      console.log(error);
      throw new Error("User unauthorized");
    }
  };
};

module.exports = isAuthorized;
