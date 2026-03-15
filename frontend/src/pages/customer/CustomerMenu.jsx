import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  ShoppingBag, 
  Search, 
  Minus, 
  Plus, 
  ArrowRight,
  ChevronRight,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchItems, fetchCategories } from '../../store/slices/menuSlice';
import { addToCart, updateCartQuantity, removeFromCart } from '../../store/slices/orderSlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import api from '../../services/api';

const CustomerMenu = () => {
  const [params] = useSearchParams();
  const hotelId = params.get('hotel');
  const tableNum = params.get('table');
  
  const dispatch = useDispatch();
  const { categories, items } = useSelector(state => state.menu);
  const { cart } = useSelector(state => state.orders);
  
  const [activeCat, setActiveCat] = useState('All');
  const [step, setStep] = useState(1); // 1: Details, 2: Menu, 3: Cart
  const [customer, setCustomer] = useState({ name: '', phone: '' });

  useEffect(() => {
    // We need to fetch items for this specific hotel
    // Normally we'd have a public endpoint, for now we reuse the logged in session or specific params
    dispatch(fetchCategories());
    dispatch(fetchItems());
  }, [dispatch, hotelId]);

  const placeOrder = async () => {
    try {
      const orderData = {
        hotelId,
        tableNumber: tableNum,
        customerName: customer.name,
        phone: customer.phone,
        items: cart.map(i => ({ id: i.id, quantity: i.quantity, plateType: i.plateType }))
      };
      await api.post('/orders/place', orderData);
      alert('Order Placed! Please wait while we prepare it.');
      setStep(1);
    } catch (e) {
      alert('Error placing order');
    }
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-[#020617] p-6 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome to Table {tableNum}</h1>
            <p className="text-slate-400">Please enter your details to start ordering</p>
          </div>
          <Card className="glass border-slate-800 shadow-2xl">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  value={customer.name}
                  onChange={e => setCustomer({...customer, name: e.target.value})}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-4 px-4 text-white"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={customer.phone}
                  onChange={e => setCustomer({...customer, phone: e.target.value})}
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-4 px-4 text-white"
                  placeholder="Mobile Number"
                />
              </div>
              <Button onClick={() => setStep(2)} className="w-full py-4 text-lg">
                View Menu <ArrowRight className="ml-2" />
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] pb-32">
      {/* Header */}
      <div className="sticky top-0 z-30 glass border-b border-slate-800 p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div>
            <h2 className="text-xl font-bold text-white">Mirchi Masala</h2>
            <p className="text-xs text-indigo-400">Table {tableNum}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400 border border-slate-700">
            <Star size={20} />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto p-4 scrollbar-hide sticky top-[73px] z-20 bg-[#020617]/80 backdrop-blur-md">
        <button 
          onClick={() => setActiveCat('All')}
          className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${
            activeCat === 'All' ? 'premium-gradient text-white' : 'bg-slate-800 text-slate-400'
          }`}
        >
          All
        </button>
        {categories.map(c => (
          <button 
            key={c.id}
            onClick={() => setActiveCat(c.name)}
            className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${
              activeCat === c.name ? 'premium-gradient text-white' : 'bg-slate-800 text-slate-400'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="px-4 space-y-4 py-4 max-w-md mx-auto">
        {items.filter(i => activeCat === 'All' || i.MenuCategory?.name === activeCat).map(item => (
          <motion.div layout key={item.id}>
            <Card className="p-0 overflow-hidden glass border-slate-800/50">
              <div className="flex gap-4 p-3">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-slate-800">
                  <img src={item.imageUrl} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="font-bold text-slate-100">{item.name}</h3>
                    <p className="text-xs text-slate-500 line-clamp-1">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-black text-indigo-400">₹{item.price}</span>
                    <button 
                      onClick={() => dispatch(addToCart({...item, plateType: 'Full'}))}
                      className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20 active:scale-90 transition-transform"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Floating Cart Panel */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-6 left-6 right-6 z-50 max-w-md mx-auto"
          >
            <div className="premium-gradient p-[1px] rounded-2xl shadow-2xl shadow-indigo-500/40">
              <div className="bg-[#0f172a] rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <ShoppingBag className="text-slate-100" />
                    <span className="absolute -top-2 -right-2 bg-rose-500 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0f172a]">
                      {cart.reduce((acc, i) => acc + i.quantity, 0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Total Amount</p>
                    <p className="font-black text-white">₹{cart.reduce((acc, i) => acc + (i.price * i.quantity), 0)}</p>
                  </div>
                </div>
                <button 
                  onClick={placeOrder}
                  className="flex items-center gap-2 px-6 py-3 bg-white text-slate-950 font-bold rounded-xl active:scale-95 transition-all"
                >
                  Place Order <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomerMenu;
