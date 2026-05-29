import { useBMI } from '../context/BMIContext';
import BMIInputForm from '../components/BMIInputForm';
import BMIGauge from '../components/BMIGauge';
import PrecautionCard from '../components/PrecautionCard';
import BMIHistoryChart from '../charts/BMIHistoryChart';
import BMIHistoryTable from '../components/BMIHistoryTable';
import ThemeToggle from '../components/ThemeToggle';
import { HeartPulse } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { state } = useBMI();
  const isDark = state.theme === 'dark';

  return (
    <div
      className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        isDark
          ? 'bg-slate-950 text-slate-100 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950'
          : 'bg-slate-50 text-slate-800 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-50 via-slate-50 to-slate-50'
      }`}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Toolbar */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 sm:p-6 rounded-2xl border flex items-center justify-between transition-all duration-300 ${
            isDark ? 'glass-panel-dark' : 'glass-panel-light'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-600/30 animate-pulse">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
                AURA FIT
              </h1>
              <p className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Premium Health Analytics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </motion.header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Calculations & Inputs (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <BMIInputForm />
            <BMIGauge />
          </motion.div>

          {/* Right Column - Medical Recommendations & Clinical Advice (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7"
          >
            <PrecautionCard />
          </motion.div>
        </div>

        {/* Bottom Section - Analytics & History Logs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <BMIHistoryChart />
          <BMIHistoryTable />
        </motion.div>

        {/* Footer */}
        <footer className="text-center py-6 text-[11px] font-semibold tracking-wider text-slate-500">
          © {new Date().getFullYear()} Aura Fit. Engineered with Clinical Accuracy.
        </footer>
      </div>
    </div>
  );
}
