import { useState, useEffect } from 'react';
import { productsAPI } from '../services/api';
import './ManageCatalog.css';

const ManageCatalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    isActive: true,
    upsellProducts: []
  });
  const [availableProducts, setAvailableProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAllProducts();
      setProducts(response.data);
      setAvailableProducts(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      price: '',
      description: '',
      isActive: true,
      upsellProducts: []
    });
    setShowForm(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      description: product.description,
      isActive: product.isActive,
      upsellProducts: product.upsellProducts.map(p => p._id || p)
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await productsAPI.deleteProduct(id);
      fetchProducts();
    } catch (err) {
      alert('Failed to delete product');
      console.error(err);
    }
  };

  const handleToggleActive = async (product) => {
    try {
      await productsAPI.updateProduct(product._id, {
        ...product,
        isActive: !product.isActive
      });
      fetchProducts();
    } catch (err) {
      alert('Failed to update product');
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await productsAPI.updateProduct(editingProduct._id, formData);
      } else {
        await productsAPI.createProduct(formData);
      }
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save product');
      console.error(err);
    }
  };

  const handleUpsellChange = (productId, checked) => {
    if (checked) {
      setFormData({
        ...formData,
        upsellProducts: [...formData.upsellProducts, productId]
      });
    } else {
      setFormData({
        ...formData,
        upsellProducts: formData.upsellProducts.filter(id => id !== productId)
      });
    }
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="manage-catalog">
      <div className="catalog-header">
        <h2>Manage Catalog</h2>
        <button onClick={handleCreate} className="btn-create">Create Product</button>
      </div>

      {error && <div className="error">{error}</div>}

      {showForm && (
        <div className="form-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingProduct ? 'Edit Product' : 'Create Product'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows="4"
                />
              </div>
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  />
                  Active
                </label>
              </div>
              <div className="form-group">
                <label>Upsell Products</label>
                <div className="upsell-checkboxes">
                  {availableProducts
                    .filter(p => !editingProduct || p._id !== editingProduct._id)
                    .map((product) => (
                      <label key={product._id} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={formData.upsellProducts.includes(product._id)}
                          onChange={(e) => handleUpsellChange(product._id, e.target.checked)}
                        />
                        {product.name} (${product.price.toFixed(2)})
                      </label>
                    ))}
                </div>
              </div>
              <div className="form-actions">
                <button type="button" onClick={() => setShowForm(false)} className="btn-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-save">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="products-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Description</th>
              <th>Status</th>
              <th>Upsells</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">No products found</td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td className="description-cell">{product.description}</td>
                  <td>
                    <span className={`status-badge status-${product.isActive ? 'active' : 'inactive'}`}>
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{product.upsellProducts?.length || 0}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleToggleActive(product)}
                        className="btn-toggle"
                      >
                        {product.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleEdit(product)}
                        className="btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCatalog;

