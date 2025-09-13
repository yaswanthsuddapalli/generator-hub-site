import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'te';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.getQuote': 'Get Quote',

    // Company Info
    'company.name': 'AJ Power Rentals',
    'company.tagline': 'Reliable Power Anytime, Anywhere',
    'company.experience': '25+ Years Experience',
    'company.phone': '+91 7989706474',
    'company.email': 'ajpowerrentals@gmail.com',
    'company.address': 'Venkata Reddy Nagar, Nellore, Andhra Pradesh 524004',

    // Hero Section
    'hero.title': 'Reliable Power',
    'hero.subtitle': 'Anytime, Anywhere',
    'hero.description': 'Professional generator rental services with full-time support and flexible plans. Power your events, construction sites, and businesses with confidence.',
    'hero.getQuote': 'Get a Quote',
    'hero.viewServices': 'View Services',
    'hero.customers': '5000+ Happy Customers',
    'hero.support': 'Full-time Service',

    // Services
    'services.title': 'Complete Power Solutions',
    'services.description': 'From small events to major industrial operations, we provide reliable generator rentals with professional maintenance and support services.',
    'services.rentals': 'Generator Rentals',
    'services.supply': 'Supply & Maintenance',
    'services.consultation': 'Expert Consultation',
    'services.range': 'Wide range of generators from 5 KVA to 125 KVA for all applications and industries.',

    // Benefits
    'benefits.support': 'Full-time Support',
    'benefits.supportDesc': 'Round-the-clock technical support and emergency response for all your power needs.',
    'benefits.flexible': 'Flexible Plans',
    'benefits.flexibleDesc': 'Daily, weekly, and monthly rental options to fit your project timeline and budget.',
    'benefits.range': 'Wide Range of KVA',
    'benefits.rangeDesc': 'From 5 KVA to 125 KVA generators for every application and power requirement.',
    'benefits.expert': 'Expert Team',
    'benefits.expertDesc': 'Professional installation, maintenance, and consultation services by certified technicians.',

    // Contact
    'contact.title': 'Get Your Generator Quote',
    'contact.description': 'Fill out our enquiry form and receive a customized quote within 2 hours. Our experts will help you find the perfect power solution for your needs.',
    'contact.formTitle': 'Generator Rental Enquiry',
    'contact.clientName': 'Client Name',
    'contact.phone': 'Phone Number',
    'contact.alternatePhone': 'Alternate Phone',
    'contact.place': 'Location/Place',
    'contact.startDate': 'Start Date',
    'contact.endDate': 'End Date',
    'contact.days': 'No. of Days',
    'contact.generatorKva': 'Generator KVA Required',
    'contact.additional': 'Additional Requirements',
    'contact.submit': 'Submit Enquiry & Get Quote',

    // Footer
    'footer.description': 'Reliable power solutions for your business needs. Professional generator rentals with full-time support and flexible plans.',
    'footer.quickLinks': 'Quick Links',
    'footer.contactInfo': 'Contact Info',
    'footer.newsletter': 'Newsletter',
    'footer.newsletterDesc': 'Subscribe to get updates on new services and special offers.',
    'footer.subscribe': 'Subscribe',
    'footer.copyright': '© 2024 AJ Power Rentals. All rights reserved. | Reliable Power Anytime, Anywhere.',

    // Common
    'common.readMore': 'Read More',
    'common.getQuote': 'Get Quote',
    'common.callNow': 'Call Now',
    'common.viewDetails': 'View Details',
    'common.required': 'required',
  },
  
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.about': 'हमारे बारे में',
    'nav.services': 'सेवाएं',
    'nav.blog': 'ब्लॉग',
    'nav.contact': 'संपर्क',
    'nav.getQuote': 'कोटेशन पाएं',

    // Company Info
    'company.name': 'AJ पावर रेंटल्स',
    'company.tagline': 'विश्वसनीय पावर कभी भी, कहीं भी',
    'company.experience': '25+ साल का अनुभव',
    'company.phone': '+91 7989706474',
    'company.email': 'ajpowerrentals@gmail.com',
    'company.address': 'वेंकट रेड्डी नगर, नेल्लोर, आंध्र प्रदेश 524004',

    // Hero Section
    'hero.title': 'विश्वसनीय पावर',
    'hero.subtitle': 'कभी भी, कहीं भी',
    'hero.description': 'पूर्णकालिक सहायता और लचीली योजनाओं के साथ पेशेवर जेनरेटर किराया सेवाएं। अपने कार्यक्रमों, निर्माण स्थलों और व्यवसायों को विश्वास के साथ संचालित करें।',
    'hero.getQuote': 'कोटेशन पाएं',
    'hero.viewServices': 'सेवाएं देखें',
    'hero.customers': '5000+ खुश ग्राहक',
    'hero.support': 'पूर्णकालिक सेवा',

    // Services
    'services.title': 'संपूर्ण पावर समाधान',
    'services.description': 'छोटे कार्यक्रमों से लेकर बड़े औद्योगिक संचालन तक, हम पेशेवर रखरखाव और सहायता सेवाओं के साथ विश्वसनीय जेनरेटर किराया प्रदान करते हैं।',
    'services.rentals': 'जेनरेटर किराया',
    'services.supply': 'आपूर्ति और रखरखाव',
    'services.consultation': 'विशेषज्ञ सलाह',
    'services.range': 'सभी अनुप्रयोगों और उद्योगों के लिए 5 KVA से 125 KVA तक जेनरेटरों की विस्तृत श्रृंखला।',

    // Benefits
    'benefits.support': 'पूर्णकालिक सहायता',
    'benefits.supportDesc': 'आपकी सभी पावर आवश्यकताओं के लिए चौबीसों घंटे तकनीकी सहायता और आपातकालीन प्रतिक्रिया।',
    'benefits.flexible': 'लचीली योजनाएं',
    'benefits.flexibleDesc': 'आपकी परियोजना की समयसीमा और बजट के अनुकूल दैनिक, साप्ताहिक और मासिक किराया विकल्प।',
    'benefits.range': 'KVA की विस्तृत श्रृंखला',
    'benefits.rangeDesc': '5 KVA से 125 KVA तक हर अनुप्रयोग और पावर आवश्यकता के लिए जेनरेटर।',
    'benefits.expert': 'विशेषज्ञ टीम',
    'benefits.expertDesc': 'प्रमाणित तकनीशियनों द्वारा पेशेवर इंस्टॉलेशन, रखरखाव और सलाह सेवाएं।',

    // Contact
    'contact.title': 'अपना जेनरेटर कोटेशन पाएं',
    'contact.description': 'हमारा पूछताछ फॉर्म भरें और 2 घंटे के भीतर एक कस्टमाइज़्ड कोटेशन प्राप्त करें। हमारे विशेषज्ञ आपकी आवश्यकताओं के लिए सही पावर समाधान खोजने में मदद करेंगे।',
    'contact.formTitle': 'जेनरेटर किराया पूछताछ',
    'contact.clientName': 'ग्राहक का नाम',
    'contact.phone': 'फोन नंबर',
    'contact.alternatePhone': 'वैकल्पिक फोन',
    'contact.place': 'स्थान/जगह',
    'contact.startDate': 'शुरुआती तारीख',
    'contact.endDate': 'अंतिम तारीख',
    'contact.days': 'दिनों की संख्या',
    'contact.generatorKva': 'आवश्यक जेनरेटर KVA',
    'contact.additional': 'अतिरिक्त आवश्यकताएं',
    'contact.submit': 'पूछताछ भेजें और कोटेशन पाएं',

    // Footer
    'footer.description': 'आपकी व्यावसायिक आवश्यकताओं के लिए विश्वसनीय पावर समाधान। पूर्णकालिक सहायता और लचीली योजनाओं के साथ पेशेवर जेनरेटर किराया।',
    'footer.quickLinks': 'त्वरित लिंक',
    'footer.contactInfo': 'संपर्क जानकारी',
    'footer.newsletter': 'न्यूज़लेटर',
    'footer.newsletterDesc': 'नई सेवाओं और विशेष ऑफर के अपडेट पाने के लिए सब्सक्राइब करें।',
    'footer.subscribe': 'सब्सक्राइब करें',
    'footer.copyright': '© 2024 AJ पावर रेंटल्स। सभी अधिकार सुरक्षित। | विश्वसनीय पावर कभी भी, कहीं भी।',

    // Common
    'common.readMore': 'और पढ़ें',
    'common.getQuote': 'कोटेशन पाएं',
    'common.callNow': 'अभी कॉल करें',
    'common.viewDetails': 'विवरण देखें',
    'common.required': 'आवश्यक',
  },

  te: {
    // Navigation
    'nav.home': 'హోం',
    'nav.about': 'మా గురించి',
    'nav.services': 'సేవలు',
    'nav.blog': 'బ్లాగ్',
    'nav.contact': 'సంప్రదింపు',
    'nav.getQuote': 'కోట్ పొందండి',

    // Company Info
    'company.name': 'AJ పవర్ రెంటల్స్',
    'company.tagline': 'విశ్వసనీయ పవర్ ఎల్లప్పుడూ, ఎక్కడైనా',
    'company.experience': '25+ సంవత్సరాల అనుభవం',
    'company.phone': '+91 7989706474',
    'company.email': 'ajpowerrentals@gmail.com',
    'company.address': 'వెంకట రెడ్డి నగర్, నెల్లూరు, ఆంధ్రప్రదేశ్ 524004',

    // Hero Section
    'hero.title': 'విశ్వసనీయ పవర్',
    'hero.subtitle': 'ఎల్లప్పుడూ, ఎక్కడైనా',
    'hero.description': 'పూర్తి సమయ మద్దతు మరియు అనువైన ప్లాన్‌లతో వృత్తిపరమైన జెనరేటర్ అద్దె సేవలు. మీ కార్యక్రమాలు, నిర్మాణ స్థలాలు మరియు వ్యాపారాలను విశ్వాసంతో నడపండి.',
    'hero.getQuote': 'కోట్ పొందండి',
    'hero.viewServices': 'సేవలు చూడండి',
    'hero.customers': '5000+ సంతృప్త వినియోగదారులు',
    'hero.support': 'పూర్తి సమయ సేవ',

    // Services
    'services.title': 'పూర్తి పవర్ పరిష్కారాలు',
    'services.description': 'చిన్న కార్యక్రమాల నుండి పెద్ద పారిశ్రామిక కార్యకలాపాల వరకు, మేము వృత్తిపరమైన నిర్వహణ మరియు మద్దతు సేవలతో విశ్వసనీయ జెనరేటర్ అద్దెలను అందిస్తాము.',
    'services.rentals': 'జెనరేటర్ అద్దెలు',
    'services.supply': 'సరఫరా మరియు నిర్వహణ',
    'services.consultation': 'నిపుణుల సలహా',
    'services.range': 'అన్ని అనువర్తనాలు మరియు పరిశ్రమలకు 5 KVA నుండి 125 KVA వరకు జెనరేటర్‌ల విస్తృత శ్రేణి.',

    // Benefits
    'benefits.support': 'పూర్తి సమయ మద్దతు',
    'benefits.supportDesc': 'మీ అన్ని పవర్ అవసరాలకు 24 గంటల సాంకేతిక మద్దతు మరియు అత్యవసర ప్రతిస్పందన.',
    'benefits.flexible': 'అనువైన ప్లాన్‌లు',
    'benefits.flexibleDesc': 'మీ ప్రాజెక్ట్ కాలక్రమం మరియు బడ్జెట్‌కు సరిపోయే రోజువారీ, వారంవారీ మరియు నెలవారీ అద్దె ఎంపికలు.',
    'benefits.range': 'KVA యొక్క విస్తృత శ్రేణి',
    'benefits.rangeDesc': 'ప్రతి అనువర్తనం మరియు పవర్ అవసరానికి 5 KVA నుండి 125 KVA వరకు జెనరేటర్‌లు.',
    'benefits.expert': 'నిపుణుల బృందం',
    'benefits.expertDesc': 'ధృవీకరించబడిన సాంకేతిక నిపుణులచే వృత్తిపరమైన ఇన్‌స్టాలేషన్, నిర్వహణ మరియు సలహా సేవలు.',

    // Contact
    'contact.title': 'మీ జెనరేటర్ కోట్ పొందండి',
    'contact.description': 'మా విచారణ ఫారమ్‌ను పూరించండి మరియు 2 గంటల్లోపు అనుకూలీకరించిన కోట్‌ను పొందండి. మా నిపుణులు మీ అవసరాలకు సరైన పవర్ పరిష్కారాన్ని కనుగొనడంలో సహాయం చేస్తారు.',
    'contact.formTitle': 'జెనరేటర్ అద్దె విచారణ',
    'contact.clientName': 'క్లయింట్ పేరు',
    'contact.phone': 'ఫోన్ నంబర్',
    'contact.alternatePhone': 'వైకల్పిక ఫోన్',
    'contact.place': 'స్థానం/ప్రాంతం',
    'contact.startDate': 'ప్రారంభ తేదీ',
    'contact.endDate': 'ముగింపు తేదీ',
    'contact.days': 'రోజుల సంఖ్య',
    'contact.generatorKva': 'అవసరమైన జెనరేటర్ KVA',
    'contact.additional': 'అదనపు అవసరాలు',
    'contact.submit': 'విచారణ పంపండి మరియు కోట్ పొందండి',

    // Footer
    'footer.description': 'మీ వ్యాపార అవసరాలకు విశ్వసనీయ పవర్ పరిష్కారాలు. పూర్తి సమయ మద్దతు మరియు అనువైన ప్లాన్‌లతో వృత్తిపరమైన జెనరేటర్ అద్దెలు.',
    'footer.quickLinks': 'త్వరిత లింకులు',
    'footer.contactInfo': 'సంప్రదింపు సమాచారం',
    'footer.newsletter': 'వార్తాలేఖ',
    'footer.newsletterDesc': 'కొత్త సేవలు మరియు ప్రత్యేక ఆఫర్‌ల అప్‌డేట్‌లను పొందడానికి సబ్‌స్క్రైబ్ చేయండి.',
    'footer.subscribe': 'సబ్‌స్క్రైబ్ చేయండి',
    'footer.copyright': '© 2024 AJ పవర్ రెంటల్స్. అన్ని హక్కులు సురక్షితం. | విశ్వసనీయ పవర్ ఎల్లప్పుడూ, ఎక్కడైనా.',

    // Common
    'common.readMore': 'మరింత చదవండి',
    'common.getQuote': 'కోట్ పొందండి',
    'common.callNow': 'ఇప్పుడే కాల్ చేయండి',
    'common.viewDetails': 'వివరాలు చూడండి',
    'common.required': 'అవసరం',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;