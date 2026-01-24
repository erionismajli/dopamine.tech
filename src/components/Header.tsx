import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Moon, Sun, Globe } from 'lucide-react';
import { DopamineLogoBlue } from './DopamineLogoBlue';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/services', label: t('nav.services') },
    { path: '/about', label: t('nav.about') },
    { path: '/contact', label: t('nav.contact') }
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? isDark 
            ? 'bg-slate-900/95 backdrop-blur-md shadow-md' 
            : 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
            >
              <DopamineLogoBlue size={40} variant={isDark ? 'light' : 'default'} />
            </motion.div>
            <span className={`text-2xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Dopamine</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex justify-center items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative transition-colors ${
                  isDark 
                    ? 'text-slate-300 hover:text-blue-400' 
                    : 'text-slate-600 hover:text-blue-1000'
                } ${
                  location.pathname === item.path 
                    ? isDark ? 'text-blue-400' : 'text-blue-600' 
                    : ''
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <motion.div
                    className={`absolute -bottom-1 left-0 right-0 h-0.5 ${isDark ? 'bg-blue-400' : 'bg-blue-600'}`}
                    layoutId="activeNav"
                  />
                )}
              </Link>
            ))}
            
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${
                isDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isDark ? (
                <Sun size={20} className="text-yellow-400" />
              ) : (
                <Moon size={20} className="text-slate-600" />
              )}
            </motion.button>

            {/* Language Toggle */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
              <button
                onClick={() => setLanguage('sq')}
                className={`px-3 py-1 rounded text-sm transition-all ${
                  language === 'sq'
                    ? 'bg-blue-600 text-white'
                    : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                SQ
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded text-sm transition-all ${
                  language === 'en'
                    ? 'bg-blue-600 text-white'
                    : isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>

            <Link to="/contact">
              <motion.button
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t('nav.getStarted')}
              </motion.button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 ${isDark ? 'text-white' : 'text-slate-900'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className={`md:hidden border-t ${
              isDark 
                ? 'bg-slate-900 border-slate-800' 
                : 'bg-white border-slate-200'
            }`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <nav className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block py-2 transition-colors ${
                    isDark 
                      ? 'text-slate-300 hover:text-blue-400' 
                      : 'text-slate-600 hover:text-blue-600'
                  } ${
                    location.pathname === item.path 
                      ? isDark ? 'text-blue-400' : 'text-blue-600' 
                      : ''
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button
                  onClick={toggleTheme}
                  className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                    isDark ? 'hover:bg-slate-800' : 'hover:bg-slate-100'
                  }`}
                >
                  {isDark ? (
                    <>
                      <Sun size={20} className="text-yellow-400" />
                      <span className="text-sm text-slate-300">Light</span>
                    </>
                  ) : (
                    <>
                      <Moon size={20} className="text-slate-600" />
                      <span className="text-sm text-slate-600">Dark</span>
                    </>
                  )}
                </button>
                
                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                  <button
                    onClick={() => setLanguage('sq')}
                    className={`px-3 py-1 rounded text-sm transition-all ${
                      language === 'sq'
                        ? 'bg-blue-600 text-white'
                        : isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    SQ
                  </button>
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded text-sm transition-all ${
                      language === 'en'
                        ? 'bg-blue-600 text-white'
                        : isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  {t('nav.getStarted')}
                </button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}