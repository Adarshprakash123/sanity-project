import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ordersAPI } from '../services/api';
import ProductCatalog from '../components/ProductCatalog';
import UserOrders from '../components/UserOrders';
import './Dashboard.css';

const UserDashboard = () => {
  const { logout, user } = useAuth();
  const [activeTab, setActiveTab] = useState('catalog');
  const [cart, setCart] = useState([]);
  const [orderLoading, setOrderLoading] = useState(false);

  const handleAddToCart = (product) => {
    setCart([...cart, product._id]);
    alert(`${product.name} added to cart!`);
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    try {
      setOrderLoading(true);
      await ordersAPI.createOrder(cart);
      setCart([]);
      alert('Order placed successfully!');
      if (activeTab !== 'orders') {
        setActiveTab('orders');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to place order');
    } finally {
      setOrderLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Catalog & Order System</h1>
          <div className="header-actions">
            <span className="user-info">Welcome, {user?.email}</span>
            <button onClick={handlePlaceOrder} className="btn-cart" disabled={cart.length === 0 || orderLoading}>
              {orderLoading ? 'Placing Order...' : `Place Order (${cart.length})`}
            </button>
            <button onClick={logout} className="btn-logout">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'catalog' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('catalog')}
        >
          Catalog
        </button>
        <button
          className={activeTab === 'orders' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('orders')}
        >
          My Orders
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'catalog' && <ProductCatalog onAddToCart={handleAddToCart} />}
        {activeTab === 'orders' && <UserOrders />}
      </div>
    </div>
  );
};

export default UserDashboard;

