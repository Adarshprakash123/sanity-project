import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ManageCatalog from '../components/ManageCatalog';
import AdminOrders from '../components/AdminOrders';
import './Dashboard.css';

const AdminDashboard = () => {
  const { logout, user } = useAuth();
  const [activeTab, setActiveTab] = useState('catalog');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Admin Dashboard</h1>
          <div className="header-actions">
            <span className="user-info">Admin: {user?.email}</span>
            <button onClick={logout} className="btn-logout">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'catalog' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('catalog')}
        >
          Manage Catalog
        </button>
        <button
          className={activeTab === 'orders' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('orders')}
        >
          All Orders
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'catalog' && <ManageCatalog />}
        {activeTab === 'orders' && <AdminOrders />}
      </div>
    </div>
  );
};

export default AdminDashboard;

