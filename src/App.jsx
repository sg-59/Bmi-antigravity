import { BMIProvider } from './context/BMIContext';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <BMIProvider>
      <Dashboard />
    </BMIProvider>
  );
}

export default App;
