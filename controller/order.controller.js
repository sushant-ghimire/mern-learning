const orderModel = require("../model/order.model");
const productmodel = require("../model/product.model");

const createOrderController = async (req, res) => {
  try {
    const data = req.body;
    console.log(data.productId);

    const result = await orderModel.create(data);
    const qty = await productmodel.findByPk(data.productId);
    console.log("quantity::::::;" + qty.dataValues.price);
    console.log(data.quantity)
    const total = (qty.dataValues.price) * data.quantity
      res.status(200).json({
        message: "order created",
        order: result,
        total:total
      });
  } catch (error) {
    res.status(500).json({
      message: "internal server error",
      Error: error,
    });
  }
};

module.exports = { createOrderController };
