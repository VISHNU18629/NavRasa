const Order = require('../models/Order');
const ApiError = require('../utils/ApiError');

exports.createOrder = async (req, res, next) => {
  try {
    const { product_name, quantity } = req.body;
    
    const order = await Order.create({
      user: req.user.id,
      product_name,
      quantity
    });
    
    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};