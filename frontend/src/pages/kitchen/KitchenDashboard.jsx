import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  ChefHat, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { fetchActiveOrders } from '../../store/slices/orderSlice';
import { initSocket, disconnectSocket } from '../../services/socket';
import api from '../../services/api';

const KitchenDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { activeOrders } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchActiveOrders());
    if (user?.id) {
      const socket = initSocket(user.id, dispatch);
      return () => disconnectSocket();
    }
  }, [dispatch, user]);

  const updateItemStatus = async (itemId, status) => {
    try {
      await api.patch(`/orders/item/${itemId}/status`, { status });
      dispatch(fetchActiveOrders());
    } catch (error) {
      console.error('Error updating status');
    }
  };

  return (
    <div className="flex gap-8">
      {/* Main Kitchen Board */}
      <div className="flex-1 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              <ChefHat className="text-indigo-400" size={32} />
              Live Kitchen Dashboard
            </h1>
            <p className="text-slate-400">Total {activeOrders.length} active orders</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {activeOrders.map((order) => (
            <Card key={order.id} className="relative border-l-4 border-l-indigo-500 bg-slate-900/40">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-2xl font-bold text-white">Table {order.Table?.tableNumber}</span>
                    <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-bold rounded-lg uppercase tracking-wider">
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">Customer: {order.Customer?.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 mb-1 flex items-center justify-end gap-1">
                    <Clock size={12} /> {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <p className="text-lg font-bold text-slate-100">#{order.id}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {order.OrderItems?.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-slate-800/40 rounded-xl group hover:bg-slate-800/60 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center font-bold text-indigo-400">
                        {item.quantity}x
                      </div>
                      <div>
                        <p className="font-semibold text-slate-200">{item.MenuItem?.name}</p>
                        <p className="text-xs text-slate-500">{item.plateType} Plate</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-md font-medium ${
                        item.status === 'Preparing' ? 'text-amber-400 bg-amber-400/10' :
                        item.status === 'Prepared' ? 'text-emerald-400 bg-emerald-400/10' :
                        'text-slate-400 bg-slate-400/10'
                      }`}>
                        {item.status}
                      </span>
                      <button 
                        onClick={() => updateItemStatus(item.id, item.status === 'Pending' ? 'Preparing' : 'Prepared')}
                        className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-all"
                      >
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <Button variant="secondary" className="flex-1 py-2 text-sm">Accept Order</Button>
                <Button className="flex-1 py-2 text-sm">Mark Table Ready</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Item Summary Sidebar */}
      <div className="w-80 h-[calc(100vh-64px)] overflow-y-auto sticky top-8">
        <Card title="Order Summary" subtitle="Total quantities across all active orders">
          <div className="space-y-4">
            {/* Logic to aggregate items would go here */}
            <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-indigo-400">Chicken Biryani</h4>
                <span className="text-2xl font-black text-indigo-300">12</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div className="bg-indigo-500 h-1.5 rounded-full w-2/3"></div>
              </div>
            </div>
            
            <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-emerald-400">Masala Dosa</h4>
                <span className="text-2xl font-black text-emerald-300">8</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div className="bg-emerald-500 h-1.5 rounded-full w-1/2"></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default KitchenDashboard;
