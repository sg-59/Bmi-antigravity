/**
 * Local Storage Persistence Helpers
 */

/**
 * Safely loads state from Local Storage.
 * @param {string} key 
 * @param {*} defaultValue 
 * @returns {*} Loaded state or default value
 */
export const loadState = (key, defaultValue) => {
  try {
    const serializedState = localStorage.getItem(key);
    if (serializedState === null) {
      return defaultValue;
    }
    return JSON.parse(serializedState);
  } catch (error) {
    console.error(`Error loading state for key "${key}":`, error);
    return defaultValue;
  }
};

/**
 * Safely saves state to Local Storage.
 * @param {string} key 
 * @param {*} value 
 */
export const saveState = (key, value) => {
  try {
    const serializedState = JSON.stringify(value);
    localStorage.setItem(key, serializedState);
  } catch (error) {
    console.error(`Error saving state for key "${key}":`, error);
  }
};

/**
 * Removes a key from Local Storage.
 * @param {string} key 
 */
export const removeState = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing key "${key}":`, error);
  }
};
