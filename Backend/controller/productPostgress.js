const productPostgress = require("../model/productPostgress");
const productPost = require("../route/productPost.route");

const createproductPost = async (req, res) => {
  try {
    const { PName, pQty, pPrice, pDescreption, pBrand } = req.body;
    // console.log(req.id)
    console.log(PName);

    const product = await productPostgress.create({
      PName,
      pQty,
      pPrice,
      pDescreption,
      pBrand,
      createdBy: req.id,
    });

    res.status(201).json({
      message: `data created successfully`,
      product: product,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      message: "Internal server error",
    });
  }
};

const listProduct = async (req, res) => {
  try {
    const result = await productPostgress.findAll({
      // where: {
      //   createdBy: req.id,
      // },

      include: [
        {
          association: "creator",
          attributes: ["id", "name"],
        },
      ],
    });

    res.status(200).json({
      message: result,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      message: "internal server error",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const deleteproductId = req.params.id;
    const result = await productPostgress.destroy({
      where: {
        pId: deleteproductId,
      },
      force: true,
    });

    res.status(200).json({
      message: "Product Delete Successfully" + result,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      message: "Internal server error",
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const data = req.body;

    const result = await productPostgress.update(data, {
      where: {
        pId: productId,
      },
    });
    res.status(200).json({
      message: "update successfull",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      message: "Internal server error",
    });
  }
};

module.exports = {
  createproductPost,
  listProduct,
  deleteProduct,
  updateProduct,
};
