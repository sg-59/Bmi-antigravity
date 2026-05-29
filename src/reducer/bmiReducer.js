import { saveState } from '../utils/localStorage';

// Initial state structure
export const initialState = {
  history: [], // [{ id, date, weight, height, age, gender, bmi, category }]
  theme: 'dark', // 'dark' | 'light'
  filter: 'All', // 'All' | 'Underweight' | 'Normal Weight' | 'Overweight' | 'Obese'
  currentResult: null // { bmi, categoryVal, height, weight, age, gender }
};

export const ACTIONS = {
  LOAD_INITIAL_STATE: 'LOAD_INITIAL_STATE',
  ADD_RECORD: 'ADD_RECORD',
  DELETE_RECORD: 'DELETE_RECORD',
  CLEAR_HISTORY: 'CLEAR_HISTORY',
  TOGGLE_THEME: 'TOGGLE_THEME',
  SET_FILTER: 'SET_FILTER',
  SET_CURRENT_RESULT: 'SET_CURRENT_RESULT'
};

export const bmiReducer = (state, action) => {
  let newState;
  switch (action.type) {
    case ACTIONS.LOAD_INITIAL_STATE:
      return {
        ...state,
        ...action.payload
      };

    case ACTIONS.ADD_RECORD:
      newState = {
        ...state,
        history: [action.payload, ...state.history],
        currentResult: action.payload // Auto set current result to latest calculation
      };
      saveState('bmi_history', newState.history);
      return newState;

    case ACTIONS.DELETE_RECORD:
      newState = {
        ...state,
        history: state.history.filter(record => record.id !== action.payload)
      };
      saveState('bmi_history', newState.history);
      return newState;

    case ACTIONS.CLEAR_HISTORY:
      newState = {
        ...state,
        history: []
      };
      saveState('bmi_history', []);
      return newState;

    case ACTIONS.TOGGLE_THEME: {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      newState = {
        ...state,
        theme: nextTheme
      };
      saveState('bmi_theme', nextTheme);
      // Update HTML class list for Tailwind dark mode
      if (nextTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return newState;
    }

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload
      };

    case ACTIONS.SET_CURRENT_RESULT:
      return {
        ...state,
        currentResult: action.payload
      };

    default:
      return state;
  }
};
