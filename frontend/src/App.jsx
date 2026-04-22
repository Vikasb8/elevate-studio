import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import BootScreen from './components/BootScreen';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import { useState, useCallback } from 'react';
import ParticleBackground from './components/ParticleBackground';

function App() {
  const [booted, setBooted] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  return (
    <ThemeProvider>
      {!booted && <BootScreen onComplete={handleBootComplete} />}
      {booted && (
        <Router>
          <ParticleBackground />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </Router>
      )}
    </ThemeProvider>
  );
}

export default App;
