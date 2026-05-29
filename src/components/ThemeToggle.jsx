import { useBMI } from '../context/BMIContext';
import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ThemeToggle() {
  const { state, toggleTheme } = useBMI();
  const isDark = state.theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className={`relative p-2.5 rounded-xl border flex items-center justify-center transition-colors cursor-pointer outline-none ${
        isDark
          ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
          : 'bg-white border-slate-200 text-violet-600 hover:bg-slate-50'
      }`}
      aria-label="Toggle Theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isDark ? 'dark' : 'light'}
          initial={{ y: -10, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 10, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </motion.div>
      </AnimatePresence>
    </button>
  );
}
