import { useBMI } from '../context/BMIContext';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Area, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { TrendingUp, BarChart2 } from 'lucide-react';

// Tooltip UI component matching glassmorphism
const CustomTooltip = ({ active, payload, isDark }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className={`p-3 rounded-xl border text-[11px] font-medium shadow-md ${
        isDark ? 'glass-panel-dark text-slate-200' : 'glass-panel-light text-slate-700'
      }`}>
        <p className="font-bold border-b border-slate-500/20 pb-1 mb-1.5">{data.date}</p>
        <p className="flex items-center justify-between gap-4">
          <span className="text-purple-400 font-semibold">BMI:</span>
          <span>{data.bmi} ({data.category})</span>
        </p>
        <p className="flex items-center justify-between gap-4">
          <span className="text-emerald-400 font-semibold">Weight:</span>
          <span>{data.weight} kg</span>
        </p>
        <p className="flex items-center justify-between gap-4">
          <span className="text-slate-400">Height:</span>
          <span>{data.height} cm</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function BMIHistoryChart() {
  const { state } = useBMI();
  const isDark = state.theme === 'dark';
  const rawHistory = state.history || [];

  // Filter and reverse the history to show in chronological order (left to right)
  const chartData = [...rawHistory]
    .slice(0, 7) // Show last 7 records for layout spacing
    .reverse()
    .map(record => ({
      ...record,
      // Format date for labels
      displayDate: record.date.substring(0, 5) 
    }));

  if (chartData.length === 0) {
    return (
      <div
        className={`p-6 rounded-2xl border text-center flex flex-col items-center justify-center min-h-[300px] transition-all duration-300 ${
          isDark ? 'glass-panel-dark' : 'glass-panel-light'
        }`}
      >
        <div className={`p-4 rounded-full mb-3 ${isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-400'}`}>
          <BarChart2 className="w-10 h-10 text-purple-400" />
        </div>
        <h3 className={`text-base font-bold mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          No Analytics Data Yet
        </h3>
        <p className={`text-xs max-w-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Save multiple BMI calculations. Your progress charts tracking weight fluctuations and BMI trends will populate here.
        </p>
      </div>
    );
  }


  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
  const labelColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <div
      className={`p-6 rounded-2xl border transition-all duration-300 ${
        isDark ? 'glass-panel-dark' : 'glass-panel-light'
      }`}
    >
      <div className="flex items-center gap-2 mb-6">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
          <TrendingUp className="w-5 h-5" />
        </div>
        <div>
          <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
            BMI & Weight Progress
          </h2>
          <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Fluctuation trends from your last {chartData.length} records
          </p>
        </div>
      </div>

      <div className="w-full h-64 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 10, right: -5, left: -25, bottom: 0 }}
          >
            <defs>
              <linearGradient id="bmiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            
            <XAxis 
              dataKey="displayDate" 
              tick={{ fill: labelColor, fontSize: 10, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
            />
            
            {/* Left YAxis - BMI */}
            <YAxis 
              yAxisId="left"
              domain={[10, 45]}
              tick={{ fill: labelColor, fontSize: 10, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
            />

            {/* Right YAxis - Weight */}
            <YAxis 
              yAxisId="right"
              orientation="right"
              domain={['auto', 'auto']}
              tick={{ fill: labelColor, fontSize: 10, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip content={<CustomTooltip isDark={isDark} />} />
            
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconType="circle"
              wrapperStyle={{ fontSize: '11px', fontWeight: 600, paddingBottom: '10px' }}
            />

            {/* BMI Area mapping */}
            <Area
              yAxisId="left"
              name="BMI Index"
              type="monotone"
              dataKey="bmi"
              stroke="#a855f7"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#bmiGradient)"
            />

            {/* Weight Line mapping */}
            <Line
              yAxisId="right"
              name="Weight (kg)"
              type="monotone"
              dataKey="weight"
              stroke="#10b981"
              strokeWidth={2.5}
              dot={{ r: 4, strokeWidth: 1.5, fill: isDark ? '#1e293b' : '#fff' }}
              activeDot={{ r: 6 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
