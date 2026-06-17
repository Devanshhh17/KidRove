import React from 'react';
import { motion } from 'framer-motion';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const GlowCard: React.FC<GlowCardProps> = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1], delay }}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className={`glass-panel glass-panel-hover rounded-2xl p-6 relative overflow-hidden group ${className}`}
    >
      {/* Apple-style silver sheen highlight on hover */}
      <div className="absolute -inset-px bg-gradient-to-r from-white/[0.03] to-white/[0.07] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Very soft white back-glow */}
      <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-white/[0.01] rounded-full blur-xl group-hover:bg-white/[0.03] transition-colors duration-500 pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlowCard;
