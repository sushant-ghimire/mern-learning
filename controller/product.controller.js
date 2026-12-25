const authmodel = require("../model/auth.model");
const productmodel = require("../model/product.model");
const productImagesModel = require("../model/productImages");

const createProductController = async (req, res) => {
  try {
    let data = req.body;
    const createdBy = req.id;

    data = {
      createdBy: createdBy,
      ...data,
    };

    const result = await productmodel.create(data);

    res.status(201).json({
      message: "product created successfully.",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

const listproduct = async (req, res) => {
  try {
    const data = await productmodel.findAll({
      include: {
        model: authmodel,
        as: "creator",
        attributes: ["name", "email"],
      },
      include: {
        model: productImagesModel,
        as: "productImages",
        attributes: ["imageURL", "id"],
      },
    });

    res.status(200).json({
      message: "the data is featched as:",
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      Error: error.message,
    });
  }
};
const listproductById = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await productmodel.findByPk(id);

    res.status(200).json({
      message: "the data is featched as:",
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      Error: error.message,
    });
  }
};

const updateProductController = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const result = await productmodel.update(data, {
      where: { id: id },
    });

    res.status(200).json({
      message: "the data is updated as:",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      Error: error.message,
    });
  }
};

const deleteProductController = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await productmodel.destroy({
      where: {
        id: id,
      },
    });
    res.status(200).json({
      message: "the product is deleted.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server Error",
      Error: error.message,
    });
  }
};

const uploadProductImageController = async (req, res) => {
  try {
    const file = req.file;
    const productId = req.params.productId;

    const result = await productImagesModel.create({
      productId: productId,
      imageURL: `http://localhost:9000/${file.path}`,
    });

    res.status(200).json({
      message: "image upload done",
      data: file,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server Error",
      Error: error.message,
    });
  }
};

module.exports = {
  createProductController,
  listproduct,
  listproductById,
  updateProductController,
  deleteProductController,
  uploadProductImageController,
};
