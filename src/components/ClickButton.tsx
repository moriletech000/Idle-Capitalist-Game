import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { formatCurrency } from '../utils/formatNumber';

interface FloatingText {
  id: string;
  value: number;
  x: number;
  y: number;
}

export const ClickButton: React.FC = () => {
  const click = useGameStore(state => state.click);
  const clickPower = useGameStore(state => state.clickPower);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [scale, setScale] = useState(1);
  
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    click();
    
    // Add floating text
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const id = Math.random().toString(36);
    const newText: FloatingText = {
      id,
      value: clickPower,
      x,
      y,
    };
    
    setFloatingTexts(prev => [...prev, newText]);
    
    // Remove after animation
    setTimeout(() => {
      setFloatingTexts(prev => prev.filter(t => t.id !== id));
    }, 1000);
    
    // Scale animation
    setScale(0.95);
    setTimeout(() => setScale(1), 100);
  };
  
  return (
    <div className="flex flex-col items-center gap-3 lg:gap-4 py-4 lg:py-8">
      <div className="text-center">
        <h2 className="text-xl lg:text-2xl font-bold text-white mb-1 lg:mb-2">Click to Earn!</h2>
        <p className="text-primary-200 text-sm lg:text-base">
          {formatCurrency(clickPower)} per click
        </p>
      </div>
      
      <div className="relative">
        <motion.button
          onClick={handleClick}
          animate={{ scale }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 shadow-2xl hover:shadow-primary-500/50 transition-shadow cursor-pointer border-4 border-white/20"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl sm:text-5xl lg:text-6xl">💰</span>
          </div>
          
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 opacity-50 blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.button>
        
        {/* Floating numbers */}
        <AnimatePresence>
          {floatingTexts.map(text => (
            <motion.div
              key={text.id}
              initial={{ opacity: 1, y: 0, x: text.x, scale: 1 }}
              animate={{ opacity: 0, y: -100, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute pointer-events-none text-lg sm:text-xl lg:text-2xl font-bold text-yellow-300"
              style={{
                left: text.x,
                top: text.y,
                textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
              }}
            >
              +{formatCurrency(text.value)}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
