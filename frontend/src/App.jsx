import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { store } from './store/store';

// Layouts
import AdminLayout from './layouts/AdminLayout';

// Pages
import Login from './pages/auth/Login';
import Dashboard from './pages/admin/Dashboard';
import MenuManagement from './pages/admin/MenuManagement';
import TableManagement from './pages/admin/TableManagement';
import BillingPage from './pages/admin/BillingPage';
import KitchenDashboard from './pages/kitchen/KitchenDashboard';
import CustomerMenu from './pages/customer/CustomerMenu';

const PrivateRoute = ({ children }) => {
  const { token } = useSelector((state) => state.auth);
  return token ? children : <Navigate to="/login" />;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<PrivateRoute><AdminLayout /></PrivateRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="menu" element={<MenuManagement />} />
        <Route path="tables" element={<TableManagement />} />
        <Route path="orders" element={<div>Orders Page</div>} />
        <Route path="billing" element={<BillingPage />} />
        <Route path="analytics" element={<div>Analytics Page</div>} />
      </Route>

      {/* Customer & Kitchen Routes (Public/Session based) */}
      <Route path="/order" element={<CustomerMenu />} />
      <Route path="/kitchen" element={<KitchenDashboard />} />
      
      <Route path="/" element={<Navigate to="/admin" />} />
    </Routes>
  );
};

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="min-h-screen bg-[#0f172a] text-slate-200">
          <AppRoutes />
        </div>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
