import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { DopamineLogoBlue } from './DopamineLogoBlue';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function Footer() {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  return (
    <footer className={`pt-16 pb-8 ${isDark ? 'bg-slate-950 text-slate-300' : 'bg-slate-900 text-slate-300'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <DopamineLogoBlue size={40} variant="light" />
              <span className="text-2xl text-white">Dopamine</span>
            </div>
            <p className="text-slate-400 mb-4">
              {t('footer.description')}
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://linkedin.com/in/erionismajli" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                <Twitter size={20} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">{t('footer.quickLinks')}</h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-slate-400 hover:text-blue-400 transition-colors">
                {t('nav.home')}
              </Link>
              <Link to="/services" className="block text-slate-400 hover:text-blue-400 transition-colors">
                {t('nav.services')}
              </Link>
              <Link to="/about" className="block text-slate-400 hover:text-blue-400 transition-colors">
                {t('nav.about')}
              </Link>
              <Link to="/contact" className="block text-slate-400 hover:text-blue-400 transition-colors">
                {t('nav.contact')}
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white mb-4">{t('footer.services')}</h3>
            <nav className="space-y-2">
              <Link to="/services#development" className="block text-slate-400 hover:text-blue-400 transition-colors">
                {t('services.development.title')}
              </Link>
              <Link to="/services#marketing" className="block text-slate-400 hover:text-blue-400 transition-colors">
                {t('services.marketing.title')}
              </Link>
              <Link to="/services#automation" className="block text-slate-400 hover:text-blue-400 transition-colors">
                {t('services.automation.title')}
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white mb-4">{t('footer.contact')}</h3>
            <div className="space-y-3">
              <a href="mailto:erion@dopamine.tech" className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors">
                <Mail size={16} />
                <span>erion@dopamine.tech</span>
              </a>
              <a href="tel:+15551234567" className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </a>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Prishtinë, Kosovë</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 ${isDark ? 'border-slate-900' : 'border-slate-800'}`}>
          <p className="text-slate-400 text-sm">
            © 2026 Dopamine. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}