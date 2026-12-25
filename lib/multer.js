// multer ->  storage , limit ,fileFiletr(extention)
//null baneko error rakheko
const multer = require("multer");
const path = require("path");

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads");
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + file.originalname);
//   },
// });

// const limit = {
//   fileSize: 10 * 1024 * 1024, //10mb
// };

// const fileFilter = (req, file, cd) => {
//   const allowedExtention = [".png", ".jpg", ".webp", ".svg"];
//   const filename = file.originalname;
//   const extension = path.extname(filename);

//   if (allowedExtention.includes(extension)) {
//     cd(null, true);
//   } else {
//     cd(new Error("Invalid file TYpe", false));
//   }
// };

// const upload = multer({
//   storage: storage,
//   limits: limit,
//   fileFilter: fileFilter,
// });

// once more----->

const productStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/product");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const userStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/user");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const limit = {
  fileSize: 1 * 1024 * 1024,
};

const fileFilter = (req, file, cb) => {
  const allowedExtention = [".jpg", ".png", ".svg"];
  const filename = file.originalname;
  const realextension = path.extname(filename);

  if (allowedExtention.includes(realextension)) {
    cb(null, true);
  } else {
    cb(new Error("invalid extension"));
  }
};

const productupload = multer({
  storage: productStorage,
  limits: limit,
  fileFilter: fileFilter,
});

const userupload = multer({
  storage: userStorage,
  limits: limit,
  fileFilter: fileFilter,
});

module.exports = { productupload, userupload };
