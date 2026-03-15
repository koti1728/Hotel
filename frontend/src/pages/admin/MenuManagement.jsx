import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Utensils, Edit2, Trash2, Search, Filter, Image as ImageIcon, Clock } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { fetchCategories, fetchItems } from '../../store/slices/menuSlice';
import api from '../../services/api';

const MenuManagement = () => {
  const dispatch = useDispatch();
  const { categories, items } = useSelector((state) => state.menu);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const [newItem, setNewItem] = useState({
    name: '',
    categoryId: '',
    price: '',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1567306301498-5177505463ef?w=400',
    cookingTime: 20
  });

  const [newCategory, setNewCategory] = useState({ name: '', order: 0 });

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchItems());
  }, [dispatch]);

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await api.post('/menu/items', newItem);
      dispatch(fetchItems());
      setIsItemModalOpen(false);
      setNewItem({ name: '', categoryId: '', price: '', description: '', imageUrl: newItem.imageUrl, cookingTime: 20 });
    } catch (error) {
      alert('Error adding item');
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/menu/categories', newCategory);
      dispatch(fetchCategories());
      setIsCategoryModalOpen(false);
      setNewCategory({ name: '', order: 0 });
    } catch (error) {
      alert('Error adding category');
    }
  };

  const filteredItems = selectedCategory === 'All' 
    ? items 
    : items.filter(item => item.MenuCategory?.name === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Menu <span className="text-orange-500">Vault</span></h1>
          <p className="text-slate-500 font-medium">Curate and manage your restaurant's signatures</p>
        </div>
        <div className="flex gap-4">
          <Button variant="secondary" onClick={() => setIsCategoryModalOpen(true)}>
            Add Category
          </Button>
          <Button onClick={() => setIsItemModalOpen(true)} className="flex items-center gap-2">
            <Plus size={20} /> Add Item
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-8 py-3 rounded-2xl font-bold whitespace-nowrap transition-all duration-300 ${
            selectedCategory === 'All' 
              ? 'premium-gradient text-white shadow-xl shadow-orange-500/20 scale-105' 
              : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100 shadow-sm'
          }`}
        >
          All Items
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-8 py-3 rounded-2xl font-bold whitespace-nowrap transition-all duration-300 ${
              selectedCategory === cat.name 
                ? 'premium-gradient text-white shadow-xl shadow-orange-500/20 scale-105' 
                : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100 shadow-sm'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="p-0 overflow-hidden flex flex-col">
            <div className="h-56 relative group">
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-orange-600 font-black shadow-lg">
                ₹{item.price}
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-widest text-orange-500 bg-orange-50 px-3 py-1 rounded-full">
                  {item.MenuCategory?.name}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold">
                  <Clock size={14} /> {item.cookingTime} MINS
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">{item.name}</h3>
              <p className="text-sm text-slate-500 font-medium mb-8 line-clamp-2 leading-relaxed">{item.description}</p>
              
              <div className="mt-auto flex items-center gap-3 pt-6 border-t border-slate-50">
                <button className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 font-bold shadow-lg shadow-slate-900/10">
                  <Edit2 size={16} /> Edit
                </button>
                <button className="p-3.5 bg-rose-50 hover:bg-rose-500 text-rose-500 hover:text-white rounded-2xl transition-all duration-300 shadow-sm">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Category Modal */}
      <Modal isOpen={isCategoryModalOpen} onClose={() => setIsCategoryModalOpen(false)} title="Add Category">
        <form onSubmit={handleAddCategory} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category Name</label>
            <input
              type="text"
              required
              value={newCategory.name}
              onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="e.g. Starters"
            />
          </div>
          <Button className="w-full py-4">Save Category</Button>
        </form>
      </Modal>

      {/* Item Modal */}
      <Modal isOpen={isItemModalOpen} onClose={() => setIsItemModalOpen(false)} title="Add Menu Item">
        <form onSubmit={handleAddItem} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Item Name</label>
            <input
              type="text"
              required
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2 px-4 text-slate-200"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Category</label>
              <select
                required
                value={newItem.categoryId}
                onChange={(e) => setNewItem({ ...newItem, categoryId: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2 px-4 text-slate-200"
              >
                <option value="">Select Category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Price (₹)</label>
              <input
                type="number"
                required
                value={newItem.price}
                onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2 px-4 text-slate-200"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
            <textarea
              value={newItem.description}
              onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2 px-4 text-slate-200 h-24"
            />
          </div>
          <Button className="w-full py-4 mt-2">Add to Menu</Button>
        </form>
      </Modal>

      <footer className="pt-12 pb-6 text-center text-slate-500 border-t border-slate-800">
        Design & Developed by Pemma Global Consulting Pvt Ltd
      </footer>
    </div>
  );
};

export default MenuManagement;
