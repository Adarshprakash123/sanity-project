import Order from '../models/Order.js';
import Product from '../models/Product.js';

// Create order (user only)
export const createOrder = async (req, res) => {
  try {
    const { products } = req.body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'Products array is required' });
    }

    // Verify all products exist and are active
    const productDocs = await Product.find({ 
      _id: { $in: products },
      isActive: true 
    });

    if (productDocs.length !== products.length) {
      return res.status(400).json({ message: 'One or more products are invalid or inactive' });
    }

    const order = new Order({
      user: req.user._id,
      products,
      status: 'PENDING'
    });

    await order.save();
    await order.populate('products', 'name price description');
    await order.populate('user', 'email');

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Error creating order' });
  }
};

// Get user's own orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('products', 'name price description')
      .select('-__v')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error('Get my orders error:', error);
    res.status(500).json({ message: 'Error fetching orders' });
  }
};

// Get all orders (admin only)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('products', 'name price description')
      .populate('user', 'email')
      .select('-__v')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Error fetching orders' });
  }
};

// Update order status (admin only)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['PENDING', 'COMPLETED'].includes(status)) {
      return res.status(400).json({ message: 'Valid status (PENDING or COMPLETED) is required' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    await order.save();
    await order.populate('products', 'name price description');
    await order.populate('user', 'email');

    res.json(order);
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Error updating order status' });
  }
};

