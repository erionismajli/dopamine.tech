import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Code2, TrendingUp, Zap, Users, Award, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { DopamineLogoBlue } from '../components/DopamineLogoBlue';
import { GeometricPattern } from '../components/GeometricPattern';
import { AnimatedHeroBackground } from '../components/AnimatedHeroBackground';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function Home() {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const services = [
    {
      icon: Code2,
      title: t('services.development.title'),
      description: t('services.development.description'),
      link: '/services#development'
    },
    {
      icon: TrendingUp,
      title: t('services.marketing.title'),
      description: t('services.marketing.description'),
      link: '/services#marketing'
    },
    {
      icon: Zap,
      title: t('services.automation.title'),
      description: t('services.automation.description'),
      link: '/services#automation'
    }
  ];

  const benefits = [
    { icon: Users, title: t('why.expertTeam'), description: t('why.expertTeam.desc') },
    { icon: Award, title: t('why.provenTrack'), description: t('why.provenTrack.desc') },
    { icon: Zap, title: t('why.cuttingEdge'), description: t('why.cuttingEdge.desc') },
    { icon: TrendingUp, title: t('why.dataDriven'), description: t('why.dataDriven.desc') },
    { icon: Clock, title: t('why.support'), description: t('why.support.desc') },
    { icon: CheckCircle2, title: t('why.scalable'), description: t('why.scalable.desc') }
  ];

  const process = [
    { step: '01', title: t('process.discovery'), description: t('process.discovery.desc') },
    { step: '02', title: t('process.strategy'), description: t('process.strategy.desc') },
    { step: '03', title: t('process.implementation'), description: t('process.implementation.desc') },
    { step: '04', title: t('process.optimization'), description: t('process.optimization.desc') },
    { step: '05', title: t('process.growth'), description: t('process.growth.desc') }
  ];

  const stats = [
    { number: 'N/A', label: t('stats.projects') },
    { number: 'N/A', label: t('stats.satisfaction') },
    { number: 'N/A', label: t('stats.revenue') },
    { number: 'N/A', label: t('stats.clients') }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Animated Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-900">
        <AnimatedHeroBackground />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-8"
          >
            <DopamineLogoBlue size={120} variant="light" className="mx-auto" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl text-white mb-6"
          >
            {t('hero.welcome')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-blue-100 mb-4"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-lg text-blue-50 max-w-3xl mx-auto mb-12"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/contact">
              <Button size="lg" className="hover:bg-blue-50 shadow-xl">
                {t('hero.cta.primary')} <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                {t('hero.cta.secondary')}
              </Button>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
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
            <h2 className={`text-4xl md:text-5xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>{t('services.title')}</h2>
            <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {t('services.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <Card>
                    <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6">
                      <Icon className="text-blue-600 dark:text-blue-400" size={32} />
                    </div>
                    <h3 className={`text-2xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>{service.title}</h3>
                    <p className={`mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{service.description}</p>
                    <Link to={service.link} className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-2">
                      {t('services.learnMore')} <ArrowRight size={16} />
                    </Link>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Dopamine */}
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
            <h2 className={`text-4xl md:text-5xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>{t('why.title')}</h2>
            <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {t('why.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="text-blue-600 dark:text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className={`text-xl mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{benefit.title}</h3>
                    <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>{benefit.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className={`relative py-24 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <GeometricPattern variant="hexagon" opacity={0.02} className={isDark ? 'text-slate-700' : 'text-slate-400'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>{t('process.title')}</h2>
            <p className={`text-xl max-w-2xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {t('process.subtitle')}
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 dark:from-blue-800 dark:via-blue-600 dark:to-blue-800 transform -translate-y-1/2" />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {process.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="relative"
                >
                  <div className={`rounded-2xl p-6 shadow-sm border text-center ${
                    isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'
                  }`}>
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-600/30">
                      <span className="text-2xl text-white">{item.step}</span>
                    </div>
                    <h3 className={`text-xl mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                    <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`relative py-24 text-white overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-slate-900'}`}>
        <GeometricPattern variant="circuit" opacity={0.05} className="text-blue-400" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4">{t('stats.title')}</h2>
            <p className="text-xl text-blue-200 max-w-2xl mx-auto">
              {t('stats.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl text-blue-400 mb-2">{stat.number}</div>
                <div className="text-slate-300">{stat.label}</div>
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
            <h2 className="text-4xl md:text-5xl mb-6">{t('cta.title')}</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {t('cta.description')}
            </p>
            <Link to="/contact">
              <Button size="lg" className="text-blue-600 hover:bg-blue-50 shadow-xl">
                {t('cta.button')} <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
