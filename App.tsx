
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import PublicationCarousel from './components/PublicationCarousel';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Toggle theme function
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Create MUI theme based on our subtle red requirement
  const muiTheme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: darkMode ? '#e11d48' : '#be123c', // Subtle rose-600/700
      },
      secondary: {
        main: darkMode ? '#f43f5e' : '#9f1239', // Rose-500/800
      },
      background: {
        default: darkMode ? '#18181b' : '#ffffff', // zinc-900 for dark mode
        paper: darkMode ? '#27272a' : '#f8fafc',
      },
    },
    typography: {
      fontFamily: '"Inter", sans-serif',
    },
  });

  // Apply dark mode class to HTML body for Tailwind
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <ThemeProvider theme={muiTheme}>
      <Router>
        <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-zinc-900 text-zinc-100' : 'bg-white text-zinc-900'}`}>
          <Navbar darkMode={darkMode} onToggleTheme={toggleTheme} />
          <main>
            <Hero darkMode={darkMode} />
            <About darkMode={darkMode} />
            <Services darkMode={darkMode} />
            <PublicationCarousel darkMode={darkMode} />
            <Testimonials darkMode={darkMode} />
            <Contact darkMode={darkMode} />
          </main>
          <Footer darkMode={darkMode} />
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;
