import { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../i18n/i18n.js'; // Import the i18n instance

// Translation data
const translations = {
  en: {
    fieldWisdom: 'FieldWisdom',
    welcomeBack: 'Welcome Back',
    signInContinue: 'Sign in to continue to FieldWisdom',
    emailAddress: 'Email Address',
    enterEmail: 'Enter your email',
    password: 'Password',
    enterPassword: 'Enter your password',
    role: 'Role',
    admin: 'Admin',
    juniorTechnician: 'Junior Technician',
    experiencedTechnician: 'Experienced Technician',
    signIn: 'Sign In',
    signingIn: 'Signing in...',
    home: 'Home',
    forgotPassword: 'Forgot Password?',
    dontHaveAccount: "Don't have an account?",
    signUp: 'Sign Up',
    rememberMe: 'Remember me',
    demoCredentials: 'Demo Credentials',
    passwordAny: 'Password: any (demo)',
    dashboard: 'Dashboard',
    analytics: 'Analytics',
    knowledgeSearch: 'Knowledge Search',
    searchKnowledgeBase: 'Search Knowledge Base',
    describeIssue: 'Describe your issue or search for knowledge...',
    searching: 'Searching...',
    search: 'Search',
    textSearch: 'Text Search',
    voiceSearch: 'Voice Search',
    imageSearch: 'Image Search',
    searchTips: 'Search Tips',
    searchResults: 'Search Results',
    knowledgeDetails: 'Knowledge Details',
    solution: 'Solution',
    tags: 'Tags',
    wasHelpful: 'Was this helpful?',
    yes: 'Yes',
    no: 'No',
    suggestImprovement: 'Suggest Improvement',
    bookmark: 'Bookmark',
    immediateHelp: 'Immediate Help',
    expertEmergencyDispatch: 'Expert Emergency Dispatch',
    searchPlaceholderVoice: 'Click voice button to speak...',
    searchPlaceholderImage: 'Upload an image or describe what you see...',
  },
  hi: {
    fieldWisdom: 'फील्डविज़डम',
    welcomeBack: 'स्वागत है वापस',
    signInContinue: 'फील्डविज़डम में जारी रखने के लिए साइन इन करें',
    emailAddress: 'ईमेल पता',
    enterEmail: 'अपना ईमेल दर्ज करें',
    password: 'पासवर्ड',
    enterPassword: 'अपना पासवर्ड दर्ज करें',
    role: 'भूमिका',
    admin: 'प्रशासक',
    juniorTechnician: 'जूनियर तकनीशियन',
    experiencedTechnician: 'अनुभवी तकनीशियन',
    signIn: 'साइन इन',
    signingIn: 'साइन इन हो रहे हैं...',
    home: 'होम',
    forgotPassword: 'पासवर्ड भूल गए?',
    dontHaveAccount: 'खाता नहीं है?',
    signUp: 'साइन अप',
    rememberMe: 'मुझे याद रखें',
    demoCredentials: 'डेमो क्रेडेंशियल्स',
    passwordAny: 'पासवर्ड: कोई भी (डेमो)',
    dashboard: 'डैशबोर्ड',
    analytics: 'विश्लेषण',
    knowledgeSearch: 'ज्ञान खोज',
    searchKnowledgeBase: 'ज्ञान आधार खोजें',
    describeIssue: 'अपनी समस्या का वर्णन करें या ज्ञान खोजें...',
    searching: 'खोज रहे हैं...',
    search: 'खोजें',
    textSearch: 'टेक्स्ट खोज',
    voiceSearch: 'आवाज खोज',
    imageSearch: 'छवि खोज',
    searchTips: 'खोज टिप्स',
    searchResults: 'खोज परिणाम',
    knowledgeDetails: 'ज्ञान विवरण',
    solution: 'समाधान',
    tags: 'टैग्स',
    wasHelpful: 'क्या यह सहायक था?',
    yes: 'हाँ',
    no: 'नहीं',
    suggestImprovement: 'सुधार सुझाएं',
    bookmark: 'बुकमार्क',
    immediateHelp: 'तत्काल सहायता',
    expertEmergencyDispatch: 'विशेषज्ञ आपातकालीन प्रेषण',
    searchPlaceholderVoice: 'बोलने के लिए वॉयस बटन पर क्लिक करें...',
    searchPlaceholderImage: 'एक छवि अपलोड करें या वर्णन करें...',
  },
  mr: {
    fieldWisdom: 'फील्डविज़डम',
    welcomeBack: 'स्वागत परताना',
    signInContinue: 'फील्डविज़डम ला चालू ठेवण्यासाठी साइन इन करा',
    emailAddress: 'ईमेल पत्ता',
    enterEmail: 'तुमचा ईमेल टाका',
    password: 'पासवर्ड',
    enterPassword: 'तुमचा पासवर्ड टाका',
    role: 'भूमिका',
    admin: 'प्रशासक',
    juniorTechnician: 'जूनियर तंत्रविशारद',
    experiencedTechnician: 'अनुभवी तंत्रविशारद',
    signIn: 'साइन इन',
    signingIn: 'साइन इन होत आहे...',
    home: 'मुख्यपृष्ठ',
    forgotPassword: 'पासवर्ड विसरलात?',
    dontHaveAccount: 'खाते नाही आहे?',
    signUp: 'साइन अप',
    rememberMe: 'मला लक्षात ठेवा',
    demoCredentials: 'डेमो क्रेडेंशियल्स',
    passwordAny: 'पासवर्ड: कोणतेही (डेमो)',
    dashboard: 'डॅशबोर्ड',
    analytics: 'विश्लेषण',
    knowledgeSearch: 'ज्ञान शोध',
    searchKnowledgeBase: 'ज्ञान आधार शोधा',
    describeIssue: 'तुमची समस्या वर्णन करा किंवा ज्ञान शोधा...',
    searching: 'शोधत आहे...',
    search: 'शोधा',
    textSearch: 'मजकूर शोध',
    voiceSearch: 'अवाज शोध',
    imageSearch: 'चित्र शोध',
    searchTips: 'शोध टिप्स',
    searchResults: 'शोध निकाल',
    knowledgeDetails: 'ज्ञान तपशील',
    solution: 'उपाय',
    tags: 'टॅग्स',
    wasHelpful: 'हे उपयुक्त होते का?',
    yes: 'होय',
    no: 'नाही',
    suggestImprovement: 'सुधारणा सुचवा',
    bookmark: 'बुकमार्क',
    immediateHelp: 'तात्काळ मदत',
    expertEmergencyDispatch: 'तज्ज्ञ आणीबाणी पाठवणे',
    searchPlaceholderVoice: 'बोलण्यासाठी व्हॉईस बटणावर क्लिक करा...',
    searchPlaceholderImage: 'एका प्रतिमेचे आधारीत किंवा वर्णन करा...',
  },
};

// Language context
const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('selectedLanguage') || 'en';
  });

  // Effect to sync state with i18next engine
  useEffect(() => {
    i18n.changeLanguage(language);
    localStorage.setItem('selectedLanguage', language);
  }, [language]);

  const translate = (key, lang = language) => {
    return translations[lang]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translate }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);