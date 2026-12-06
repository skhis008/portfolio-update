import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

interface ActionToastProps {
  isVisible: boolean;
  message: string;
}

export const ActionToast: React.FC<ActionToastProps> = ({ isVisible, message }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 450, damping: 25 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 bg-[#131C2E] border border-[#1E3A5F] text-[#F1F5F9] text-base font-medium rounded-xl shadow-2xl"
        >
          <span className="w-5 h-5 rounded-full bg-[#38BDF8] text-white flex items-center justify-center">
            <Check className="w-3.5 h-3.5" />
          </span>
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
