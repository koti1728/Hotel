import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Utensils, 
  Table2, 
  ChefHat, 
  ReceiptText,
  UserCircle, 
  LogOut, 
  BarChart3, 
  ClipboardList 
} from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

const Sidebar = () => {
  const dispatch = useDispatch();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { name: 'Menu', icon: <Utensils size={20} />, path: '/admin/menu' },
    { name: 'Tables', icon: <Table2 size={20} />, path: '/admin/tables' },
    { name: 'Orders', icon: <ClipboardList size={20} />, path: '/admin/orders' },
    { name: 'Billing', icon: <ReceiptText size={20} />, path: '/admin/billing' },
    { name: 'Analytics', icon: <BarChart3 size={20} />, path: '/admin/analytics' },
  ];

  return (
    <div className="h-screen w-64 glass-card border-r border-slate-200/50 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-8">
        <h1 className="text-3xl font-black italic tracking-tighter">
          <span className="text-slate-900">Smart</span>
          <span className="text-orange-500">Serve</span>
        </h1>
        <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold mt-1">Premium Edition</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-500 group ${
                isActive 
                  ? 'premium-gradient text-white shadow-xl shadow-orange-500/20 scale-[1.02]' 
                  : 'text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm'
              }`
            }
          >
            <span className="transition-transform duration-500 group-hover:scale-110">
              {item.icon}
            </span>
            <span className="font-bold tracking-tight">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-100">
        <button 
          onClick={() => dispatch(logout())}
          className="flex items-center gap-3 px-5 py-4 w-full rounded-2xl text-slate-400 hover:text-rose-500 hover:bg-rose-50/50 transition-all duration-300 font-bold"
        >
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
