import { createContext, useContext, useReducer, useEffect, useCallback, useMemo } from 'react';
import { bmiReducer, initialState, ACTIONS } from '../reducer/bmiReducer';
import { loadState } from '../utils/localStorage';

const BMIContext = createContext(null);

export const BMIProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bmiReducer, initialState);

  // Load state from local storage on mount
  useEffect(() => {
    const savedHistory = loadState('bmi_history', []);
    const savedTheme = loadState('bmi_theme', 'dark');
    
    dispatch({
      type: ACTIONS.LOAD_INITIAL_STATE,
      payload: {
        history: savedHistory,
        theme: savedTheme
      }
    });

    // Apply the loaded theme class to the document element
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Helper actions
  const addRecord = useCallback((record) => {
    dispatch({ type: ACTIONS.ADD_RECORD, payload: record });
  }, []);

  const deleteRecord = useCallback((id) => {
    dispatch({ type: ACTIONS.DELETE_RECORD, payload: id });
  }, []);

  const clearHistory = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_HISTORY });
  }, []);

  const toggleTheme = useCallback(() => {
    dispatch({ type: ACTIONS.TOGGLE_THEME });
  }, []);

  const setFilter = useCallback((filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter });
  }, []);

  const setCurrentResult = useCallback((result) => {
    dispatch({ type: ACTIONS.SET_CURRENT_RESULT, payload: result });
  }, []);

  const contextValue = useMemo(() => ({
    state,
    addRecord,
    deleteRecord,
    clearHistory,
    toggleTheme,
    setFilter,
    setCurrentResult
  }), [state, addRecord, deleteRecord, clearHistory, toggleTheme, setFilter, setCurrentResult]);

  return (
    <BMIContext.Provider value={contextValue}>
      {children}
    </BMIContext.Provider>
  );
};

// Custom Hook to consume BMI context
// eslint-disable-next-line react-refresh/only-export-components
export const useBMI = () => {
  const context = useContext(BMIContext);
  if (!context) {
    throw new Error('useBMI must be used within a BMIProvider');
  }
  return context;
};
