
import React from 'react';
import { Menu, X, Sun, Moon, BookOpen } from 'lucide-react';
import { Button, IconButton } from '@mui/material';

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, onToggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Publications', href: '#publications' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/90 border-zinc-200'} border-b backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <BookOpen className={darkMode ? 'text-rose-500' : 'text-rose-700'} size={28} />
            <span className={`text-xl font-bold serif-font ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
              Agni IT Solutions
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-rose-600 ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}
              >
                {link.name}
              </a>
            ))}
            <IconButton onClick={onToggleTheme} color="inherit" size="small">
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-zinc-600" />}
            </IconButton>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <IconButton onClick={onToggleTheme} color="inherit" size="small">
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-zinc-600" />}
            </IconButton>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md ${darkMode ? 'text-zinc-300 hover:bg-zinc-800' : 'text-zinc-600 hover:bg-zinc-100'}`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen ? (
        <div className={`md:hidden p-4 border-t ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`text-base font-medium transition-colors hover:text-rose-600 ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  );
};

export default Navbar;
