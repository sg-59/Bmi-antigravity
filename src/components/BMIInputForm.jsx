import { useState, useEffect } from 'react';
import { useBMI } from '../context/BMIContext';
import { 
  calculateBMIVal, 
  getBMICategory, 
  convertFeetInchesToCm, 
  validateInputs 
} from '../utils/bmiCalculator';
import { Activity, AlertCircle, Save } from 'lucide-react';

export default function BMIInputForm() {
  const { state, addRecord, setCurrentResult } = useBMI();
  const isDark = state.theme === 'dark';

  // Form State
  const [gender, setGender] = useState('Male');
  const [age, setAge] = useState('25');
  const [weight, setWeight] = useState('70');
  const [heightUnit, setHeightUnit] = useState('cm'); // 'cm' | 'ft'
  const [height, setHeight] = useState('175');
  const [feet, setFeet] = useState('5');
  const [inches, setInches] = useState('9');
  
  // Validation State
  const [errors, setErrors] = useState({});
  const [isSaved, setIsSaved] = useState(false);

  // Instant calculation effect
  useEffect(() => {
    // Determine the height in cm first
    const heightCm = heightUnit === 'cm'
      ? Number(height)
      : convertFeetInchesToCm(feet, inches);

    const weightKg = Number(weight);
    
    // Check validation rules silently for instant calculation
    const validation = validateInputs({
      weight,
      height,
      heightUnit,
      age,
      feet,
      inches,
      gender
    });

    if (validation.isValid) {
      const heightM = heightCm / 100;
      const bmi = calculateBMIVal(weightKg, heightM);
      const categoryData = getBMICategory(bmi);

      if (bmi > 0 && categoryData) {
        setCurrentResult({
          bmi,
          categoryName: categoryData.name,
          categoryColor: categoryData.colorHex,
          height: heightCm,
          weight: weightKg,
          age: Number(age),
          gender,
          date: new Date().toLocaleDateString()
        });
      }
    } else {
      // Clear current result if input is invalid
      setCurrentResult(null);
    }
  }, [gender, age, weight, heightUnit, height, feet, inches, setCurrentResult]);

  // Handle Save Record
  const handleSaveRecord = (e) => {
    e.preventDefault();

    const heightCm = heightUnit === 'cm'
      ? Number(height)
      : convertFeetInchesToCm(feet, inches);

    const weightKg = Number(weight);
    const ageNum = Number(age);

    const validation = validateInputs({
      weight,
      height,
      heightUnit,
      age,
      feet,
      inches,
      gender
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const heightM = heightCm / 100;
    const bmi = calculateBMIVal(weightKg, heightM);
    const categoryData = getBMICategory(bmi);

    const newRecord = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      height: heightCm,
      weight: weightKg,
      age: ageNum,
      gender,
      bmi,
      category: categoryData.name
    };

    addRecord(newRecord);
    
    // Show success feedback
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
    setErrors({});
  };

  const inputClass = isDark ? 'glass-input-dark' : 'glass-input-light';
  const labelClass = `block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
    isDark ? 'text-slate-400' : 'text-slate-500'
  }`;

  return (
    <div
      className={`p-6 rounded-2xl border transition-all duration-300 ${
        isDark ? 'glass-panel-dark' : 'glass-panel-light'
      }`}
    >
      <div className="flex items-center gap-2 mb-6">
        <div className={`p-2 rounded-xl ${isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
          <Activity className="w-5 h-5" />
        </div>
        <div>
          <h2 className={`text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
            Body Measurements
          </h2>
          <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Enter your details for instant BMI computation
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveRecord} className="space-y-4">
        {/* Gender Selection */}
        <div>
          <span className={labelClass}>Gender</span>
          <div className="grid grid-cols-3 gap-2">
            {['Male', 'Female', 'Other'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setGender(item)}
                className={`py-2 px-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                  gender === item
                    ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-600/20'
                    : isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          {errors.gender && (
            <p className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
              <AlertCircle className="w-3 h-3" /> {errors.gender}
            </p>
          )}
        </div>

        {/* Age and Weight Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Age Input */}
          <div>
            <label htmlFor="age-input" className={labelClass}>Age (years)</label>
            <input
              id="age-input"
              type="number"
              min="2"
              max="120"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 25"
              className={`w-full py-2 px-3.5 rounded-xl border text-sm font-medium ${inputClass}`}
            />
            {errors.age && (
              <p className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
                <AlertCircle className="w-3 h-3" /> {errors.age}
              </p>
            )}
          </div>

          {/* Weight Input */}
          <div>
            <label htmlFor="weight-input" className={labelClass}>Weight (kg)</label>
            <input
              id="weight-input"
              type="number"
              step="0.1"
              min="10"
              max="500"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 70"
              className={`w-full py-2 px-3.5 rounded-xl border text-sm font-medium ${inputClass}`}
            />
            {errors.weight && (
              <p className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
                <AlertCircle className="w-3 h-3" /> {errors.weight}
              </p>
            )}
          </div>
        </div>

        {/* Height Input Section */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className={labelClass}>Height</label>
            <div className="flex bg-purple-500/10 p-0.5 rounded-lg border border-purple-500/20">
              <button
                type="button"
                onClick={() => setHeightUnit('cm')}
                className={`py-0.5 px-2 rounded-md text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all ${
                  heightUnit === 'cm'
                    ? 'bg-purple-600 text-white'
                    : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Metric (cm)
              </button>
              <button
                type="button"
                onClick={() => setHeightUnit('ft')}
                className={`py-0.5 px-2 rounded-md text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all ${
                  heightUnit === 'ft'
                    ? 'bg-purple-600 text-white'
                    : isDark
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Imperial (ft/in)
              </button>
            </div>
          </div>

          {heightUnit === 'cm' ? (
            <div>
              <input
                id="height-cm"
                type="number"
                min="50"
                max="300"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g. 175"
                className={`w-full py-2 px-3.5 rounded-xl border text-sm font-medium ${inputClass}`}
              />
              {errors.height && (
                <p className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
                  <AlertCircle className="w-3 h-3" /> {errors.height}
                </p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <input
                  id="height-ft"
                  type="number"
                  min="1"
                  max="9"
                  value={feet}
                  onChange={(e) => setFeet(e.target.value)}
                  placeholder="Ft"
                  className={`w-full py-2 px-3.5 rounded-xl border text-sm font-medium ${inputClass}`}
                />
                {errors.feet && (
                  <p className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
                    <AlertCircle className="w-3 h-3" /> {errors.feet}
                  </p>
                )}
              </div>
              <div>
                <input
                  id="height-in"
                  type="number"
                  min="0"
                  max="11"
                  value={inches}
                  onChange={(e) => setInches(e.target.value)}
                  placeholder="In"
                  className={`w-full py-2 px-3.5 rounded-xl border text-sm font-medium ${inputClass}`}
                />
                {errors.inches && (
                  <p className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
                    <AlertCircle className="w-3 h-3" /> {errors.inches}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Submit Action */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 mt-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-purple-600/30 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {isSaved ? 'Calculation Saved!' : 'Save BMI Record'}
        </button>
      </form>
    </div>
  );
}
