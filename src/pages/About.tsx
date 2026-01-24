import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Award, Users, Linkedin, Mail } from 'lucide-react';
import { GeometricPattern } from '../components/GeometricPattern';
import { Card } from '../components/Card';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function About() {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const values = [
    {
      icon: Target,
      title: t('aboutPage.values.innovation'),
      description: t('aboutPage.values.innovation.desc')
    },
    {
      icon: Award,
      title: t('aboutPage.values.excellence'),
      description: t('aboutPage.values.excellence.desc')
    },
    {
      icon: Users,
      title: t('aboutPage.values.partnership'),
      description: t('aboutPage.values.partnership.desc')
    },
    {
      icon: Eye,
      title: t('aboutPage.values.transparency'),
      description: t('aboutPage.values.transparency.desc')
    }
  ];

  const differentiators = [
    t('aboutPage.setsApart.expertise'),
    t('aboutPage.setsApart.track'),
    t('aboutPage.setsApart.agile'),
    t('aboutPage.setsApart.endToEnd'),
    t('aboutPage.setsApart.support'),
    t('aboutPage.setsApart.certifications')
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-900 text-white overflow-hidden">
        <GeometricPattern variant="hexagon" opacity={0.05} className="text-white" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl mb-6">{t('aboutPage.title')}</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {t('aboutPage.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={`relative py-24 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <GeometricPattern variant="circuit" opacity={0.02} className={isDark ? 'text-slate-800' : 'text-slate-300'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                  <Target className="text-blue-600 dark:text-blue-400" size={32} />
                </div>
                <h2 className={`text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t('aboutPage.mission.title')}
                </h2>
                <p className={`text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {t('aboutPage.mission.description')}
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Card>
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                  <Eye className="text-blue-600 dark:text-blue-400" size={32} />
                </div>
                <h2 className={`text-3xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t('aboutPage.vision.title')}
                </h2>
                <p className={`text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {t('aboutPage.vision.description')}
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className={`relative py-24 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <GeometricPattern variant="diamond" opacity={0.02} className={isDark ? 'text-slate-700' : 'text-slate-400'} />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className={`text-4xl md:text-5xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {t('aboutPage.story.title')}
            </h2>
            <div className={`text-lg space-y-4 text-left ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              <p>{t('aboutPage.story.p1')}</p>
              <p>{t('aboutPage.story.p2')}</p>
              <p>{t('aboutPage.story.p3')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className={`relative py-24 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <GeometricPattern variant="hexagon" opacity={0.02} className={isDark ? 'text-slate-800' : 'text-slate-300'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {t('aboutPage.values.title')}
            </h2>
            <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {t('aboutPage.values.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <Card>
                    <div className="flex gap-4">
                      <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="text-blue-600 dark:text-blue-400" size={28} />
                      </div>
                      <div>
                        <h3 className={`text-2xl mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{value.title}</h3>
                        <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>{value.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={`relative py-24 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <GeometricPattern variant="circuit" opacity={0.02} className={isDark ? 'text-slate-700' : 'text-slate-400'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {t('aboutPage.leadership.title')}
            </h2>
            <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {t('aboutPage.leadership.subtitle')}
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <span className="text-5xl text-white">EI</span>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className={`text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Erion Ismajli</h3>
                    <p className="text-blue-600 dark:text-blue-400 mb-3">{t('aboutPage.leadership.cto')}</p>
                    <p className={`mb-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {t('aboutPage.leadership.erion.desc')}
                    </p>
                    <div className="flex gap-3 justify-center md:justify-start">
                      <a
                        href="mailto:erion@dopamine.tech"
                        className={`flex items-center gap-2 transition-colors ${
                          isDark 
                            ? 'text-slate-300 hover:text-blue-400' 
                            : 'text-slate-600 hover:text-blue-600'
                        }`}
                      >
                        <Mail size={18} />
                        <span className="text-sm">erion@dopamine.tech</span>
                      </a>
                      <a
                        href="https://linkedin.com/in/erionismajli"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 transition-colors ${
                          isDark 
                            ? 'text-slate-300 hover:text-blue-400' 
                            : 'text-slate-600 hover:text-blue-600'
                        }`}
                      >
                        <Linkedin size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className={`relative py-24 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <GeometricPattern variant="diamond" opacity={0.02} className={isDark ? 'text-slate-800' : 'text-slate-300'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {t('aboutPage.setsApart.title')}
            </h2>
            <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {t('aboutPage.setsApart.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {differentiators.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`flex items-start gap-3 p-6 rounded-xl ${
                  isDark ? 'bg-slate-900' : 'bg-slate-50'
                }`}
              >
                <div className="w-6 h-6 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-900 text-white overflow-hidden">
        <GeometricPattern variant="hexagon" opacity={0.05} className="text-white" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">{t('aboutPage.cta.title')}</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {t('aboutPage.cta.description')}
            </p>
            <motion.a
              href="/contact"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg hover:bg-blue-50 transition-colors shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('aboutPage.cta.button')}
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
