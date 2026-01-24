import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { GeometricPattern } from '../components/GeometricPattern';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export function Contact() {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = t('contactPage.form.error.name');
    }
    
    if (!formData.email.trim()) {
      newErrors.email = t('contactPage.form.error.email');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('contactPage.form.error.emailInvalid');
    }
    
    if (!formData.message.trim()) {
      newErrors.message = t('contactPage.form.error.message');
    }
    
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Simulate form submission
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });
    }, 3000);
  };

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
            <h1 className="text-5xl md:text-6xl mb-6">{t('contactPage.title')}</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {t('contactPage.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={`relative py-24 ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <GeometricPattern variant="circuit" opacity={0.02} className={isDark ? 'text-slate-700' : 'text-slate-400'} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h2 className={`text-3xl mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {t('contactPage.info')}
                </h2>
                
                <Card hoverable={false}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="text-blue-600 dark:text-blue-400" size={24} />
                    </div>
                    <div>
                      <h3 className={`text-lg mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {t('contactPage.email')}
                      </h3>
                      <a 
                        href="mailto:erion@dopamine.tech" 
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        erion@dopamine.tech
                      </a>
                    </div>
                  </div>
                </Card>

                <Card hoverable={false}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="text-blue-600 dark:text-blue-400" size={24} />
                    </div>
                    <div>
                      <h3 className={`text-lg mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {t('contactPage.phone')}
                      </h3>
                      <a 
                        href="tel:+15551234567" 
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>
                </Card>

                <Card hoverable={false}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-blue-600 dark:text-blue-400" size={24} />
                    </div>
                    <div>
                      <h3 className={`text-lg mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {t('contactPage.address')}
                      </h3>
                      <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                        Prishtinë, Kosovë<br />
                        10000
                      </p>
                    </div>
                  </div>
                </Card>

                <div className="pt-6">
                  <h3 className={`text-lg mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {t('contactPage.hours')}
                  </h3>
                  <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                    {t('contactPage.hours.weekday')}<br />
                    {t('contactPage.hours.weekend')}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card hoverable={false}>
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="text-green-600 dark:text-green-400" size={40} />
                      </div>
                      <h3 className={`text-2xl mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {t('contactPage.form.success.title')}
                      </h3>
                      <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                        {t('contactPage.form.success.message')}
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      <h2 className={`text-3xl mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {t('contactPage.form.title')}
                      </h2>
                      
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="name" className={`block text-sm mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                              {t('contactPage.form.name')} <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                errors.name 
                                  ? 'border-red-300' 
                                  : isDark 
                                    ? 'border-slate-700 bg-slate-800 text-white' 
                                    : 'border-slate-200 bg-white'
                              }`}
                              placeholder="John Doe"
                            />
                            {errors.name && (
                              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="email" className={`block text-sm mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                              {t('contactPage.form.email')} <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                errors.email 
                                  ? 'border-red-300' 
                                  : isDark 
                                    ? 'border-slate-700 bg-slate-800 text-white' 
                                    : 'border-slate-200 bg-white'
                              }`}
                              placeholder="john@example.com"
                            />
                            {errors.email && (
                              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="phone" className={`block text-sm mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                              {t('contactPage.form.phone')}
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                isDark 
                                  ? 'border-slate-700 bg-slate-800 text-white' 
                                  : 'border-slate-200 bg-white'
                              }`}
                              placeholder="+1 (555) 000-0000"
                            />
                          </div>

                          <div>
                            <label htmlFor="company" className={`block text-sm mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                              {t('contactPage.form.company')}
                            </label>
                            <input
                              type="text"
                              id="company"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                isDark 
                                  ? 'border-slate-700 bg-slate-800 text-white' 
                                  : 'border-slate-200 bg-white'
                              }`}
                              placeholder="Your Company"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="service" className={`block text-sm mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                            {t('contactPage.form.service')}
                          </label>
                          <select
                            id="service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                              isDark 
                                ? 'border-slate-700 bg-slate-800 text-white' 
                                : 'border-slate-200 bg-white'
                            }`}
                          >
                            <option value="">{t('contactPage.form.service.placeholder')}</option>
                            <option value="development">{t('contactPage.form.service.development')}</option>
                            <option value="marketing">{t('contactPage.form.service.marketing')}</option>
                            <option value="automation">{t('contactPage.form.service.automation')}</option>
                            <option value="consulting">{t('contactPage.form.service.consulting')}</option>
                            <option value="other">{t('contactPage.form.service.other')}</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="message" className={`block text-sm mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                            {t('contactPage.form.message')} <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={6}
                            className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                              errors.message 
                                ? 'border-red-300' 
                                : isDark 
                                  ? 'border-slate-700 bg-slate-800 text-white' 
                                  : 'border-slate-200 bg-white'
                            }`}
                            placeholder={t('contactPage.form.message.placeholder')}
                          />
                          {errors.message && (
                            <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                          )}
                        </div>

                        <Button type="submit" size="lg" className="w-full md:w-auto">
                          <Send className="mr-2" size={20} />
                          {t('contactPage.form.submit')}
                        </Button>
                      </form>
                    </>
                  )}
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className={`relative h-96 ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className={`mx-auto mb-4 ${isDark ? 'text-slate-600' : 'text-slate-400'}`} size={48} />
            <p className={`text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Prishtinë, Kosovë, 10000
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
