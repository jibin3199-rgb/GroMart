const Order = require("../models/order");

const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "Items are required",
      });
    }

    if (!totalAmount) {
      return res.status(400).json({
        message: "Total amount is required",
      });
    }

    if (!paymentMethod) {
      return res.status(400).json({
        message: "Payment method is required",
      });
    }

    const order = await Order.create({
      items,
      totalAmount,
      paymentMethod,
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
};