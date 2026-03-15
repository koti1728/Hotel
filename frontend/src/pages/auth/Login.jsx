import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { login } from '../../store/slices/authSlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { Mail, Lock } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (!result.error) {
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#fdfbf7] overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 -left-20 w-80 h-80 bg-orange-500/5 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-0 -right-20 w-80 h-80 bg-rose-500/5 rounded-full blur-[100px] animate-pulse" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <div className="w-24 h-24 premium-gradient mx-auto rounded-3xl flex items-center justify-center shadow-2xl shadow-orange-500/20 mb-8 rotate-12 hover:rotate-0 transition-transform duration-500 cursor-pointer group">
            <span className="text-5xl font-black text-white -rotate-12 group-hover:rotate-0 transition-transform tracking-tighter">S</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">
            Smart<span className="text-orange-500">Serve</span>
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">Premium Restaurant Management</p>
        </div>

        <Card className="glass-card !p-10 !rounded-[2.5rem]">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={20} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 pl-14 pr-4 text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:border-orange-500/20 focus:bg-white transition-all shadow-inner"
                  placeholder="admin@smartserve.com"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={20} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 pl-14 pr-4 text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:border-orange-500/20 focus:bg-white transition-all shadow-inner"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-rose-50 text-rose-500 p-4 rounded-xl text-xs font-bold border border-rose-100 italic"
              >
                {error}
              </motion.div>
            )}

            <Button loading={loading} className="w-full !py-5 !text-xl !rounded-2xl">
              Access Dashboard
            </Button>
          </form>
        </Card>

        <div className="text-center mt-12 bg-white/50 backdrop-blur-sm py-3 px-6 rounded-full inline-block mx-auto border border-white/80 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Design & Developed by <span className="text-slate-900">Pemma Global Consulting Pvt Ltd</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
