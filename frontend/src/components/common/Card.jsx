import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', title, subtitle, icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`glass-card rounded-[2rem] p-8 ${className}`}
    >
      {(title || icon) && (
        <div className="flex items-center justify-between mb-8">
          <div>
            {title && <h3 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h3>}
            {subtitle && <p className="text-sm text-slate-500 font-medium">{subtitle}</p>}
          </div>
          {icon && <div className="p-4 bg-orange-50 rounded-2xl text-orange-500 shadow-sm">{icon}</div>}
        </div>
      )}
      {children}
    </motion.div>
  );
};

export default Card;
