const authmodel = require("../model/auth.schema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const productModel = require("../model/productPostgress");

const registerUserControllor = async (req, res) => {
  try {
    let data = req.body;

    const exitingEmail = await authmodel.findOne({
      where: { email: data.email },
    });
    if (exitingEmail) {
      throw new Error("email already exsits");
    }
    const hashpassword = await bcrypt.hash(data.password, 10);

    data = {
      ...data,
      password: hashpassword,
    };

    const result = await authmodel.create(data);
    res.status(201).json({
      message: "user registered successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: " Internal Server Error occured",
      error: error.message,
    });
  }
};

// const loginController = async (req, res)=>{
//   try {
//     const data = req.body;

//    const isValidEmail = await authmodel.findOne({
//     where:{email:data.email}
//    })

//    if(!isValidEmail){
//     throw new ERROR("No User registered from this Email")
//    }

//    const isValidPassword = await bcrypt.compare(data.password,isValidEmail.password);

//    if(!isValidPassword){
//     throw new ERROR ("Invalid Password");
//    }

//    const payload = {
//     id:  isValidEmail.id,
//     email : isValidEmail.email,
//     name : isValidEmail.name,

//    }
//    const accessToken = jwt.sign(payload,"sushant",{expiresIn:"1h"})
//   //  const refreshToken = jwt.refreshToken(accessToken)
//       res.status(200).json({
//         message:`Logged in Successfully Welcome ${isValidEmail.name}`,
//         accessToken: accessToken
//       })

//   } catch (error) {
//     res.status(500).json({
//       error: error.message,
//       message: "Internal Server Error"
//     })
//   }
// }

const loginController = async (req, res) => {
  try {
    const data = req.body;
    const isValidEmail = await authmodel.findOne({
      where: { email: data.email },
    });

    if (!isValidEmail) {
      throw new Error("Invalid Email");
    }
    const isValidPassword = await bcrypt.compare(
      data.password,
      isValidEmail.password,
    );

    if (!isValidPassword) {
      throw new Error("Invalid password");
    }

    const accessPayload = {
      email: isValidEmail.email,
      age: isValidEmail.age,
      id: isValidEmail.id,
      name: isValidEmail.name,
      type: "access",
    };

    const refreshPayload = {
      email: isValidEmail.email,
      age: isValidEmail.age,
      id: isValidEmail.id,
      name: isValidEmail.name,
      type: "refresh",
    };

    const accessToken = jwt.sign(accessPayload, "sushant", { expiresIn: "1min" });
    const refreshToken = jwt.sign(refreshPayload, "sushant", {
      expiresIn: "30d",
    });

    res.status(200).json({
      message: `Logged In Successfully Welcome ${isValidEmail.name} `,
      accessToken: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    res.status(500).json({
      message: `Logged In failed `,
      error: error.message,
    });
  }
};

const listAllfromPost = async (req, res) => {
  try {
    const result = await authmodel.findAll({
      // where: {
      //   name: authmodel.name,
      // },
    });

    res.status(200).json({
      message: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server errorr",
      error: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.id;
    let data = req.body;

    if (data.password || data.email) {
      throw new Error("You cannt update email and password");
    }
    // delete data.password;
    // delete data.email;

    const result = await authmodel.update(data, {
      where: { id: id },
    });

    res.status(200).json({
      message: "user update scuessfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "user update failed",
      error: error.message,
    });
  }
};

const deleteUSer = async (req, res) => {
  try {
    const id = req.params.id;
    const rawToken = req.headers.authorization;

    if (!rawToken) {
      throw new Error("no token found");
    }

    const tokenArray = rawToken.split(" ");
    const token = tokenArray[1];

    const verifyToken = jwt.verify(token, "sushant");

    if (!verifyToken) {
      throw new Error("bad boy");
    }
    console.log(token);

    const result = await authmodel.destroy({ where: { id: id } });

    res.status(200).json({
      message: "user deleted",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const id = req.id;
    const newPass = req.body.password;

    const hashNewPassword = await bcrypt.hash(newPass, 10);
    const result = await authmodel.update(
      { password: hashNewPassword },
      {
        where: { id: id },
      },
    );
    console.log(result);

    res.status(200).json({
      message: `your password is reset. Your new password is: ${result}`,
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server Error",
      error: error.message,
    });
  }
};

const getme = async (req, res) => {
  try {
    const id = req.id;

    const user = await authmodel.findByPk(id, {
      attributes: {
        exclude: ["password", "isVerified"],
      },
    });

    res.status(200).json({
      message: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      Error: error.message,
    });
  }
};


const refreshToken =async (req,res)=>{
  try {
    const Token  = req.body.refreshToken;
    const verifytoken = jwt.verify(Token,process.env.SECRET_KEY);

    if(!verifytoken){
      throw new Error("invalid token")
    }

    const isValidEmail= await authmodel.findByPk(verifytoken.id)

    
    const accessPayload = {
      email: isValidEmail.email,
      age: isValidEmail.age,
      id: isValidEmail.id,
      name: isValidEmail.name,
      type: "access",
    };

    const refreshPayload = {
      email: isValidEmail.email,
      age: isValidEmail.age,
      id: isValidEmail.id,
      name: isValidEmail.name,
      type: "refresh",
    };

    const accessToken = jwt.sign(accessPayload,process.env.SECRET_KEY,{expiresIn:"1min"});
    const refreshToken = jwt.sign(refreshPayload,process.env.SECRET_KEY,{expiresIn:"2min"});

    res.status(200).json({
      access:accessToken,
      refresh: refreshToken
    }) ;
  
  
  } catch (error) {
    res.status(500).json({
      message:"Internal server errror",
      error:error.message
    })
  }
}

module.exports = {
  registerUserControllor,
  loginController,
  listAllfromPost,
  updateUser,
  deleteUSer,
  resetPassword,
  getme,
  refreshToken
};
