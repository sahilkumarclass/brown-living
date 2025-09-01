const express = require("express");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();
app.use(express.json());

app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

module.exports = app;
