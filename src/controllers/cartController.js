const products = require("../models/products");

const addToCart = (req, res) => {
    const { productId, quantity } = req.body;

    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    const totalPrice = product.price * quantity;
    res.json({
        productId,
        quantity,
        totalPrice
    });
};

module.exports = { addToCart };
