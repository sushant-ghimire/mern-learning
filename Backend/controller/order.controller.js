const ordermodel = require("../model/order.model");
const productModel = require("../model/productPostgress");

const createOrder = async (req, res) => {
  try {
    const pId = req.params.id;
    const data = req.body;

    const info = await productModel.findOne({ where: { pId: pId } });

    console.log(info.dataValues.pQty);

    if (data.oQty <= 0) {
      throw new Error("Invalid number of order");
    }
    if (data.oQty > info.dataValues.pQty) {
      throw new Error("Product limit exceeded");
    }

    // order table populate
    const result = await ordermodel.create({
      userId: req.id,
      pId: pId,
      oQty: data.oQty,
      pName: info.dataValues.pName,
    });

    // product quantity (data.oQty)
    info.dataValues.pQty = info.dataValues.pQty - data.oQty;

    console.log(info.dataValues.pQty);
    const updatedata = await productModel.update(
      { pQty: info.dataValues.pQty },
      {
        where: {
          pId: pId,
        },
      },
    );

    console.log("new pQty: ", info.dataValues.pQty);

    res.status(200).json({
      message: "order created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      message: "internal server error",
    });
  }
};

module.exports = createOrder;
