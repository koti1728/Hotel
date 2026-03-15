import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Users, 
  Table2, 
  ChefHat, 
  Coins, 
  TrendingUp, 
  Clock 
} from 'lucide-react';
import Card from '../../components/common/Card';
import { fetchTables } from '../../store/slices/tableSlice';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend, 
  Filler 
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend, 
  Filler
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const { tables } = useSelector((state) => state.tables);
  const { activeOrders } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchTables());
  }, [dispatch]);

  const stats = [
    { title: 'Registered Tables', value: tables.length, icon: <Table2 size={24} />, color: 'bg-orange-500', lightColor: 'bg-orange-50 text-orange-600' },
    { title: 'Live Customers', value: tables.filter(t => t.status !== 'Available').length, icon: <Users size={24} />, color: 'bg-teal-500', lightColor: 'bg-teal-50 text-teal-600' },
    { title: 'Active Kitchen', value: activeOrders.length, icon: <ChefHat size={24} />, color: 'bg-amber-500', lightColor: 'bg-amber-50 text-amber-600' },
    { title: "Daily Revenue", value: '₹12,450', icon: <Coins size={24} />, color: 'bg-rose-500', lightColor: 'bg-rose-50 text-rose-600' },
  ];

  const chartData = {
    labels: ['9 AM', '11 AM', '1 PM', '3 PM', '5 PM', '7 PM', '9 PM'],
    datasets: [
      {
        fill: true,
        label: 'Hourly Orders',
        data: [12, 19, 45, 25, 30, 65, 40],
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.05)',
        tension: 0.5,
        pointRadius: 4,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#f97316',
        pointBorderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        padding: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        cornerRadius: 12,
        displayColors: false
      }
    },
    scales: {
      y: { grid: { display: false }, border: { display: false }, ticks: { color: '#94a3b8', font: { weight: 600 } } },
      x: { grid: { display: false }, border: { display: false }, ticks: { color: '#94a3b8', font: { weight: 600 } } },
    },
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
            Insight <span className="text-orange-500">Center</span>
          </h1>
          <p className="text-slate-500 font-medium tracking-tight">Real-time performance metrics</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-6 py-3 bg-white shadow-sm border border-slate-100 rounded-2xl flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <span className="text-slate-600 font-bold text-sm uppercase tracking-wider">Live System</span>
          </div>
          <div className="px-6 py-3 bg-slate-900 shadow-xl rounded-2xl flex items-center gap-3">
            <Clock className="text-orange-400" size={18} />
            <span className="text-white font-bold">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover:scale-[1.03] transition-transform duration-500">
            <div className="flex flex-col gap-4">
              <div className={`w-14 h-14 rounded-2xl ${stat.lightColor} flex items-center justify-center shadow-inner`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mb-1">{stat.title}</p>
                <div className="flex items-baseline gap-2">
                  <h4 className="text-3xl font-black text-slate-900">{stat.value}</h4>
                  <span className="text-xs font-bold text-emerald-500 flex items-center gap-0.5">
                    <TrendingUp size={12} /> +12%
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <Card className="xl:col-span-2" title="Daily Performance Trend" subtitle="Orders processed per hour">
          <div className="h-[350px] mt-4">
            <Line data={chartData} options={chartOptions} />
          </div>
        </Card>

        <Card title="Hot Items" subtitle="Most popular dishes today">
          <div className="space-y-8 mt-4">
            {[
              { name: 'Chicken Biryani', count: 145, price: '₹350', trend: 'up' },
              { name: 'Masala Dosa', count: 98, price: '₹120', trend: 'up' },
              { name: 'Paneer Tikka', count: 76, price: '₹280', trend: 'down' },
              { name: 'Cold Coffee', count: 54, price: '₹90', trend: 'up' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-300 group-hover:bg-orange-50 group-hover:text-orange-500 transition-all duration-500 text-xl">
                      {idx + 1}
                    </div>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 group-hover:text-orange-500 transition-colors uppercase text-sm tracking-tight">{item.name}</h5>
                    <p className="text-xs text-slate-400 font-bold">{item.count} ORDERS</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-slate-900 mb-0.5">{item.price}</p>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${item.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {item.trend === 'up' ? 'Popular' : 'Slowing'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-2xl transition-all uppercase text-xs tracking-widest">
            View Full Report
          </button>
        </Card>
      </div>

      <footer className="pt-16 pb-8 text-center">
        <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/50 backdrop-blur-md border border-slate-100 rounded-full shadow-sm">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">
            Design & Developed by <span className="text-slate-900">Pemma Global Consulting Pvt Ltd</span>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
