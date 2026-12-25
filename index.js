const express = require("express");
const { connectDb } = require("../backEnd/config/database");
const product = require("./Routes/product.route");
const productRouter = require("./Routes/product.route");
const orderRouter = require("./Routes/order.route");
const authRouter = require("./Routes/auth.route");
const association = require("./model/association");
const path = require("path");
const errorHandler = require("./middleware/errorHandler");

const app = express();
connectDb();

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "./uploads")));

const PORT = 9000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
const data = [];
app.post("/test", (req, res) => {
  data.push(req.body);

  res.status(201).json({
    message: "User Created Successfully",
    result: data,
  });
});
app.get("/hi/test", (req, res) => {
  data.push(req.body);

  res.status(200).json({
    message: "User Created Successfully",
    result: data,
  });
});

app.use("/product", productRouter);
app.use("/order", orderRouter);
app.use("/auth", authRouter);

app.use(errorHandler);
