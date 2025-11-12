import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Portfolio from './components/Portfolio';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-[#0a0e1a] min-h-screen transition-colors duration-200">
        {/* Navbar */}
        <Navbar 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          toggleSidebar={() => {}} // empty since sidebar is removed
        />

        {/* Main content: only Portfolio */}
        <main className="flex-1 p-4 md:p-6 pt-24">
          <Portfolio />
        </main>
      </div>
    </div>
  );
}

export default App;
