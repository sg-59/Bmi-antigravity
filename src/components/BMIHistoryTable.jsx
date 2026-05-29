import { useBMI } from '../context/BMIContext';
import { convertCmToFeetInches } from '../utils/bmiCalculator';
import { generateBMIReportPDF } from '../utils/pdfGenerator';
import { Trash2, Download, Table, XCircle, Trash } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

export default function BMIHistoryTable() {
  const { state, deleteRecord, clearHistory, setFilter } = useBMI();
  const isDark = state.theme === 'dark';
  const { history, filter } = state;

  // Filter history records
  const filteredHistory = history.filter((record) => {
    if (filter === 'All') return true;
    return record.category.toLowerCase() === filter.toLowerCase();
  });

  const getCategoryBadgeClass = (category) => {
    const cat = category.toLowerCase();
    if (cat.includes('underweight')) return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    if (cat.includes('normal')) return 'text-green-500 bg-green-500/10 border-green-500/20';
    if (cat.includes('overweight')) return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
    return 'text-red-500 bg-red-500/10 border-red-500/20'; // Obese
  };

  const headerCellClass = `py-3 px-4 text-left text-xs font-bold uppercase tracking-wider ${
    isDark ? 'text-slate-400 border-slate-800' : 'text-slate-500 border-slate-200'
  } border-b`;

  const bodyCellClass = `py-3 px-4 text-xs font-medium ${
    isDark ? 'text-slate-300 border-slate-800/60' : 'text-slate-600 border-slate-100'
  } border-b`;

  return (
    <div
      className={`p-6 rounded-2xl border transition-all duration-300 ${
        isDark ? 'glass-panel-dark' : 'glass-panel-light'
      }`}
    >
      {/* Header and Filter Control */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl ${isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
            <Table className="w-5 h-5" />
          </div>
          <div>
            <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
              History Log
            </h2>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Review and manage your previous calculation logs ({filteredHistory.length} listed)
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Category Filter Dropdown */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={`py-1.5 px-3 rounded-xl border text-xs font-bold cursor-pointer outline-none transition-all ${
              isDark 
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {['All', 'Underweight', 'Normal', 'Overweight', 'Obese'].map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Classes' : cat}
              </option>
            ))}
          </select>

          {/* Clear History Button */}
          {history.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to delete all historical logs? This cannot be undone.')) {
                  clearHistory();
                }
              }}
              className="flex items-center gap-1 py-1.5 px-3 rounded-xl border border-red-500/20 text-red-500 bg-red-500/5 hover:bg-red-500/10 active:scale-[0.97] transition-all text-xs font-bold cursor-pointer"
            >
              <Trash className="w-3.5 h-3.5" />
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* History Data Table */}
      {filteredHistory.length === 0 ? (
        <div className="text-center py-10 flex flex-col items-center justify-center">
          <XCircle className={`w-8 h-8 mb-2 ${isDark ? 'text-slate-700' : 'text-slate-300'}`} />
          <p className={`text-sm font-semibold ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            No matching records found.
          </p>
        </div>
      ) : (
        <div className="w-full overflow-x-auto custom-scrollbar border rounded-xl border-slate-500/10">
          <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
            <table className="w-full border-collapse">
              <thead>
                <tr className={isDark ? 'bg-slate-950/40' : 'bg-slate-50/50'}>
                  <th className={headerCellClass}>Date</th>
                  <th className={headerCellClass}>Gender & Age</th>
                  <th className={headerCellClass}>Height</th>
                  <th className={headerCellClass}>Weight</th>
                  <th className={headerCellClass}>BMI</th>
                  <th className={headerCellClass}>Classification</th>
                  <th className={`${headerCellClass} text-center`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {filteredHistory.map((record) => {
                    const { feet, inches } = convertCmToFeetInches(record.height);
                    return (
                      <tr
                        key={record.id}
                        className={`transition-colors ${
                          isDark ? 'hover:bg-slate-800/30' : 'hover:bg-slate-50/50'
                        }`}
                      >
                        <td className={bodyCellClass}>{record.date}</td>
                        <td className={bodyCellClass}>
                          {record.gender}, {record.age}y
                        </td>
                        <td className={bodyCellClass}>
                          {record.height} cm ({feet}'{inches}")
                        </td>
                        <td className={bodyCellClass}>{record.weight} kg</td>
                        <td className={`${bodyCellClass} font-bold text-purple-500`}>
                          {record.bmi}
                        </td>
                        <td className={bodyCellClass}>
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getCategoryBadgeClass(record.category)}`}>
                            {record.category}
                          </span>
                        </td>
                        <td className={`${bodyCellClass} text-center`}>
                          <div className="flex justify-center items-center gap-1.5">
                            {/* Download pdf report button */}
                            <button
                              onClick={() => generateBMIReportPDF(record)}
                              title="Download Health Report PDF"
                              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                isDark
                                  ? 'border-slate-850 hover:bg-slate-700/50 text-slate-400 hover:text-slate-200'
                                  : 'border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-850'
                              }`}
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete single record button */}
                            <button
                              onClick={() => deleteRecord(record.id)}
                              title="Delete Record"
                              className={`p-1.5 rounded-lg border border-red-500/10 transition-all cursor-pointer ${
                                isDark
                                  ? 'hover:bg-red-500/10 text-red-400'
                                  : 'hover:bg-red-500/5 text-red-500'
                              }`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
