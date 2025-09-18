export const languages = {
  en: { name: 'English' },
  hi: { name: 'हिन्दी' }, // Hindi
  kn: { name: 'ಕನ್ನಡ' },   // Kannada
  pa: { name: 'ਪੰਜਾਬੀ' }, // Punjabi
};

export type Language = keyof typeof languages;

const en = {
  // General
  'settings': 'Settings',
  'logout': 'Logout',
  'dashboard': 'Dashboard',
  'student': 'Student',
  'teacher': 'Teacher',
  'role': 'Role',
  'submit': 'Submit',
  'sending': 'Sending...',
  'error_try_again': 'An error occurred. Please try again.',
  'loading': 'Loading...',
  'go_to_page': 'Go',

  // Login
  'welcome_back': 'Welcome back',
  'login_title': 'Welcome to LearnSphere',
  'login_subtitle': 'Sign in to continue your learning journey.',
  'email_label': 'Email Address',
  'password_label': 'Password',
  'login_button': 'Login / Sign Up',
  'select_role': 'Select your role',

  // Sidebar
  'lessons': 'Lessons',
  'quizzes': 'Quizzes',
  'progress_dashboard': 'Progress',
  'broadcasts_news': 'Broadcasts',
  'classroom_chat': 'Chat',
  'mesh_coverage': 'Mesh Status',
  'futuristic_vision': 'Future Vision',
  'ar_vr_learning': 'AR/VR Learning',
  'ai_recommendations': 'AI Recommendations',
  'blockchain_certificates': 'Blockchain Certificates',
  
  // Dashboard
  'quick_access': 'Quick Access',

  // Teacher Dashboard
  'manage_quizzes': 'Manage Quizzes',
  'class_analytics': 'Class Analytics',

  // Broadcasts
  'broadcast_message_placeholder': 'Type your announcement here...',
  'send_broadcast': 'Send Broadcast',
  'emergency_broadcast': 'EMERGENCY BROADCAST',
  'admin_review_prompt': 'AI analysis suggests this might be an emergency. Please review before sending.',

  // Settings
  'language': 'Language',
  'theme': 'Theme',
  'light_mode': 'Light',
  'dark_mode': 'Dark',
  'system_mode': 'System',
};

// NOTE: The following are placeholder translations and may not be accurate.
const hi = {
  'settings': 'सेटिंग्स',
  'logout': 'लॉग आउट',
  'dashboard': 'डैशबोर्ड',
  'student': 'छात्र',
  'teacher': 'शिक्षक',
  'role': 'भूमिका',
  'submit': 'प्रस्तुत करें',
  'sending': 'भेज रहा है...',
  'login_title': 'लर्नस्फीयर में आपका स्वागत है',
  'email_label': 'ईमेल पता',
  'password_label': 'पासवर्ड',
  'login_button': 'लॉग इन / साइन अप',
  'select_role': 'अपनी भूमिका चुनें',
  'lessons': 'पाठ',
  'quizzes': 'प्रश्नोत्तरी',
  'progress_dashboard': 'प्रगति',
  'broadcasts_news': 'प्रसारण',
  'classroom_chat': 'चैट',
  'mesh_coverage': 'मेश स्थिति',
  'futuristic_vision': 'भविष्य की दृष्टि',
  'ar_vr_learning': 'एआर/वीआर सीखना',
  'ai_recommendations': 'एआई सिफारिशें',
  'blockchain_certificates': 'ब्लॉकचेन प्रमाण पत्र',
  'language': 'भाषा',
  'theme': 'थीम',
  'light_mode': 'लाइट',
  'dark_mode': 'डार्क',
  'emergency_broadcast': 'आपातकालीन प्रसारण',
};

const kn = {
  'settings': 'ಸಟ್ಟಿಂಗ್ಸ್',
  'logout': 'ಲಾಗ್ ಔಟ್',
  'dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  'student': 'ವಿದ್ಯಾರ್ಥಿ',
  'teacher': 'ಶಿಕ್ಷಕ',
  'role': 'ಪಾತ್ರ',
  'submit': 'ಸಲ್ಲಿಸಿ',
  'sending': 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
  'login_title': 'ಲರ್ನ್‌ಸ್ಪಿಯರ್‌ಗೆ ಸ್ವಾಗತ',
  'email_label': 'ಇಮೇಲ್ ವಿಳಾಸ',
  'password_label': 'ಪಾಸ್ವರ್ಡ್',
  'login_button': 'ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್',
  'select_role': 'ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  'lessons': 'ಪಾಠಗಳು',
  'quizzes': 'ರಸಪ್ರಶ್ನೆಗಳು',
  'progress_dashboard': 'ಪ್ರಗತಿ',
  'broadcasts_news': 'ಪ್ರಸಾರಗಳು',
  'classroom_chat': 'ಚಾಟ್',
  'mesh_coverage': 'ಮೆಶ್ ಸ್ಥಿತಿ',
  'futuristic_vision': 'ಭವಿಷ್ಯದ ದೃಷ್ಟಿ',
  'ar_vr_learning': 'ಎಆರ್/ವಿಆರ್ ಕಲಿಕೆ',
  'ai_recommendations': 'ಎಐ ಶಿಫಾರಸುಗಳು',
  'blockchain_certificates': 'ಬ್ಲಾಕ್‌ಚೈನ್ ಪ್ರಮಾಣಪತ್ರಗಳು',
  'language': 'ಭಾಷೆ',
  'theme': 'ಥೀಮ್',
  'light_mode': 'ಬೆಳಕು',
  'dark_mode': 'ಡಾರ್ಕ್',
  'emergency_broadcast': 'ತುರ್ತು ಪ್ರಸಾರ',
};

const pa = {
  'settings': 'ਸੈਟਿੰਗਜ਼',
  'logout': 'ਲੌਗ ਆਊਟ',
  'dashboard': 'ਡੈਸ਼ਬੋਰਡ',
  'student': 'ਵਿਦਿਆਰਥੀ',
  'teacher': 'ਅਧਿਆਪਕ',
  'role': 'ਭੂਮਿਕਾ',
  'submit': 'ਜਮ੍ਹਾਂ ਕਰੋ',
  'sending': 'ਭੇਜ ਰਿਹਾ ਹੈ...',
  'login_title': 'ਲਰਨਸਫੀਅਰ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ',
  'email_label': 'ਈ - ਮੇਲ ਪਤਾ',
  'password_label': 'ਪਾਸਵਰਡ',
  'login_button': 'ਲਾਗਇਨ / ਸਾਈਨ ਅੱਪ',
  'select_role': 'ਆਪਣੀ ਭੂਮਿਕਾ ਚੁਣੋ',
  'lessons': 'ਪਾਠ',
  'quizzes': 'ਕਵਿਜ਼',
  'progress_dashboard': 'ਤਰੱਕੀ',
  'broadcasts_news': 'ਪ੍ਰਸਾਰਣ',
  'classroom_chat': 'ਚੈਟ',
  'mesh_coverage': 'ਮੈਸ਼ ਸਥਿਤੀ',
  'futuristic_vision': 'ਭਵਿੱਖ ਦੀ ਦ੍ਰਿਸ਼ਟੀ',
  'ar_vr_learning': 'ਏਆਰ/ਵੀਆਰ ਲਰਨਿੰਗ',
  'ai_recommendations': 'ਏਆਈ ਸਿਫਾਰਸ਼ਾਂ',
  'blockchain_certificates': 'ਬਲਾਕਚੈਨ ਸਰਟੀਫਿਕੇਟ',
  'language': 'ਭਾਸ਼ਾ',
  'theme': 'ਥੀਮ',
  'light_mode': 'ਲਾਈਟ',
  'dark_mode': 'ਡਾਰਕ',
  'emergency_broadcast': 'ਐਮਰਜੈਂਸੀ ਪ੍ਰਸਾਰਣ',
};


export const translations = {
  en,
  hi,
  kn,
  pa,
};

// Create a union type of all keys
type EnglishTranslations = typeof en;
export type TranslationKey = keyof EnglishTranslations;
