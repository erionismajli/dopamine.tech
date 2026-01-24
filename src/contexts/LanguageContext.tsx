import React, { createContext, useContext, useState } from 'react';

type Language = 'sq' | 'en'; // sq = Albanian (Shqip)

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  sq: {
    // Navigation
    'nav.home': 'Ballina',
    'nav.services': 'Shërbimet',
    'nav.about': 'Rreth Nesh',
    'nav.contact': 'Kontakti',
    'nav.getStarted': 'Fillo Tani',
    
    // Hero
    'hero.welcome': 'Mirë se vini në Dopamine',
    'hero.subtitle': 'Zhvillim · Marketing · Automatizim',
    'hero.description': 'Fuqizojmë bizneset të lulëzojnë në epokën dixhitale përmes zhvillimit novator, marketingut strategjik dhe automatizimit inteligjent',
    'hero.cta.primary': 'Fillo Tani',
    'hero.cta.secondary': 'Shiko Shërbimet',
    
    // Services
    'services.title': 'Shërbimet Tona',
    'services.subtitle': 'Zgjidhje gjithëpërfshirëse të dizajnuara për të transformuar biznesin tuaj',
    'services.development.title': 'Zhvillim',
    'services.development.description': 'Aplikacione web dhe mobile të personalizuara të ndërtuara me teknologji të avancuara, arkitekturë të shkallëzueshme dhe praktika më të mira.',
    'services.marketing.title': 'Marketing',
    'services.marketing.description': 'Strategji marketingu dixhital të bazuara në të dhëna që rrisin dukshmërinë, angazhimin dhe nxisin rritjen e matshme të biznesit.',
    'services.automation.title': 'Automatizim',
    'services.automation.description': 'Zgjidhje inteligjente automatizimi që përshpejtojnë rrjedhat e punës, reduktojnë kostot dhe përshpejtojnë proceset tuaja të biznesit.',
    'services.learnMore': 'Mëso Më Shumë',
    
    // Why Choose
    'why.title': 'Pse të Zgjidhni Dopamine',
    'why.subtitle': 'Ne sjellim ekspertizë, inovacion dhe përkushtim në çdo projekt',
    'why.expertTeam': 'Ekip Ekspert',
    'why.expertTeam.desc': 'Profesionistë me përvojë me ekspertizë të thellë në industri',
    'why.provenTrack': 'Rekord i Provuar',
    'why.provenTrack.desc': 'Mbi 500 projekte të suksesshme të dërguara globalisht',
    'why.cuttingEdge': 'Teknologji e Avancuar',
    'why.cuttingEdge.desc': 'Mjetet dhe kornizat më të fundit për rezultate optimale',
    'why.dataDriven': 'Rezultate të Bazuara në të Dhëna',
    'why.dataDriven.desc': 'Rezultate të matshme të mbështetura nga analitika',
    'why.support': 'Mbështetje 24/7',
    'why.support.desc': 'Asistencë e vazhdueshme kur keni nevojë',
    'why.scalable': 'Zgjidhje të Shkallëzueshme',
    'why.scalable.desc': 'Ndërtuar për të rritur me nevojat e biznesit tuaj',
    
    // Process
    'process.title': 'Si Punojmë',
    'process.subtitle': 'Një metodologji e provuar që ofron rezultate të jashtëzakonshme',
    'process.discovery': 'Zbulim',
    'process.discovery.desc': 'Kuptimi i qëllimeve, sfidave dhe kërkesave tuaja',
    'process.strategy': 'Strategji',
    'process.strategy.desc': 'Hartimi i një rrugëkalimi të personalizuar për sukses',
    'process.implementation': 'Zbatim',
    'process.implementation.desc': 'Ndërtimi dhe vendosja e zgjidhjes suaj',
    'process.optimization': 'Optimizim',
    'process.optimization.desc': 'Përmirësim dhe rafinim i vazhdueshëm',
    'process.growth': 'Rritje',
    'process.growth.desc': 'Shkallëzimi dhe zgjerimi i suksesit tuaj',
    
    // Stats
    'stats.title': 'Ndikimi Ynë',
    'stats.subtitle': 'Numra që flasin për angazhimin dhe suksesin tonë',
    'stats.projects': 'Projekte të Dërguara',
    'stats.satisfaction': 'Kënaqësi e Klientëve',
    'stats.revenue': 'Të Ardhura të Gjeneruara',
    'stats.clients': 'Klientë Globalë',
    
    // CTA
    'cta.title': 'Gati të Transformoni Biznesin Tuaj?',
    'cta.description': 'Le të diskutojmë se si Dopamine mund t\'ju ndihmojë të arrini qëllimet tuaja me zgjidhje inovative të përshtatura për nevojat tuaja',
    'cta.button': 'Planifiko një Konsultim',
    
    // Footer
    'footer.description': 'Fuqizojmë të ardhmen tuaj dixhitale përmes zhvillimit novator, marketingut strategjik dhe automatizimit inteligjent.',
    'footer.quickLinks': 'Lidhje të Shpejta',
    'footer.services': 'Shërbimet',
    'footer.contact': 'Kontakti',
    
    // Services Page
    'servicesPage.title': 'Shërbimet Tona',
    'servicesPage.subtitle': 'Zgjidhje gjithëpërfshirëse për bizneset moderne, duke kombinuar përsosmërinë teknike me të menduarit strategjik',
    'servicesPage.development.description': 'Ne ndërtojmë aplikacione të fuqishme dhe të shkallëzueshme duke përdorur teknologji të avancuara dhe praktika më të mira të industrisë. Ekipi ynë i zhvillimit krijon zgjidhje të personalizuara që përputhen plotësisht me objektivat tuaja të biznesit, duke siguruar performancë, siguri dhe mirëmbajtje.',
    'servicesPage.development.offers': 'Çfarë Ofrojmë',
    'servicesPage.development.web': 'Zhvillim Aplikacionesh Web',
    'servicesPage.development.mobile': 'Zhvillim Aplikacionesh Mobile',
    'servicesPage.development.custom': 'Zgjidhje Software të Personalizuara',
    'servicesPage.development.api': 'Zhvillim dhe Integrim API',
    'servicesPage.development.cloud': 'Infrastrukturë Cloud',
    'servicesPage.development.consulting': 'Konsulencë Teknike',
    'servicesPage.development.tech': 'Stack Teknologjik',
    'servicesPage.marketing.description': 'Strategjitë tona të marketingut të bazuara në të dhëna ju ndihmojnë të arrini audiencën tuaj të synuar, të rrisni dukshmërinë e markës dhe të nxisni angazhim të kuptimplotë. Ne kombinojmë kreativitetin me analitikën për të ofruar fushata që gjenerojnë rezultate reale dhe të matshme për biznesin tuaj.',
    'servicesPage.marketing.strategy': 'Strategji Marketingu Dixhital',
    'servicesPage.marketing.seo': 'SEO dhe Marketing Përmbajtjeje',
    'servicesPage.marketing.social': 'Menaxhim i Mediave Sociale',
    'servicesPage.marketing.email': 'Fushata Email Marketingu',
    'servicesPage.marketing.analytics': 'Analitikë dhe Raportim',
    'servicesPage.marketing.brand': 'Zhvillim i Markës',
    'servicesPage.automation.description': 'Transformoni operacionet tuaja me automatizim inteligjent. Ne projektojmë dhe zbatojmë zgjidhje që eliminojnë detyrat përsëritëse, reduktojnë gabimet dhe e lënë ekipin tuaj të përqendrohet në iniciativa strategjike. Nga automatizimi i rrjedhës së punës deri tek njohuri të fuqizuara nga AI, ne e bëjmë biznesin tuaj më efikas.',
    'servicesPage.automation.workflow': 'Automatizim i Rrjedhës së Punës',
    'servicesPage.automation.marketing': 'Automatizim Marketingu',
    'servicesPage.automation.data': 'Përpunim dhe Integrim i të Dhënave',
    'servicesPage.automation.ai': 'Zgjidhje AI/ML',
    'servicesPage.automation.process': 'Optimizim i Proceseve',
    'servicesPage.automation.bot': 'Zhvillim Bot të Personalizuar',
    'servicesPage.cta.title': 'Gati të Filloni?',
    'servicesPage.cta.description': 'Le të diskutojmë se si shërbimet tona mund të ndihmojnë në transformimin e biznesit tuaj',
    'servicesPage.cta.button': 'Na Kontaktoni Sot',
    'servicesPage.getQuote': 'Merr një Ofertë',
    
    // About Page
    'aboutPage.title': 'Rreth Dopamine',
    'aboutPage.subtitle': 'Fuqizojmë bizneset përmes teknologjisë, inovacionit dhe partneriteteve strategjike',
    'aboutPage.mission.title': 'Misioni Ynë',
    'aboutPage.mission.description': 'Në Dopamine, ne fuqizojmë bizneset të lulëzojnë në epokën dixhitale përmes zhvillimit novator, marketingut strategjik dhe automatizimit inteligjent. Misioni ynë është të transformojmë sfidat komplekse në zgjidhje elegante që nxisin rritje të matshme.',
    'aboutPage.vision.title': 'Vizioni Ynë',
    'aboutPage.vision.description': 'Të jemi partneri i besuar teknologjik për bizneset në mbarë botën, të njohur për përsosmërinë tonë teknike, zgjidhjet inovative dhe angazhimin e palëkundur për suksesin e klientit. Ne imagjinojmë një të ardhme ku teknologjia përmirëson pa probleme çdo aspekt të operacioneve të biznesit.',
    'aboutPage.story.title': 'Historia Jonë',
    'aboutPage.story.p1': 'E themeluar me një vizion për të mbyllur hendekun midis nevojave të biznesit dhe mundësive teknologjike, Dopamine është rritur nga një ekip i vogël teknologësh të pasionuar në një ofrues gjithëpërfshirës zgjidhjesh dixhitale që shërben klientë në mbarë botën.',
    'aboutPage.story.p2': 'Rrugëtimi ynë filloi me një besim të thjeshtë: që teknologjia duhet të jetë një mundësues, jo një pengesë. Ne kemi ndërtuar kompaninë tonë mbi parimet e inovacionit, besueshmërisë dhe partneritetit, duke ndihmuar biznese të të gjitha madhësive të lundrojnë në kompleksitetin e transformimit dixhital.',
    'aboutPage.story.p3': 'Sot, ne sjellim së bashku ekspertizën në zhvillim, marketing dhe automatizim për të ofruar zgjidhje të integruara që krijojnë vlerë të qëndrueshme për klientët tanë.',
    'aboutPage.values.title': 'Vlerat Tona',
    'aboutPage.values.subtitle': 'Parimet që udhëheqin gjithçka që bëjmë',
    'aboutPage.values.innovation': 'Inovacion',
    'aboutPage.values.innovation.desc': 'Ne përqafojmë teknologjitë e avancuara dhe zgjidhjet kreative për të zgjidhur sfidat komplekse',
    'aboutPage.values.excellence': 'Përsosmëri',
    'aboutPage.values.excellence.desc': 'Ne mbajmë standardet më të larta në gjithçka që ofrojmë, duke mos u kënaqur kurrë me mjaft të mirë',
    'aboutPage.values.partnership': 'Partneritet',
    'aboutPage.values.partnership.desc': 'Ne punojmë si një zgjatim i ekipit tuaj, të investuar në suksesin tuaj afatgjatë',
    'aboutPage.values.transparency': 'Transparencë',
    'aboutPage.values.transparency.desc': 'Ne besojmë në komunikim të hapur, reagim të ndershëm dhe përgjegjshmëri të qartë',
    'aboutPage.leadership.title': 'Udhëheqja Jonë',
    'aboutPage.leadership.subtitle': 'Profesionistë me përvojë të përkushtuar për suksesin tuaj',
    'aboutPage.leadership.cto': 'Drejtor i Teknologjisë',
    'aboutPage.leadership.erion.desc': 'Duke udhëhequr vizionin teknik dhe strategjinë e inovacionit të Dopamine, Erion sjell mbi një dekadë përvojë në zhvillimin e softuerit, arkitekturën cloud dhe transformimin dixhital.',
    'aboutPage.setsApart.title': 'Çfarë Na Dallon',
    'aboutPage.setsApart.subtitle': 'Kombinimi ynë unik i ekspertizës, përvojës dhe angazhimit',
    'aboutPage.setsApart.expertise': 'Ekspertizë teknike e thellë në fusha të shumta',
    'aboutPage.setsApart.track': 'Rekord i provuar me kompani Fortune 500',
    'aboutPage.setsApart.agile': 'Metodologji Agile me cikle të shpejta iterimi',
    'aboutPage.setsApart.endToEnd': 'Zgjidhje nga fillimi në fund nga strategjia në ekzekutim',
    'aboutPage.setsApart.support': 'Mbështetje e dedikuar dhe optimizim i vazhdueshëm',
    'aboutPage.setsApart.certifications': 'Çertifikime dhe partneritete në industri',
    'aboutPage.cta.title': 'Bashkohuni me Ne në Udhëtimin Tuaj Dixhital',
    'aboutPage.cta.description': 'Le të punojmë së bashku për të transformuar vizionin tuaj në realitet',
    'aboutPage.cta.button': 'Na Kontaktoni',
    
    // Contact Page
    'contactPage.title': 'Na Kontaktoni',
    'contactPage.subtitle': 'Gati të filloni projektin tuaj? Do të donim të dëgjonim nga ju',
    'contactPage.info': 'Informacion Kontakti',
    'contactPage.email': 'Email',
    'contactPage.phone': 'Telefon',
    'contactPage.address': 'Adresa',
    'contactPage.hours': 'Orari i Zyrës',
    'contactPage.hours.weekday': 'E Hënë - E Premte: 9:00 AM - 6:00 PM PST',
    'contactPage.hours.weekend': 'E Shtunë - E Diel: Mbyllur',
    'contactPage.form.title': 'Dërgoni një Mesazh',
    'contactPage.form.name': 'Emri',
    'contactPage.form.email': 'Email',
    'contactPage.form.phone': 'Telefon (Opsional)',
    'contactPage.form.company': 'Kompania (Opsional)',
    'contactPage.form.service': 'Interesi për Shërbim',
    'contactPage.form.service.placeholder': 'Zgjidhni një shërbim',
    'contactPage.form.service.development': 'Zhvillim',
    'contactPage.form.service.marketing': 'Marketing',
    'contactPage.form.service.automation': 'Automatizim',
    'contactPage.form.service.consulting': 'Konsulencë',
    'contactPage.form.service.other': 'Tjetër',
    'contactPage.form.message': 'Mesazhi',
    'contactPage.form.message.placeholder': 'Na tregoni për projektin tuaj...',
    'contactPage.form.submit': 'Dërgo Mesazhin',
    'contactPage.form.success.title': 'Mesazhi u Dërgua!',
    'contactPage.form.success.message': 'Faleminderit që na kontaktuat. Do t\'ju përgjigjemi së shpejti.',
    'contactPage.form.error.name': 'Emri është i nevojshëm',
    'contactPage.form.error.email': 'Email është i nevojshëm',
    'contactPage.form.error.emailInvalid': 'Ju lutemi vendosni një email të vlefshëm',
    'contactPage.form.error.message': 'Mesazhi është i nevojshëm',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.getStarted': 'Get Started',
    
    // Hero
    'hero.welcome': 'Welcome to Dopamine',
    'hero.subtitle': 'Development · Marketing · Automation',
    'hero.description': 'Empowering businesses to thrive in the digital age through innovative development, strategic marketing, and intelligent automation',
    'hero.cta.primary': 'Get Started',
    'hero.cta.secondary': 'View Our Services',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive solutions designed to transform your business',
    'services.development.title': 'Development',
    'services.development.description': 'Custom web and mobile applications built with cutting-edge technologies, scalable architecture, and best practices.',
    'services.marketing.title': 'Marketing',
    'services.marketing.description': 'Data-driven digital marketing strategies that increase visibility, engagement, and drive measurable business growth.',
    'services.automation.title': 'Automation',
    'services.automation.description': 'Intelligent automation solutions that streamline workflows, reduce costs, and accelerate your business processes.',
    'services.learnMore': 'Learn More',
    
    // Why Choose
    'why.title': 'Why Choose Dopamine',
    'why.subtitle': 'We bring expertise, innovation, and dedication to every project',
    'why.expertTeam': 'Expert Team',
    'why.expertTeam.desc': 'Seasoned professionals with deep industry expertise',
    'why.provenTrack': 'Proven Track Record',
    'why.provenTrack.desc': '500+ successful projects delivered globally',
    'why.cuttingEdge': 'Cutting-Edge Technology',
    'why.cuttingEdge.desc': 'Latest tools and frameworks for optimal results',
    'why.dataDriven': 'Data-Driven Results',
    'why.dataDriven.desc': 'Measurable outcomes backed by analytics',
    'why.support': '24/7 Support',
    'why.support.desc': 'Round-the-clock assistance when you need it',
    'why.scalable': 'Scalable Solutions',
    'why.scalable.desc': 'Built to grow with your business needs',
    
    // Process
    'process.title': 'How We Work',
    'process.subtitle': 'A proven methodology that delivers exceptional results',
    'process.discovery': 'Discovery',
    'process.discovery.desc': 'Understanding your goals, challenges, and requirements',
    'process.strategy': 'Strategy',
    'process.strategy.desc': 'Crafting a tailored roadmap for success',
    'process.implementation': 'Implementation',
    'process.implementation.desc': 'Building and deploying your solution',
    'process.optimization': 'Optimization',
    'process.optimization.desc': 'Continuous improvement and refinement',
    'process.growth': 'Growth',
    'process.growth.desc': 'Scaling and expanding your success',
    
    // Stats
    'stats.title': 'Our Impact',
    'stats.subtitle': 'Numbers that speak to our commitment and success',
    'stats.projects': 'Projects Delivered',
    'stats.satisfaction': 'Client Satisfaction',
    'stats.revenue': 'Revenue Generated',
    'stats.clients': 'Global Clients',
    
    // CTA
    'cta.title': 'Ready to Transform Your Business?',
    'cta.description': 'Let\'s discuss how Dopamine can help you achieve your goals with innovative solutions tailored to your needs',
    'cta.button': 'Schedule a Consultation',
    
    // Footer
    'footer.description': 'Powering your digital future through innovative development, strategic marketing, and intelligent automation.',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Services',
    'footer.contact': 'Contact',
    
    // Services Page
    'servicesPage.title': 'Our Services',
    'servicesPage.subtitle': 'Comprehensive solutions for modern businesses, combining technical excellence with strategic thinking',
    'servicesPage.development.description': 'We build robust, scalable applications using cutting-edge technologies and industry best practices. Our development team creates custom solutions that perfectly align with your business objectives, ensuring performance, security, and maintainability.',
    'servicesPage.development.offers': 'What We Offer',
    'servicesPage.development.web': 'Web Application Development',
    'servicesPage.development.mobile': 'Mobile App Development',
    'servicesPage.development.custom': 'Custom Software Solutions',
    'servicesPage.development.api': 'API Development & Integration',
    'servicesPage.development.cloud': 'Cloud Infrastructure',
    'servicesPage.development.consulting': 'Technical Consulting',
    'servicesPage.development.tech': 'Technology Stack',
    'servicesPage.marketing.description': 'Our data-driven marketing strategies help you reach your target audience, increase brand visibility, and drive meaningful engagement. We combine creativity with analytics to deliver campaigns that generate real, measurable results for your business.',
    'servicesPage.marketing.strategy': 'Digital Marketing Strategy',
    'servicesPage.marketing.seo': 'SEO & Content Marketing',
    'servicesPage.marketing.social': 'Social Media Management',
    'servicesPage.marketing.email': 'Email Marketing Campaigns',
    'servicesPage.marketing.analytics': 'Analytics & Reporting',
    'servicesPage.marketing.brand': 'Brand Development',
    'servicesPage.automation.description': 'Transform your operations with intelligent automation. We design and implement solutions that eliminate repetitive tasks, reduce errors, and free your team to focus on strategic initiatives. From workflow automation to AI-powered insights, we make your business more efficient.',
    'servicesPage.automation.workflow': 'Workflow Automation',
    'servicesPage.automation.marketing': 'Marketing Automation',
    'servicesPage.automation.data': 'Data Processing & Integration',
    'servicesPage.automation.ai': 'AI/ML Solutions',
    'servicesPage.automation.process': 'Process Optimization',
    'servicesPage.automation.bot': 'Custom Bot Development',
    'servicesPage.cta.title': 'Ready to Get Started?',
    'servicesPage.cta.description': 'Let\'s discuss how our services can help transform your business',
    'servicesPage.cta.button': 'Contact Us Today',
    'servicesPage.getQuote': 'Get a Quote',
    
    // About Page
    'aboutPage.title': 'About Dopamine',
    'aboutPage.subtitle': 'Empowering businesses through technology, innovation, and strategic partnerships',
    'aboutPage.mission.title': 'Our Mission',
    'aboutPage.mission.description': 'At Dopamine, we empower businesses to thrive in the digital age through innovative development, strategic marketing, and intelligent automation. Our mission is to transform complex challenges into elegant solutions that drive measurable growth.',
    'aboutPage.vision.title': 'Our Vision',
    'aboutPage.vision.description': 'To be the trusted technology partner for businesses worldwide, recognized for our technical excellence, innovative solutions, and unwavering commitment to client success. We envision a future where technology seamlessly enhances every aspect of business operations.',
    'aboutPage.story.title': 'Our Story',
    'aboutPage.story.p1': 'Founded with a vision to bridge the gap between business needs and technological possibilities, Dopamine has grown from a small team of passionate technologists to a comprehensive digital solutions provider serving clients globally.',
    'aboutPage.story.p2': 'Our journey began with a simple belief: that technology should be an enabler, not a barrier. We\'ve built our company on the principles of innovation, reliability, and partnership, helping businesses of all sizes navigate the complexities of digital transformation.',
    'aboutPage.story.p3': 'Today, we bring together expertise in development, marketing, and automation to deliver integrated solutions that create lasting value for our clients.',
    'aboutPage.values.title': 'Our Values',
    'aboutPage.values.subtitle': 'The principles that guide everything we do',
    'aboutPage.values.innovation': 'Innovation',
    'aboutPage.values.innovation.desc': 'We embrace cutting-edge technologies and creative solutions to solve complex challenges',
    'aboutPage.values.excellence': 'Excellence',
    'aboutPage.values.excellence.desc': 'We maintain the highest standards in everything we deliver, never settling for good enough',
    'aboutPage.values.partnership': 'Partnership',
    'aboutPage.values.partnership.desc': 'We work as an extension of your team, invested in your long-term success',
    'aboutPage.values.transparency': 'Transparency',
    'aboutPage.values.transparency.desc': 'We believe in open communication, honest feedback, and clear accountability',
    'aboutPage.leadership.title': 'Our Leadership',
    'aboutPage.leadership.subtitle': 'Experienced professionals dedicated to your success',
    'aboutPage.leadership.cto': 'Chief Technology Officer',
    'aboutPage.leadership.erion.desc': 'Leading Dopamine\'s technical vision and innovation strategy, Erion brings over a decade of experience in software development, cloud architecture, and digital transformation.',
    'aboutPage.setsApart.title': 'What Sets Us Apart',
    'aboutPage.setsApart.subtitle': 'Our unique combination of expertise, experience, and commitment',
    'aboutPage.setsApart.expertise': 'Deep technical expertise across multiple domains',
    'aboutPage.setsApart.track': 'Proven track record with Fortune 500 companies',
    'aboutPage.setsApart.agile': 'Agile methodology with rapid iteration cycles',
    'aboutPage.setsApart.endToEnd': 'End-to-end solutions from strategy to execution',
    'aboutPage.setsApart.support': 'Dedicated support and ongoing optimization',
    'aboutPage.setsApart.certifications': 'Industry certifications and partnerships',
    'aboutPage.cta.title': 'Join Us on Your Digital Journey',
    'aboutPage.cta.description': 'Let\'s work together to transform your vision into reality',
    'aboutPage.cta.button': 'Get in Touch',
    
    // Contact Page
    'contactPage.title': 'Get in Touch',
    'contactPage.subtitle': 'Ready to start your project? We\'d love to hear from you',
    'contactPage.info': 'Contact Information',
    'contactPage.email': 'Email',
    'contactPage.phone': 'Phone',
    'contactPage.address': 'Address',
    'contactPage.hours': 'Office Hours',
    'contactPage.hours.weekday': 'Monday - Friday: 9:00 AM - 6:00 PM PST',
    'contactPage.hours.weekend': 'Saturday - Sunday: Closed',
    'contactPage.form.title': 'Send Us a Message',
    'contactPage.form.name': 'Name',
    'contactPage.form.email': 'Email',
    'contactPage.form.phone': 'Phone (Optional)',
    'contactPage.form.company': 'Company (Optional)',
    'contactPage.form.service': 'Service Interest',
    'contactPage.form.service.placeholder': 'Select a service',
    'contactPage.form.service.development': 'Development',
    'contactPage.form.service.marketing': 'Marketing',
    'contactPage.form.service.automation': 'Automation',
    'contactPage.form.service.consulting': 'Consulting',
    'contactPage.form.service.other': 'Other',
    'contactPage.form.message': 'Message',
    'contactPage.form.message.placeholder': 'Tell us about your project...',
    'contactPage.form.submit': 'Send Message',
    'contactPage.form.success.title': 'Message Sent!',
    'contactPage.form.success.message': 'Thank you for reaching out. We\'ll get back to you shortly.',
    'contactPage.form.error.name': 'Name is required',
    'contactPage.form.error.email': 'Email is required',
    'contactPage.form.error.emailInvalid': 'Please enter a valid email',
    'contactPage.form.error.message': 'Message is required',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'sq'; // Albanian by default
  });

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
