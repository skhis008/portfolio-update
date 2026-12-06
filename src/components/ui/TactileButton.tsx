import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

interface TactileButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'sand' | 'ghost';
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const TactileButton: React.FC<TactileButtonProps> = ({
  variant = 'primary',
  children,
  icon,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl font-medium text-sm sm:text-base transition-colors select-none cursor-pointer';
  
  const variantStyles = {
    primary: 'bg-[#38BDF8] hover:bg-[#18253D] text-[#0B1120] border border-[#38BDF8] shadow-md shadow-[#0B1120]/20',
    secondary: 'bg-[#18253D] hover:bg-[#1E3050] text-[#F1F5F9] border border-[#1E3A5F] hover:border-[#1E3050]/60',
    sand: 'bg-[#1E3050] hover:bg-[#1E3A5F] text-[#F1F5F9] border border-[#24324d] font-semibold',
    ghost: 'bg-transparent hover:bg-[#18253D] text-[#CBD5E1] hover:text-[#F1F5F9] border border-transparent hover:border-[#1E3A5F]'
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 26 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="w-4 h-4 flex items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </motion.button>
  );
};
