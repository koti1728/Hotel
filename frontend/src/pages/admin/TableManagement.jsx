import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Table2, QrCode, Trash2, Edit2, Users } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { fetchTables, updateTableStatusLocal } from '../../store/slices/tableSlice';
import api from '../../services/api';

const TableManagement = () => {
  const dispatch = useDispatch();
  const { tables } = useSelector((state) => state.tables);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTable, setNewTable] = useState({ tableNumber: '', seatCount: 4 });

  useEffect(() => {
    dispatch(fetchTables());
  }, [dispatch]);

  const handleAddTable = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tables', newTable);
      dispatch(fetchTables());
      setIsModalOpen(false);
      setNewTable({ tableNumber: '', seatCount: 4 });
    } catch (error) {
      alert(error.response?.data?.message || 'Error adding table');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Ordered': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Preparing': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Table <span className="text-orange-500">Map</span></h1>
          <p className="text-slate-500 font-medium tracking-tight">{tables.length} optimized dining spaces</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <Plus size={20} /> Add Table
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {tables.map((table) => (
          <Card key={table.id} className="relative group overflow-hidden">
            <div className="absolute top-4 right-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(table.status)}`}>
                {table.status}
              </span>
            </div>
            
            <div className="mb-6">
              <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                <Table2 size={32} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Table {table.tableNumber}</h3>
              <div className="flex items-center gap-2 text-slate-400 mt-2 font-bold text-xs uppercase tracking-widest">
                <Users size={14} className="text-slate-300" />
                <span>{table.seatCount} Capacity</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-50">
              <button 
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = table.qrCode;
                  link.download = `table-${table.tableNumber}-qr.png`;
                  link.click();
                }}
                className="flex-1 bg-white hover:bg-slate-50 text-slate-800 py-3 rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 font-bold border border-slate-100 shadow-sm"
                title="Download QR"
              >
                <QrCode size={18} className="text-orange-500" /> <span className="text-xs uppercase tracking-widest">QR CODE</span>
              </button>
              <button className="p-3 bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-900 rounded-2xl transition-all duration-300 border border-slate-100 shadow-sm">
                <Edit2 size={18} />
              </button>
              <button className="p-3 bg-rose-50 hover:bg-rose-500 text-rose-500 hover:text-white rounded-2xl transition-all duration-300 shadow-sm">
                <Trash2 size={18} />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Table">
        <form onSubmit={handleAddTable} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Table Number</label>
            <input
              type="number"
              required
              value={newTable.tableNumber}
              onChange={(e) => setNewTable({ ...newTable, tableNumber: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="e.g. 5"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Seat Count</label>
            <input
              type="number"
              required
              value={newTable.seatCount}
              onChange={(e) => setNewTable({ ...newTable, seatCount: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="e.g. 4"
            />
          </div>
          <Button className="w-full py-4">Create Table</Button>
        </form>
      </Modal>

      <footer className="pt-12 pb-6 text-center text-slate-500 border-t border-slate-800">
        Design & Developed by Pemma Global Consulting Pvt Ltd
      </footer>
    </div>
  );
};

export default TableManagement;
