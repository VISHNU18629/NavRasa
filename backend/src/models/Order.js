const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  product_name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot be more than 100 characters']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Ensure that the order is linked to a valid user
orderSchema.pre('save', async function(next) {
  try {
    const User = mongoose.model('User');
    const userExists = await User.exists({ _id: this.user });
    if (!userExists) {
      throw new Error('Invalid user ID');
    }
    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model('Order', orderSchema);
