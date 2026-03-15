import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  ReceiptText, 
  Printer, 
  CreditCard, 
  Banknote,
  CheckCircle,
  Download
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { fetchActiveOrders } from '../../store/slices/orderSlice';
import api from '../../services/api';

const BillingPage = () => {
  const dispatch = useDispatch();
  const { activeOrders } = useSelector(state => state.orders);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    dispatch(fetchActiveOrders());
  }, [dispatch]);

  const handlePrint = () => {
    window.print();
  };

  const markPaid = async (orderId) => {
    try {
      await api.patch(`/tables/${selectedOrder.Table?.id}/status`, { status: 'Available' });
      // In a real app, we'd also update the order status
      alert('Payment Successful. Table is now available.');
      dispatch(fetchActiveOrders());
      setSelectedOrder(null);
    } catch (e) {
      alert('Error processing payment');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Active Bills List */}
      <div className="lg:col-span-1 space-y-6">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <ReceiptText className="text-indigo-400" /> Active Bills
        </h2>
        {activeOrders.map(order => (
          <div 
            key={order.id} 
            onClick={() => setSelectedOrder(order)}
            className={`p-4 rounded-2xl cursor-pointer border transition-all ${
              selectedOrder?.id === order.id 
                ? 'premium-gradient text-white border-transparent' 
                : 'glass border-slate-800 text-slate-400 hover:border-indigo-500/50'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-black text-lg">Table {order.Table?.tableNumber}</span>
              <span className="text-xs font-bold px-2 py-1 bg-white/10 rounded-lg">#{order.id}</span>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium">{order.Customer?.name}</p>
              <p className="font-bold text-indigo-300">₹{order.grandTotal}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bill Preview */}
      <div className="lg:col-span-2">
        {selectedOrder ? (
          <Card className="print:shadow-none print:border-none">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-black text-white print:text-black">MIRCHI MASALA</h1>
              <p className="text-slate-400 print:text-slate-600">Premium Indian Cuisine</p>
              <div className="w-16 h-1 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="flex justify-between text-sm text-slate-400 mb-8 border-b border-slate-800 pb-6 print:text-slate-600">
              <div className="space-y-1">
                <p>Table: <span className="text-white font-bold print:text-black">{selectedOrder.Table?.tableNumber}</span></p>
                <p>Customer: <span className="text-white font-bold print:text-black">{selectedOrder.Customer?.name}</span></p>
              </div>
              <div className="text-right space-y-1">
                <p>Date: {new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                <p>Invoice: #{selectedOrder.id}</p>
              </div>
            </div>

            <table className="w-full text-slate-200 mb-8 print:text-black">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500 text-xs uppercase tracking-wider text-left">
                  <th className="py-4">Item Description</th>
                  <th className="py-4 text-center">Qty</th>
                  <th className="py-4 text-right">Price</th>
                  <th className="py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {selectedOrder.OrderItems?.map(item => (
                  <tr key={item.id} className="border-b border-slate-800/50">
                    <td className="py-4 font-medium">{item.MenuItem?.name} <span className="text-[10px] text-slate-500 uppercase ml-2">({item.plateType})</span></td>
                    <td className="py-4 text-center">{item.quantity}</td>
                    <td className="py-4 text-right">₹{item.unitPrice}</td>
                    <td className="py-4 text-right font-bold">₹{item.totalPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-end mb-8">
              <div className="w-64 space-y-3">
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-white">₹{selectedOrder.totalAmount}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>GST (5%)</span>
                  <span className="text-white">₹{selectedOrder.taxAmount}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Service Charge (5%)</span>
                  <span className="text-white">₹{selectedOrder.serviceCharge}</span>
                </div>
                <div className="flex justify-between text-lg font-black pt-4 border-t border-slate-800">
                  <span className="text-indigo-400">Grand Total</span>
                  <span className="text-white text-2xl">₹{selectedOrder.grandTotal}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 print:hidden">
              <Button variant="secondary" className="flex-1 gap-2" onClick={handlePrint}>
                <Printer size={20} /> Print Receipt
              </Button>
              <Button className="flex-1 gap-2" onClick={() => markPaid(selectedOrder.id)}>
                <CheckCircle size={20} /> Settle Bill
              </Button>
            </div>

            <p className="text-center mt-12 text-[10px] text-slate-600 uppercase tracking-[0.2em]">
              Design & Developed by Pemma Global Consulting Pvt Ltd
            </p>
          </Card>
        ) : (
          <div className="h-full min-h-[500px] border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-600">
            <ReceiptText size={64} className="mb-4 opacity-20" />
            <p>Select an active bill to preview and generate invoice</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BillingPage;
