const { Router } = require("express");
const isAuthenticated = require("../middleware/isAuthenticated");
const createOrder = require("../controller/order.controller");

const order = Router();

order.post("/createOrder/:id", isAuthenticated, createOrder);

module.exports = order;
