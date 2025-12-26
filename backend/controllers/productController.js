import Product from '../models/Product.js';

// Get all active products (for users)
export const getActiveProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .populate('upsellProducts', 'name price description')
      .select('-__v')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error('Get active products error:', error);
    res.status(500).json({ message: 'Error fetching products' });
  }
};

// Get all products (for admin)
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('upsellProducts', 'name price description')
      .select('-__v')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error('Get all products error:', error);
    res.status(500).json({ message: 'Error fetching products' });
  }
};

// Get single product
export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('upsellProducts', 'name price description isActive');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ message: 'Error fetching product' });
  }
};

// Create product (admin only)
export const createProduct = async (req, res) => {
  try {
    const { name, price, description, isActive, upsellProducts } = req.body;

    if (!name || price === undefined || !description) {
      return res.status(400).json({ message: 'Name, price, and description are required' });
    }

    const product = new Product({
      name,
      price: parseFloat(price),
      description,
      isActive: isActive !== undefined ? isActive : true,
      upsellProducts: upsellProducts || []
    });

    await product.save();
    await product.populate('upsellProducts', 'name price description');

    res.status(201).json(product);
  } catch (error) {
    console.error('Create product error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error creating product' });
  }
};

// Update product (admin only)
export const updateProduct = async (req, res) => {
  try {
    const { name, price, description, isActive, upsellProducts } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = parseFloat(price);
    if (description !== undefined) product.description = description;
    if (isActive !== undefined) product.isActive = isActive;
    if (upsellProducts !== undefined) product.upsellProducts = upsellProducts;

    await product.save();
    await product.populate('upsellProducts', 'name price description');

    res.json(product);
  } catch (error) {
    console.error('Update product error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error updating product' });
  }
};

// Delete product (admin only)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Error deleting product' });
  }
};

