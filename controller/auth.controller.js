const { hashPassword, compare } = require("../lib/bcrypt");
const authmodel = require("../model/auth.model");
const sendEmail = require("../lib/nodemailer");
const jwt = require("jsonwebtoken");
const { signInToken, verifyToken } = require("../lib/jwt.function");
const { hash, compareSync } = require("bcrypt");
const { postgres } = require("../config/database");

const registerUser = async (req, res) => {
  const t = await postgres.transaction();
  try {
    let data = req.body;
    console.log(data.password);
    const hashedPassword = await hashPassword(data.password);
    data = {
      ...data,
      password: hashedPassword,
    };

    console.log(data);

    const emailExists = await authmodel.findOne({
      where: {
        email: data.email,
      },
    });
    if (emailExists) {
      throw new Error("The user already exisits with this email.💘");
    }

    const accessPayload = {
      email: data.email,
      age: data.age,
      id: data.id,
      name: data.name,
      type: "access",
    };
    const Token = signInToken(accessPayload, "10m");

    const result = await authmodel.create(data, {
      transaction: t,
    });

    await sendEmail({
      to: data.email,
      subject: "Account created",
      html: `<h1>Hello From backend</h1><br/><p>ghar ja </p><br/><a href=http://localhost:9000/auth/verify?token=${Token}>Click</a>`,
    });
    await t.commit();
    res.status(201).json({
      message: "Account created baby. 💘",
      data: result,
      token: Token,
    });
  } catch (error) {
    await t.rollback();
    res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

const verify = async (req, res) => {
  try {
    const token = req.query.token;
    const verifyedToken = verifyToken(token);
    console.log(verifyedToken);

    const result = await authmodel.update(
      { isVerified: true },
      {
        where: {
          id: verifyedToken.id,
        },
      },
    );

    res.status(200).json({
      message: "User verifyed",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Verifing the token",
      error: error.message,
    });
  }
};

const login = async (req, res, next) => {
  try {
    const data = req.body;
    const emailExists = await authmodel.findOne({
      where: {
        email: data.email,
      },
    });
    if (!emailExists) {
      const error = new Error("email does not exists");
      error.statusCode = 404;

      next(error);
    }
    if (emailExists.isVerified == false) {
      throw new Error("please verify your email first");
    }

    const isValidPassword = await compare(data.password, emailExists.password);
    if (!isValidPassword) {
      throw new Error("Invalid Crediantials password");
    }

    const accessPayload = {
      email: emailExists.email,
      age: emailExists.age,
      id: emailExists.id,
      name: emailExists.name,
      type: "access",
    };

    const refreshPayload = {
      email: emailExists.email,
      age: emailExists.age,
      id: emailExists.id,
      name: emailExists.name,
      type: "refresh",
    };
    const accessToken = signInToken(accessPayload, "10m");
    const refreshToken = signInToken(refreshPayload, "30d");

    res.status(200).json({
      message: "login Successfull baby 💘",
      token: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

const resendEmail = async (req, res) => {
  try {
    const email = req.body.email;
    const id = await authmodel.findOne({ email });
    const payload = {
      email: id.email,
      age: id.age,
      id: id.id,
      name: id.name,
      type: "access",
    };

    const Token = await signInToken(payload);

    console.log(Token);

    await sendEmail({
      to: email,
      subject: "ReSend the mail for new token",
      html: `<h1>Hello From backend</h1><br/><p>feri ghar ja </p><br/><a href=http://localhost:9000/auth/verify?token=${Token}>Resend</a>`,
    });

    res.status(200).json({
      message: "resend mail sussessful",
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server error,Cannnt resend the mail",
      error: error.message,
    });
  }
};

const forgetPassword = async (req, res) => {
  try {
    const email = req.body.email;
    const result = await authmodel.findOne({ where: { email: email } });
    if (!result) {
      throw new Error("Account with this email doesnt exist. register First");
    }
    const payload = {
      id: result.id,
      email: result.email,
      name: result.name,
    };
    const token = await signInToken(payload);
    console.log(token);
    await sendEmail({
      to: result.email,
      subject: "Froget Password",
      html: `<h1>You Reset Password URL: </h1> <br/> <a href=http://localhost:9000/auth/resetPassword?token=${token}>Reset Password</a>`,
    });
    res.status(200).json({
      message: "Reset password link send",
    });
  } catch (error) {
    res.status(500).json({
      messsage: "internal server error",
      error: error.message,
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const newPassword = req.body.password;
    const token = req.query.token;

    const isValidToken = await verifyToken(token);
    if (!isValidToken) {
      throw new Error("Invalid Token");
    }
    const hashedPassword = await hashPassword(newPassword);

    const result = await authmodel.update(
      { password: hashedPassword },
      { where: { id: isValidToken.id } },
    );
    res.status(200).json({
      message: "reset Successful",
    });
  } catch (error) {
    res.status(500).json({
      messsage: "internal server error",
      error: error.message,
    });
  }
};

const updatePassword = async (req, res) => {
  try {
    const data = req.body;
    const id = req.id;

    console.log(data.email);
    const isValidEmail = await authmodel.findOne({
      where: { id: id },
    });

    if (!isValidEmail) {
      throw new Error("not valid email");
    }

    const isValidPassword = await compare(
      data.oldPassword,
      isValidEmail.password,
    );

    if (!isValidPassword) {
      throw new Error("Your password doesnt match");
    }
    const hashedPassword = await hashPassword(data.newPassword);
    console.log(hashedPassword);

    const result = await authmodel.update(
      { password: hashedPassword },
      { where: { email: isValidEmail.email } },
    );

    res.status(200).json({
      message: "password Updated",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server Error",
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.id;

    const result = await authmodel.destroy({ where: { id: id } });

    res.status(200).json({
      message: "User deleted successful ",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server Error",
      error: error.message,
    });
  }
};

const refreshTokenController = async (req, res) => {
  try {
    const reToken = req.body.refreshToken;
    const isValidToken = verifyToken(reToken);
    if (!isValidToken) {
      throw new Error("INVALID REFRESH TOKEN");
    }

    if (isValidToken.type !== "refresh") {
      throw new Error("NOt refresh type");
    }

    const accessPayload = {
      email: isValidToken.email,
      age: isValidToken.age,
      id: isValidToken.id,
      name: isValidToken.name,
      type: "access",
    };

    const refreshPayload = {
      email: isValidToken.email,
      age: isValidToken.age,
      id: isValidToken.id,
      name: isValidToken.name,
      type: "refresh",
    };

    const accessToken = signInToken(accessPayload, "10m");
    const refreshToken = signInToken(refreshPayload, "30d");

    res.status(200).json({
      message: "Token Refreshed",
      AccessToken: accessToken,
      RefreshToken: refreshToken,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server Error",
      error: error.message,
    });
  }
};

const userImageUploadController = async (req, res) => {
  try {
    const file = req.file;
    const id = req.id;

    const result = await authmodel.update(
      {
        userImageURL: `http://localhost:9000/${file.path}`,
      },
      { where: { id: id } },
    );
  } catch (error) {
    res.status(500).json({
      message:"Internal Server Error",
      error:error.message
    })
  }
};

module.exports = {
  registerUser,
  login,
  verify,
  resendEmail,
  forgetPassword,
  resetPassword,
  updatePassword,
  deleteUser,
  refreshTokenController,
  userImageUploadController
};
