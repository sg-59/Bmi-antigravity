import { useBMI } from '../context/BMIContext';
import { getBMICategory } from '../utils/bmiCalculator';
import { generateBMIReportPDF } from '../utils/pdfGenerator';
import { 
  Heart, 
  Utensils, 
  Dumbbell, 
  ShieldAlert, 
  Sparkles, 
  FileText 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PrecautionCard() {
  const { state } = useBMI();
  const isDark = state.theme === 'dark';
  const currentResult = state.currentResult;

  if (!currentResult) {
    return (
      <div
        className={`p-8 rounded-2xl border text-center flex flex-col items-center justify-center min-h-[300px] transition-all duration-300 ${
          isDark ? 'glass-panel-dark' : 'glass-panel-light'
        }`}
      >
        <div className={`p-4 rounded-full mb-4 ${isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-400'}`}>
          <Heart className="w-10 h-10 animate-pulse text-purple-400" />
        </div>
        <h3 className={`text-base font-bold mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          Awaiting Calculation
        </h3>
        <p className={`text-xs max-w-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Fill in your height, weight, age, and gender above. Your customized health dashboard and recommendations will generate instantly here.
        </p>
      </div>
    );
  }

  const categoryData = getBMICategory(currentResult.bmi);
  if (!categoryData) return null;

  const { name, advice, colorHex, colorClass } = categoryData;
  const isObese = name === 'Obese';
  const isRisk = name === 'Obese' || name === 'Overweight' || name === 'Underweight';

  // Recommendation Panels
  const advicePanels = [
    {
      title: 'Nutritional Guidelines',
      icon: <Utensils className="w-5 h-5" />,
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      items: advice.diet
    },
    {
      title: 'Physical Activity & Workouts',
      icon: <Dumbbell className="w-5 h-5" />,
      color: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
      items: advice.exercise
    },
    {
      title: 'Potential Health Risks',
      icon: <ShieldAlert className="w-5 h-5" />,
      color: isObese
        ? 'text-red-500 bg-red-500/10 border-red-500/20'
        : 'text-rose-500 bg-rose-500/10 border-rose-500/20',
      items: advice.risks
    },
    {
      title: 'Lifestyle Enhancements',
      icon: <Sparkles className="w-5 h-5" />,
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
      items: advice.lifestyle
    }
  ];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={name}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.3 }}
        className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col gap-6 h-full ${
          isDark ? 'glass-panel-dark' : 'glass-panel-light'
        }`}
      >
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${colorClass} mb-2`}>
              Category: {name}
            </span>
            <h2 className={`text-xl font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
              Personal Health Guidelines
            </h2>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Tailored medical and body composition advice based on your current profile
            </p>
          </div>

          <button
            onClick={() => generateBMIReportPDF(currentResult)}
            className="flex items-center justify-center gap-1.5 self-start sm:self-center px-4 py-2 text-xs font-bold bg-purple-600 text-white rounded-xl shadow-md shadow-purple-600/20 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer border border-purple-500"
          >
            <FileText className="w-4 h-4" />
            Export Report (PDF)
          </button>
        </div>

        {/* 2x2 Grid of Precautions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
          {advicePanels.map((panel, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border flex flex-col gap-3 ${
                isDark ? 'bg-slate-900/40 border-slate-800/80' : 'bg-slate-50/50 border-slate-200/50'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg border ${panel.color}`}>
                  {panel.icon}
                </div>
                <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {panel.title}
                </h3>
              </div>

              <ul className="space-y-1.5 list-none pl-0 flex-grow">
                {panel.items.map((item, itemIdx) => (
                  <li
                    key={itemIdx}
                    className={`text-[11px] leading-relaxed relative pl-3.5 ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {/* Bullet marker */}
                    <span
                      className="absolute left-0 top-[6px] w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: colorHex }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Warning Banner for Out of Normal Categories */}
        {isRisk && (
          <div className={`p-3 rounded-xl border flex items-start gap-2.5 text-left ${
            name === 'Obese'
              ? 'bg-red-500/10 border-red-500/20 text-red-500'
              : 'bg-orange-500/10 border-orange-500/20 text-orange-500'
          }`}>
            <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div className="text-[10px] leading-relaxed">
              <span className="font-bold">Medical Consideration:</span> A BMI outside the normal range is a screening metric. We recommend discussing this result with a doctor or certified healthcare practitioner to assess clinical health parameters like cardiovascular risk, muscle mass distributions, and blood levels.
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
