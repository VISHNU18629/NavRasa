const express = require('express');
const { check } = require('express-validator');
const { createOrder, getUserOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Protect all routes
router.use(protect);

router.post(
  '/order',
  [
    check('product_name', 'Product name is required').not().isEmpty(),
    check('quantity', 'Please include a valid quantity').isInt({ min: 1 })
  ],
  createOrder
);

router.get('/orders', getUserOrders);

module.exports = router;