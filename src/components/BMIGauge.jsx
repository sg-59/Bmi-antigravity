import { useBMI } from '../context/BMIContext';
import { getBMICategory } from '../utils/bmiCalculator';
import { motion } from 'framer-motion';

export default function BMIGauge() {
  const { state } = useBMI();
  const isDark = state.theme === 'dark';
  const currentResult = state.currentResult;

  const bmiValue = currentResult && currentResult.bmi ? currentResult.bmi : 22;

  // Clamp BMI between 15 and 40 for gauge display
  const clampedBMI = Math.max(15, Math.min(40, bmiValue));
  
  // Calculate needle rotation angle (from -90 deg for BMI 15 to +90 deg for BMI 40)
  const percent = (clampedBMI - 15) / 25;
  const needleRotation = -90 + (percent * 180);

  const category = getBMICategory(bmiValue);
  
  // Custom theme colors for categories
  const categoriesConfig = [
    { name: 'Underweight', color: 'bg-blue-500', text: 'text-blue-500', hex: '#3b82f6', range: '< 18.5' },
    { name: 'Normal', color: 'bg-green-500', text: 'text-green-500', hex: '#10b981', range: '18.5 - 24.9' },
    { name: 'Overweight', color: 'bg-orange-500', text: 'text-orange-500', hex: '#f59e0b', range: '25.0 - 29.9' },
    { name: 'Obese', color: 'bg-red-500', text: 'text-red-500', hex: '#ef4444', range: '≥ 30.0' }
  ];

  return (
    <div
      className={`p-6 rounded-2xl border flex flex-col items-center justify-center transition-all duration-300 ${
        isDark ? 'glass-panel-dark' : 'glass-panel-light'
      }`}
    >
      <h2 className={`text-lg font-bold self-start mb-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
        BMI Status Meter
      </h2>
      <p className={`text-xs self-start mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        Live visualization of your Body Mass Index zone
      </p>

      {/* SVG Semi-Circular Gauge */}
      <div className="relative w-64 h-36 flex items-center justify-center">
        <svg viewBox="0 0 200 110" className="w-full h-full">
          {/* Base Gauge Paths (Arc Radius = 80, Center = 100, 95) */}
          
          {/* Underweight Segment (Blue) */}
          <circle
            cx="100"
            cy="95"
            r="75"
            fill="transparent"
            stroke={isDark ? '#1e293b' : '#e2e8f0'}
            strokeWidth="12"
            strokeDasharray="235.6 471.2"
            strokeDashoffset="235.6"
            transform="rotate(180, 100, 95)"
            strokeLinecap="round"
          />
          
          {/* Colored Segments */}
          {/* Blue - Underweight (15 to 18.5) -> Fraction = 3.5/25 = 14% -> Circumference arc = 235.6px * 0.14 = 33.0px */}
          <circle
            cx="100"
            cy="95"
            r="75"
            fill="transparent"
            stroke="#3b82f6"
            strokeWidth="12"
            strokeDasharray="33.0 471.2"
            strokeDashoffset="235.6"
            transform="rotate(180, 100, 95)"
          />

          {/* Green - Normal (18.5 to 25) -> Fraction = 6.5/25 = 26% -> Arc = 235.6px * 0.26 = 61.3px */}
          <circle
            cx="100"
            cy="95"
            r="75"
            fill="transparent"
            stroke="#10b981"
            strokeWidth="12"
            strokeDasharray="61.3 471.2"
            strokeDashoffset="202.6"
            transform="rotate(180, 100, 95)"
          />

          {/* Orange - Overweight (25 to 30) -> Fraction = 5.0/25 = 20% -> Arc = 235.6px * 0.20 = 47.1px */}
          <circle
            cx="100"
            cy="95"
            r="75"
            fill="transparent"
            stroke="#f59e0b"
            strokeWidth="12"
            strokeDasharray="47.1 471.2"
            strokeDashoffset="141.3"
            transform="rotate(180, 100, 95)"
          />

          {/* Red - Obese (30 to 40) -> Fraction = 10/25 = 40% -> Arc = 235.6px * 0.40 = 94.2px */}
          <circle
            cx="100"
            cy="95"
            r="75"
            fill="transparent"
            stroke="#ef4444"
            strokeWidth="12"
            strokeDasharray="94.2 471.2"
            strokeDashoffset="94.2"
            transform="rotate(180, 100, 95)"
            strokeLinecap="round"
          />

          {/* Needle Pointer */}
          <g
            className="gauge-needle"
            style={{ transform: `rotate(${needleRotation}deg)`, transformOrigin: '100px 95px' }}
          >
            {/* Pointer stick */}
            <line
              x1="100"
              y1="95"
              x2="100"
              y2="28"
              stroke={isDark ? '#e2e8f0' : '#1e293b'}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Needle center cap pin */}
            <circle cx="100" cy="95" r="7" fill={isDark ? '#f8fafc' : '#0f172a'} />
            <circle cx="100" cy="95" r="3" fill="#a855f7" />
          </g>
        </svg>

        {/* Floating Digital BMI Display */}
        <div className="absolute bottom-1 text-center">
          <motion.p
            key={bmiValue}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-3xl font-extrabold tracking-tight ${
              currentResult ? 'text-purple-500' : 'text-slate-400'
            }`}
          >
            {currentResult ? currentResult.bmi : '--.-'}
          </motion.p>
          <p className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            BMI SCORE
          </p>
        </div>
      </div>

      {/* Category Labels Indicators */}
      <div className="w-full grid grid-cols-4 gap-1 text-center mt-3 text-[10px] font-semibold">
        {categoriesConfig.map((cfg) => {
          const isActive = category && category.name.toLowerCase().includes(cfg.name.toLowerCase().substring(0, 5));
          return (
            <div key={cfg.name} className="flex flex-col items-center">
              <span className={`w-2.5 h-2.5 rounded-full ${cfg.color} mb-1 ${
                isActive ? 'ring-4 ring-purple-500/30 scale-125' : 'opacity-60'
              }`} />
              <span className={isActive ? `${cfg.text} font-bold text-[11px]` : 'text-slate-400'}>
                {cfg.name}
              </span>
              <span className="text-[9px] text-slate-500 font-medium">{cfg.range}</span>
            </div>
          );
        })}
      </div>

      {/* Horizontal Status Bar */}
      {currentResult && (
        <div className="w-full mt-6 bg-slate-500/10 h-3 rounded-full overflow-hidden relative border border-slate-500/10">
          <div className="w-full h-full flex">
            <div className="w-[14%] bg-blue-500" />
            <div className="w-[26%] bg-green-500" />
            <div className="w-[20%] bg-orange-500" />
            <div className="w-[40%] bg-red-500" />
          </div>
          {/* Arrow Indicator positioning */}
          <motion.div
            className="absolute top-0 bottom-0 w-1 bg-white border border-slate-800 shadow-md flex justify-center items-center"
            style={{ left: `${percent * 100}%` }}
            initial={{ left: '0%' }}
            animate={{ left: `${percent * 100}%` }}
            transition={{ type: 'spring', stiffness: 80 }}
          />
        </div>
      )}
    </div>
  );
}
