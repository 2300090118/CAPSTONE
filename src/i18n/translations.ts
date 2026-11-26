export type SupportedLanguage = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'ml' | 'mr';

export interface TranslationMap {
  languageName: string;
  navHome: string;
  navSpecialists: string;
  navServices: string;
  navHowItWorks: string;
  navAbout: string;
  navDashboard: string;
  navLogout: string;
  navLogin: string;
  navGetStarted: string;
  navPatientDetails: string;
  navDescribeProblem: string;
  navFindSpecialists: string;
  navRecommendations: string;
  navAppointments: string;
  navConsultations: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  workflowTitle: string;
  workflowStep1: string;
  workflowStep2: string;
  workflowStep3: string;
  workflowStep4: string;
  problemTitle: string;
  problemSubtitle: string;
  stepOf: string;
  problemWhereLabel: string;
  problemWherePlaceholder: string;
  problemFeelingLabel: string;
  problemFeelingPlaceholder: string;
  problemSeverityLabel: string;
  problemStartLabel: string;
  problemAnythingElseLabel: string;
  problemAnythingElsePlaceholder: string;
  problemContinue: string;
  problemFindSpecialist: string;
  problemBack: string;
  optionJustNow: string;
  optionToday: string;
  option1to3Days: string;
  optionMoreWeek: string;
  voiceTap: string;
  voiceListening: string;
  voiceUnsupported: string;
  loadingAnalyzing: string;
  loadingUnderstanding: string;
  loadingFindingRelevant: string;
  loadingFindingBest: string;
  urgentTitle: string;
  urgentMessage: string;
  disclaimer: string;
  recommendationsTitle: string;
  recommendationsBased: string;
  recommendedSpecialist: string;
  whySpecialist: string;
  viewProfile: string;
  bookConsultation: string;
  otherSpecialists: string;
  browseAllSpecialists: string;
  appointmentsTitle: string;
  appointmentsSubtitle: string;
  consultationsTitle: string;
  consultationsSubtitle: string;
  quickAssessment: string;
  needHelp: string;
  voiceMode: string;
  simpleMode: string;
  helpingSomeone: string;
  assistedAssessment: string;
  assistedBanner: string;
  skipOptional: string;
  notSure: string;
  selectArea: string;
  concernPrompt: string;
  severityPrompt: string;
  durationPrompt: string;
  betterWorsePrompt: string;
  optional: string;
  inputCheck: string;
  mismatchTitle: string;
  selectedAnswer: string;
  descriptionMentions: string;
  useAnswer: string;
  safetyPrompt: string;
  immediateHelp: string;
  continueSafely: string;
  urgentCareMessage: string;
  basedOnYourInformation: string;
  validationRequired: string;
}

const en: TranslationMap = {
  languageName: 'English',
  navHome: 'Home',
  navSpecialists: 'Specialists',
  navServices: 'Services',
  navHowItWorks: 'How It Works',
  navAbout: 'About',
  navDashboard: 'Dashboard',
  navLogout: 'Logout',
  navLogin: 'Login',
  navGetStarted: 'Get Started',
  navPatientDetails: 'Patient Details',
  navDescribeProblem: 'Describe a Problem',
  navFindSpecialists: 'Find Specialists',
  navRecommendations: 'Recommendations',
  navAppointments: 'Appointments',
  navConsultations: 'Consultations',
  heroTitle: "Don't Know What's Causing Your Pain?",
  heroSubtitle: "Describe what you're feeling and WellCare can help you find the right type of specialist.",
  heroPrimaryCta: 'Describe Your Problem',
  heroSecondaryCta: 'Find a Specialist',
  workflowTitle: 'How WellCare Helps You',
  workflowStep1: "Describe what you're feeling",
  workflowStep2: 'WellCare understands your concern',
  workflowStep3: 'Find relevant specialists',
  workflowStep4: 'Book a consultation',
  problemTitle: 'Describe Your Problem',
  problemSubtitle: 'Share your concern in simple words. This is for guidance, not diagnosis.',
  stepOf: 'of',
  problemWhereLabel: 'Where does it hurt?',
  problemWherePlaceholder: 'Example: lower back, right knee, neck',
  problemFeelingLabel: 'What are you feeling?',
  problemFeelingPlaceholder: 'Example: I suddenly developed a sharp pain in my right knee while walking.',
  problemSeverityLabel: 'How severe is it?',
  problemStartLabel: 'When did it start?',
  problemAnythingElseLabel: 'Anything else you want us to know? (optional)',
  problemAnythingElsePlaceholder: 'Share any extra detail if needed.',
  problemContinue: 'Continue',
  problemFindSpecialist: 'Find My Specialist',
  problemBack: 'Back',
  optionJustNow: 'Just now',
  optionToday: 'Today',
  option1to3Days: '1-3 days ago',
  optionMoreWeek: 'More than a week ago',
  voiceTap: 'Tap to describe your problem',
  voiceListening: 'Listening...',
  voiceUnsupported: 'Voice input is not available in this browser.',
  loadingAnalyzing: 'Analyzing your description...',
  loadingUnderstanding: 'Understanding your concern...',
  loadingFindingRelevant: 'Finding relevant specialists...',
  loadingFindingBest: 'Finding the best match...',
  urgentTitle: 'Possible Urgent Situation',
  urgentMessage: 'Your responses may indicate a situation that needs immediate professional evaluation. Please seek emergency medical care now.',
  disclaimer: 'This guidance is based on your inputs and is not a medical diagnosis. Please consult a qualified healthcare professional.',
  recommendationsTitle: 'Based On What You Told Us',
  recommendationsBased: 'We found specialists who may be able to help with your concern.',
  recommendedSpecialist: 'Recommended Specialist',
  whySpecialist: 'Why this specialist?',
  viewProfile: 'View Profile',
  bookConsultation: 'Book Consultation',
  otherSpecialists: 'Other Relevant Specialists',
  browseAllSpecialists: 'Browse all specialists',
  appointmentsTitle: 'My Appointments',
  appointmentsSubtitle: 'View and manage your upcoming and past appointments.',
  consultationsTitle: 'Online Consultations',
  consultationsSubtitle: 'Join upcoming consultations and review completed sessions.',
  quickAssessment: 'Quick Assessment',
  needHelp: 'Need help using WellCare?',
  voiceMode: 'Voice Mode',
  simpleMode: 'Simple Mode',
  helpingSomeone: "I'm helping someone",
  assistedAssessment: 'Assisted Assessment',
  assistedBanner: 'Assisted Mode',
  skipOptional: 'Skip optional details',
  notSure: 'Not Sure',
  selectArea: 'Where is the problem?',
  concernPrompt: 'What are you experiencing?',
  severityPrompt: 'How severe is it?',
  durationPrompt: 'When did it start?',
  betterWorsePrompt: 'What makes it better or worse?',
  optional: 'Optional',
  inputCheck: 'Input Validation & Consistency Check',
  mismatchTitle: 'Some of your answers do not match.',
  selectedAnswer: 'You selected',
  descriptionMentions: 'Your description mentions',
  useAnswer: 'Which one should we use?',
  safetyPrompt: 'Do you feel you need immediate medical attention?',
  immediateHelp: 'Yes, I need immediate help',
  continueSafely: 'No, continue',
  urgentCareMessage: 'Please seek urgent professional medical care or contact local emergency services.',
  basedOnYourInformation: 'Based on the information you provided, these specialists may be relevant.',
  validationRequired: 'Please choose an answer before continuing.',
};

const te: TranslationMap = {
  ...en,
  languageName: 'తెలుగు',
  navHome: 'హోమ్',
  navSpecialists: 'నిపుణులు',
  navDashboard: 'డాష్‌బోర్డ్',
  navLogout: 'లాగ్ అవుట్',
  navLogin: 'లాగిన్',
  navPatientDetails: 'రోగి వివరాలు',
  navDescribeProblem: 'సమస్య చెప్పండి',
  navFindSpecialists: 'నిపుణులను కనుగొనండి',
  navAppointments: 'అపాయింట్‌మెంట్లు',
  navConsultations: 'కన్సల్టేషన్లు',
  heroTitle: 'మీ నొప్పి కారణం తెలియడం లేదా?',
  heroSubtitle: 'మీకు ఎలా అనిపిస్తోందో చెప్పండి. సరైన నిపుణుడిని కనుగొనడంలో WellCare సహాయపడుతుంది.',
  heroPrimaryCta: 'సమస్య వివరించండి',
  heroSecondaryCta: 'నిపుణుడిని కనుగొనండి',
  problemTitle: 'మీ సమస్యను చెప్పండి',
  problemWhereLabel: 'ఎక్కడ నొప్పి ఉంది?',
  problemFeelingLabel: 'ఏం అనిపిస్తోంది?',
  problemSeverityLabel: 'ఎంత తీవ్రంగా ఉంది?',
  problemStartLabel: 'ఎప్పుడు ప్రారంభమైంది?',
  problemContinue: 'కొనసాగించండి',
  problemFindSpecialist: 'నా నిపుణుడిని కనుగొనండి',
  problemBack: 'వెనక్కి',
  optionJustNow: 'ఇప్పుడే',
  optionToday: 'ఈరోజు',
  option1to3Days: '1-3 రోజుల క్రితం',
  optionMoreWeek: 'వారానికి మించి',
  voiceTap: 'మీ సమస్యను వాయిస్‌తో చెప్పండి',
  voiceListening: 'వింటోంది...',
  urgentTitle: 'అత్యవసర పరిస్థితి సూచన',
  recommendationsTitle: 'మీరు చెప్పిన వివరాల ఆధారంగా',
  quickAssessment: 'త్వరిత విలువాంకనం',
  needHelp: 'WellCare ఉపయోగించడంలో సహాయం కావాలా?',
  voiceMode: 'వాయిస్ మోడ్',
  simpleMode: 'సరళ మోడ్',
  helpingSomeone: 'నేను ఎవరికైనా సహాయం చేస్తున్నాను',
  assistedAssessment: 'సహాయంతో విలువాంకనం',
  assistedBanner: 'సహాయ మోడ్',
  skipOptional: 'ఐచ్ఛిక వివరాలను దాటించండి',
  notSure: 'నాకు తెలియదు',
  selectArea: 'సమస్య ఎక్కడ ఉంది?',
  concernPrompt: 'మీరు ఏమి అనుభవిస్తున్నారు?',
  severityPrompt: 'ఇది ఎంత తీవ్రంగా ఉంది?',
  durationPrompt: 'ఇది ఎప్పుడు ప్రారంభమైంది?',
  betterWorsePrompt: 'ఇది మెరుగుపరచడానికి లేదా చెడగొట్టడానికి ఏమిటి?',
  optional: 'ఐచ్ఛిక',
  inputCheck: 'ఇన్‌పుట్ ధృవీకరణ & సాంద్రత తనిఖీ',
  mismatchTitle: 'మీ కొన్ని సమాధానాలు సరిపోలడం లేదు.',
  selectedAnswer: 'మీరు ఎంచుకున్నారు',
  descriptionMentions: 'మీ వివరణలో ఉంది',
  useAnswer: 'ఏది ఉపయోగించాలి?',
  safetyPrompt: 'మీకు వెంటనే వైద్య సహాయం అవసరమా?',
  immediateHelp: 'అవును, నాకు వెంటనే సహాయం అవసరం',
  continueSafely: 'లేదు, కొనసాగించండి',
  urgentCareMessage: 'దయచేసి వెంటనే ప్రొఫెషనల్ వైద్య సహాయం పొందండి లేదా స్థానిక అత్యవసర సేవలను సంప్రదించండి.',
  basedOnYourInformation: 'మీరు అందించిన సమాచారానికి ఆధారంగా, ఈ నిపుణులు సంబంధితంగా ఉండవచ్చు.',
  validationRequired: 'జారీ కొనసాగించడానికి ముందు ఒక సమాధానం ఎంచుకోండి.',
};

const hi: TranslationMap = {
  ...en,
  languageName: 'हिन्दी',
  navHome: 'होम',
  navSpecialists: 'विशेषज्ञ',
  navDashboard: 'डैशबोर्ड',
  navLogout: 'लॉगआउट',
  navLogin: 'लॉगिन',
  navPatientDetails: 'रोगी विवरण',
  navDescribeProblem: 'समस्या बताएं',
  navFindSpecialists: 'विशेषज्ञ खोजें',
  navAppointments: 'अपॉइंटमेंट',
  navConsultations: 'कंसल्टेशन',
  heroTitle: 'दर्द का कारण समझ नहीं आ रहा?',
  heroSubtitle: 'आप क्या महसूस कर रहे हैं बताइए, WellCare सही विशेषज्ञ ढूंढने में मदद करेगा।',
  heroPrimaryCta: 'समस्या बताएं',
  heroSecondaryCta: 'विशेषज्ञ खोजें',
  problemTitle: 'अपनी समस्या बताएं',
  problemWhereLabel: 'दर्द कहां है?',
  problemFeelingLabel: 'क्या महसूस हो रहा है?',
  problemSeverityLabel: 'दर्द कितना है?',
  problemStartLabel: 'कब शुरू हुआ?',
  problemContinue: 'आगे बढ़ें',
  problemFindSpecialist: 'मेरा विशेषज्ञ खोजें',
  problemBack: 'वापस',
  optionJustNow: 'अभी',
  optionToday: 'आज',
  option1to3Days: '1-3 दिन पहले',
  optionMoreWeek: 'एक सप्ताह से अधिक',
  voiceTap: 'अपनी समस्या बोलकर बताएं',
  voiceListening: 'सुन रहे हैं...',
  urgentTitle: 'संभावित आपात स्थिति',
  recommendationsTitle: 'आपकी जानकारी के आधार पर',
};

const ta: TranslationMap = {
  ...en,
  languageName: 'தமிழ்',
  navHome: 'முகப்பு',
  navSpecialists: 'நிபுணர்கள்',
  navDashboard: 'டாஷ்போர்டு',
  navPatientDetails: 'நோயாளர் விவரங்கள்',
  navDescribeProblem: 'பிரச்சனையை சொல்லுங்கள்',
  problemWhereLabel: 'எங்கு வலி இருக்கிறது?',
  problemFeelingLabel: 'என்ன உணர்கிறீர்கள்?',
  problemFindSpecialist: 'எனக்கு பொருத்தமான நிபுணரை கண்டுபிடிக்கவும்',
  heroTitle: 'உங்கள் வலிக்கு காரணம் தெரியவில்லையா?',
};

const kn: TranslationMap = {
  ...en,
  languageName: 'ಕನ್ನಡ',
  navHome: 'ಮುಖಪುಟ',
  navSpecialists: 'ತಜ್ಞರು',
  navDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  navPatientDetails: 'ರೋಗಿಯ ವಿವರಗಳು',
  navDescribeProblem: 'ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ',
  problemWhereLabel: 'ಎಲ್ಲಿ ನೋವು ಇದೆ?',
  problemFeelingLabel: 'ನೀವು ಏನು ಅನುಭವಿಸುತ್ತಿದ್ದೀರಿ?',
  problemFindSpecialist: 'ನನಗೆ ಸೂಕ್ತ ತಜ್ಞರನ್ನು ಹುಡುಕಿ',
  heroTitle: 'ನೋವಿನ ಕಾರಣ ತಿಳಿದಿಲ್ಲವೇ?',
};

const ml: TranslationMap = {
  ...en,
  languageName: 'മലയാളം',
  navHome: 'ഹോം',
  navSpecialists: 'വിദഗ്ധർ',
  navDashboard: 'ഡാഷ്ബോർഡ്',
  navPatientDetails: 'രോഗിയുടെ വിവരങ്ങൾ',
  navDescribeProblem: 'പ്രശ്നം വിവരിക്കുക',
  problemWhereLabel: 'എവിടെയാണ് വേദന?',
  problemFeelingLabel: 'നിങ്ങൾ എന്താണ് അനുഭവിക്കുന്നത്?',
  problemFindSpecialist: 'എനിക്ക് അനുയോജ്യമായ വിദഗ്ധനെ കണ്ടെത്തൂ',
  heroTitle: 'വേദനയുടെ കാരണം അറിയില്ലേ?',
};

const mr: TranslationMap = {
  ...en,
  languageName: 'मराठी',
  navHome: 'मुख्यपृष्ठ',
  navSpecialists: 'तज्ञ',
  navDashboard: 'डॅशबोर्ड',
  navPatientDetails: 'रुग्ण तपशील',
  navDescribeProblem: 'समस्या सांगा',
  problemWhereLabel: 'दुखत कुठे आहे?',
  problemFeelingLabel: 'तुम्हाला काय जाणवत आहे?',
  problemFindSpecialist: 'माझा तज्ञ शोधा',
  heroTitle: 'दुखण्याचे कारण समजत नाही का?',
};

export const translations: Record<SupportedLanguage, TranslationMap> = {
  en,
  te,
  hi,
  ta,
  kn,
  ml,
  mr,
};

export const languageOptions: Array<{ code: SupportedLanguage; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'Telugu' },
  { code: 'hi', label: 'Hindi' },
  { code: 'ta', label: 'Tamil' },
  { code: 'kn', label: 'Kannada' },
  { code: 'ml', label: 'Malayalam' },
  { code: 'mr', label: 'Marathi' },
];
