/**
 * BMI Calculator Utilities
 */

// BMI Categories & Metadata
export const BMI_CATEGORIES = {
  UNDERWEIGHT: {
    name: 'Underweight',
    colorClass: 'text-blue-500 bg-blue-500/10 border-blue-500/30',
    colorHex: '#3b82f6',
    rangeText: '< 18.5',
    min: 0,
    max: 18.49,
    advice: {
      diet: [
        'Increase healthy calorie intake with nutrient-dense foods.',
        'Eat 5-6 smaller meals throughout the day rather than 2-3 large ones.',
        'Incorporate protein-rich foods (eggs, lean meats, fish, beans, nuts).',
        'Add healthy fats to meals (avocados, olive oil, seeds, nut butters).'
      ],
      exercise: [
        'Focus on strength training / resistance exercise to build muscle mass.',
        'Limit excessive cardiovascular training which burns high calories.',
        'Aim for 3-4 strength workouts per week, focusing on major muscle groups.',
        'Allow adequate rest and recovery days for muscle growth.'
      ],
      risks: [
        'Nutritional deficiencies (lack of essential vitamins and minerals).',
        'Weakened immune system, making you more susceptible to infections.',
        'Osteoporosis or bone density loss.',
        'Chronic fatigue and muscle wasting.'
      ],
      lifestyle: [
        'Consult with a registered nutritionist or physician.',
        'Prioritize sleep (7-9 hours) to support muscle recovery and growth.',
        'Avoid drinking water right before meals to prevent premature fullness.',
        'Track daily calorie intake to ensure a slight surplus.'
      ]
    }
  },
  NORMAL: {
    name: 'Normal Weight',
    colorClass: 'text-green-500 bg-green-500/10 border-green-500/30',
    colorHex: '#10b981',
    rangeText: '18.5 – 24.9',
    min: 18.5,
    max: 24.99,
    advice: {
      diet: [
        'Maintain a balanced diet rich in whole grains, lean proteins, fruits, and vegetables.',
        'Stay properly hydrated by drinking at least 2-3 liters of water daily.',
        'Control portion sizes to maintain current energy balance.',
        'Keep intake of added sugars and processed foods to a minimum.'
      ],
      exercise: [
        'Engage in at least 150 minutes of moderate aerobic activity weekly.',
        'Combine cardiovascular exercises (running, swimming, cycling) with strength training.',
        'Aim for at least 2 days of full-body resistance work per week.',
        'Stay active throughout the day (take stairs, stand regularly).'
      ],
      risks: [
        'Low risk of weight-related health conditions.',
        'Note: Health risks can still exist due to genetics, smoking, stress, or poor diet quality.'
      ],
      lifestyle: [
        'Continue regular annual medical health check-ups.',
        'Ensure 7-8 hours of high-quality sleep nightly.',
        'Practice stress management techniques like meditation or yoga.',
        'Track metrics like waist circumference or body fat percentage for a holistic view.'
      ]
    }
  },
  OVERWEIGHT: {
    name: 'Overweight',
    colorClass: 'text-orange-500 bg-orange-500/10 border-orange-500/30',
    colorHex: '#f59e0b',
    rangeText: '25.0 – 29.9',
    min: 25.0,
    max: 29.99,
    advice: {
      diet: [
        'Focus on reducing processed foods, refined sugars, and high-calorie beverages.',
        'Increase intake of high-fiber foods (vegetables, legumes, whole grains) to feel full longer.',
        'Practice mindful eating: eat slowly and pay attention to hunger cues.',
        'Implement a mild calorie deficit (approx. 300-500 kcal below maintenance).'
      ],
      exercise: [
        'Aim for 150-300 minutes of moderate-intensity exercise weekly.',
        'Incorporate structured cardio workouts (brisk walking, cycling, elliptical) to burn calories.',
        'Keep up strength training to preserve muscle mass while losing fat.',
        'Set a daily step goal (e.g., 8,000–10,000 steps).'
      ],
      risks: [
        'Increased risk of developing High Blood Pressure (Hypertension).',
        'Elevated cholesterol levels and cardiovascular strain.',
        'Higher probability of insulin resistance and Type 2 Diabetes.',
        'Joint pain, especially in knees and lower back.'
      ],
      lifestyle: [
        'Log meals and activity levels to identify habits and hidden calories.',
        'Substitute sedentary habits with active leisure activities.',
        'Establish consistent sleep schedules to regulate hunger hormones.',
        'Consult with a fitness coach or nutritionist for a personalized program.'
      ]
    }
  },
  OBESE: {
    name: 'Obese',
    colorClass: 'text-red-500 bg-red-500/10 border-red-500/30',
    colorHex: '#ef4444',
    rangeText: '≥ 30.0',
    min: 30.0,
    max: 100.0,
    advice: {
      diet: [
        'Work with a dietitian to outline a structured, healthy weight reduction plan.',
        'Strictly monitor calorie intake and manage portion sizes.',
        'Emphasize whole foods: vegetables, lean proteins, and complex carbohydrates.',
        'Eliminate sugary drinks, fast food, and highly processed snacks.'
      ],
      exercise: [
        'Start with low-impact exercises (swimming, water aerobics, stationary cycling) to protect joints.',
        'Gradually increase physical activity duration and frequency.',
        'Consult a health professional before starting any high-intensity program.',
        'Combine cardiovascular conditioning with light resistance exercises.'
      ],
      risks: [
        'Significant risk of Coronary Heart Disease and Stroke.',
        'Severe risk of Type 2 Diabetes and metabolic syndrome.',
        'Sleep apnea and respiratory difficulties.',
        'Osteoarthritis and chronic joint degeneration.',
        'Fatty liver disease and gallbladder disease.'
      ],
      lifestyle: [
        'Prioritize a doctor consultation to screen for underlying metabolic or heart issues.',
        'Set realistic weight loss goals (e.g., 5-10% of body weight over 6 months).',
        'Join a support group or engage behavioral counseling to manage emotional eating.',
        'Monitor vital stats regularly (blood pressure, blood sugar, heart rate).'
      ]
    }
  }
};

/**
 * Calculates BMI based on weight in kg and height in meters.
 * @param {number} weightKg - Weight in kilograms
 * @param {number} heightM - Height in meters
 * @returns {number} BMI rounded to one decimal place
 */
export const calculateBMIVal = (weightKg, heightM) => {
  if (!weightKg || !heightM || weightKg <= 0 || heightM <= 0) return 0;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
};

/**
 * Categorizes a BMI value.
 * @param {number} bmi - The BMI value
 * @returns {Object} The category object from BMI_CATEGORIES
 */
export const getBMICategory = (bmi) => {
  if (!bmi || bmi <= 0) return null;
  if (bmi < 18.5) return BMI_CATEGORIES.UNDERWEIGHT;
  if (bmi < 25) return BMI_CATEGORIES.NORMAL;
  if (bmi < 30) return BMI_CATEGORIES.OVERWEIGHT;
  return BMI_CATEGORIES.OBESE;
};

/**
 * Converts height from feet/inches to centimeters.
 * @param {number} feet 
 * @param {number} inches 
 * @returns {number} height in cm rounded to two decimal places
 */
export const convertFeetInchesToCm = (feet, inches) => {
  const totalInches = (Number(feet) || 0) * 12 + (Number(inches) || 0);
  const cm = totalInches * 2.54;
  return Math.round(cm * 100) / 100;
};

/**
 * Converts height from centimeters to feet and inches.
 * @param {number} cm 
 * @returns {Object} { feet, inches }
 */
export const convertCmToFeetInches = (cm) => {
  if (!cm || cm <= 0) return { feet: 0, inches: 0 };
  const totalInches = cm / 2.54;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  // Handle case where inches round up to 12
  if (inches === 12) {
    return { feet: feet + 1, inches: 0 };
  }
  return { feet, inches };
};

/**
 * Validates BMI Calculator Form Inputs.
 * @param {Object} inputs - { weight, height, heightUnit, age, feet, inches }
 * @returns {Object} { isValid, errors }
 */
export const validateInputs = ({ weight, height, heightUnit, age, feet, inches, gender }) => {
  const errors = {};
  
  // Weight validation (kg)
  const weightNum = Number(weight);
  if (!weight || isNaN(weightNum)) {
    errors.weight = 'Weight is required and must be a number';
  } else if (weightNum < 10 || weightNum > 500) {
    errors.weight = 'Weight must be between 10 kg and 500 kg';
  }

  // Height validation
  if (heightUnit === 'cm') {
    const heightNum = Number(height);
    if (!height || isNaN(heightNum)) {
      errors.height = 'Height is required';
    } else if (heightNum < 50 || heightNum > 300) {
      errors.height = 'Height must be between 50 cm and 300 cm';
    }
  } else {
    const feetNum = Number(feet);
    const inchesNum = Number(inches);
    if (!feet || isNaN(feetNum)) {
      errors.feet = 'Feet is required';
    } else if (feetNum < 1 || feetNum > 9) {
      errors.feet = 'Feet must be between 1 and 9';
    }
    if (isNaN(inchesNum) || inchesNum < 0 || inchesNum >= 12) {
      errors.inches = 'Inches must be between 0 and 11';
    }
  }

  // Age validation
  const ageNum = Number(age);
  if (!age || isNaN(ageNum)) {
    errors.age = 'Age is required';
  } else if (ageNum < 2 || ageNum > 120) {
    errors.age = 'Age must be between 2 and 120 years';
  }

  // Gender validation
  if (!gender) {
    errors.gender = 'Gender is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
