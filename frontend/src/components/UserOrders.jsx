import { useState, useEffect } from 'react';
import { ordersAPI } from '../services/api';
import './UserOrders.css';

const UserOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getMyOrders();
      setOrders(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load orders');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (products) => {
    return products.reduce((sum, product) => sum + (product.price || 0), 0);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="user-orders">
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p className="empty-state">You haven't placed any orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <strong>Order #{order._id.slice(-6)}</strong>
                  <span className={`status-badge status-${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-date">{formatDate(order.createdAt)}</div>
              </div>
              <div className="order-products">
                <h4>Products:</h4>
                <ul>
                  {order.products.map((product, index) => (
                    <li key={index}>
                      {product.name} - ${product.price.toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-total">
                <strong>Total: ${calculateTotal(order.products).toFixed(2)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserOrders;

