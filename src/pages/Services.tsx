import React from 'react';
import { motion } from 'motion/react';
import { Code2, TrendingUp, Zap, Search, Mail, BarChart, Workflow, Bot, Brain, CheckCircle2 } from 'lucide-react';
import { GeometricPattern } from '../components/GeometricPattern';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function Services() {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const developmentServices = [
    t('servicesPage.development.web'),
    t('servicesPage.development.mobile'),
    t('servicesPage.development.custom'),
    t('servicesPage.development.api'),
    t('servicesPage.development.cloud'),
    t('servicesPage.development.consulting')
  ];

  const marketingServices = [
    t('servicesPage.marketing.strategy'),
    t('servicesPage.marketing.seo'),
    t('servicesPage.marketing.social'),
    t('servicesPage.marketing.email'),
    t('servicesPage.marketing.analytics'),
    t('servicesPage.marketing.brand')
  ];

  const automationServices = [
    t('servicesPage.automation.workflow'),
    t('servicesPage.automation.marketing'),
    t('servicesPage.automation.data'),
    t('servicesPage.automation.ai'),
    t('servicesPage.automation.process'),
    t('servicesPage.automation.bot')
  ];

  const technologies = [
    '.NET CORE','ASP.NET', 'Node.js', 'React', 'TypeScript', 'AWS', 'SQL Server',
    'PostgreSQL', 'MongoDB', 'Next.js', 'TailwindCSS', 'Kubernetes'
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
            <h1 className="text-5xl md:text-6xl mb-6">{t('servicesPage.title')}</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {t('servicesPage.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Development Service */}
      <section id="development" className={`relative py-24 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <GeometricPattern variant="circuit" opacity={0.02} className={isDark ? 'text-slate-800' : 'text-slate-300'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Code2 className="text-blue-600 dark:text-blue-400" size={40} />
              </div>
              <h2 className={`text-4xl md:text-5xl mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {t('services.development.title')}
              </h2>
              <p className={`text-lg mb-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {t('servicesPage.development.description')}
              </p>
              <Button size="lg">{t('servicesPage.getQuote')}</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <h3 className={`text-2xl mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t('servicesPage.development.offers')}
                </h3>
                <div className="space-y-4">
                  {developmentServices.map((service, index) => (
                    <motion.div
                      key={service}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" size={20} />
                      <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{service}</span>
                    </motion.div>
                  ))}
                </div>
                
                <div className={`mt-8 pt-8 border-t ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                  <h4 className={`text-lg mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {t('servicesPage.development.tech')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 rounded-lg text-sm ${
                          isDark ? 'bg-slate-700 text-slate-200' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marketing Service */}
      <section id="marketing" className={`relative py-24 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <GeometricPattern variant="diamond" opacity={0.02} className={isDark ? 'text-slate-700' : 'text-slate-400'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <Card>
                <h3 className={`text-2xl mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t('servicesPage.development.offers')}
                </h3>
                <div className="space-y-4">
                  {marketingServices.map((service, index) => (
                    <motion.div
                      key={service}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" size={20} />
                      <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{service}</span>
                    </motion.div>
                  ))}
                </div>

                <div className={`mt-8 pt-8 border-t ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <Search className="text-blue-600 dark:text-blue-400 mx-auto mb-2" size={24} />
                      <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>SEO</p>
                    </div>
                    <div className="text-center">
                      <Mail className="text-blue-600 dark:text-blue-400 mx-auto mb-2" size={24} />
                      <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Email</p>
                    </div>
                    <div className="text-center">
                      <BarChart className="text-blue-600 dark:text-blue-400 mx-auto mb-2" size={24} />
                      <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Analytics</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="text-blue-600 dark:text-blue-400" size={40} />
              </div>
              <h2 className={`text-4xl md:text-5xl mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {t('services.marketing.title')}
              </h2>
              <p className={`text-lg mb-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {t('servicesPage.marketing.description')}
              </p>
              <Button size="lg">{t('servicesPage.getQuote')}</Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Automation Service */}
      <section id="automation" className={`relative py-24 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <GeometricPattern variant="circuit" opacity={0.02} className={isDark ? 'text-slate-800' : 'text-slate-300'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="text-blue-600 dark:text-blue-400" size={40} />
              </div>
              <h2 className={`text-4xl md:text-5xl mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {t('services.automation.title')}
              </h2>
              <p className={`text-lg mb-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {t('servicesPage.automation.description')}
              </p>
              <Button size="lg">{t('servicesPage.getQuote')}</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <h3 className={`text-2xl mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t('servicesPage.development.offers')}
                </h3>
                <div className="space-y-4">
                  {automationServices.map((service, index) => (
                    <motion.div
                      key={service}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" size={20} />
                      <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>{service}</span>
                    </motion.div>
                  ))}
                </div>

                <div className={`mt-8 pt-8 border-t ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <Workflow className="text-blue-600 dark:text-blue-400 mx-auto mb-2" size={24} />
                      <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Workflows</p>
                    </div>
                    <div className="text-center">
                      <Bot className="text-blue-600 dark:text-blue-400 mx-auto mb-2" size={24} />
                      <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Bots</p>
                    </div>
                    <div className="text-center">
                      <Brain className="text-blue-600 dark:text-blue-400 mx-auto mb-2" size={24} />
                      <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>AI/ML</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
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
            <h2 className="text-4xl md:text-5xl mb-6">{t('servicesPage.cta.title')}</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {t('servicesPage.cta.description')}
            </p>
            <Button size="lg" className="text-blue-600 hover:bg-blue-50 shadow-xl">
              {t('servicesPage.cta.button')}
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
