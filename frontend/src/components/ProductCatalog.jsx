import { useState, useEffect } from 'react';
import { productsAPI } from '../services/api';
import UpsellSuggestions from './UpsellSuggestions';
import './ProductCatalog.css';

const ProductCatalog = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getActiveProducts();
      setProducts(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseUpsell = () => {
    setSelectedProduct(null);
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="product-catalog">
      <h2>Product Catalog</h2>
      {products.length === 0 ? (
        <p className="empty-state">No products available at the moment.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <p className="product-price">${product.price.toFixed(2)}</p>
              </div>
              <div className="product-actions">
                <button
                  onClick={() => handleProductClick(product)}
                  className="btn-view-upsells"
                >
                  View Details & Upsells
                </button>
                <button
                  onClick={() => onAddToCart(product)}
                  className="btn-add-to-cart"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedProduct && (
        <UpsellSuggestions
          product={selectedProduct}
          onClose={handleCloseUpsell}
          onAddToCart={onAddToCart}
        />
      )}
    </div>
  );
};

export default ProductCatalog;

