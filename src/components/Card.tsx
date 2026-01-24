import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, className = '', hoverable = true }: CardProps) {
  const { isDark } = useTheme();

  return (
    <motion.div
      className={`rounded-2xl p-8 shadow-sm ${
        isDark 
          ? 'bg-slate-800 border border-slate-700' 
          : 'bg-white border border-slate-100'
      } ${className}`}
      whileHover={hoverable ? { y: -4, shadow: isDark ? '0 20px 25px -5px rgb(0 0 0 / 0.3)' : '0 20px 25px -5px rgb(0 0 0 / 0.1)' } : {}}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}