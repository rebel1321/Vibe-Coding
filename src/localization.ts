import { SupportedLanguage } from "./types";

export interface AppTranslations {
  appTitle: string;
  appSubtitle: string;
  formTitle: string;
  formSubtitle: string;
  labelName: string;
  labelDob: string;
  labelTob: string;
  labelPob: string;
  labelGender: string;
  labelLanguage: string;
  genderMale: string;
  genderFemale: string;
  genderOther: string;
  placeholderName: string;
  placeholderPob: string;
  btnSubmit: string;
  btnLoading: string[];
  tabProfile: string;
  tabPredictions: string;
  tabKundali: string;
  tabMuhurat: string;
  cardSunSign: string;
  cardMoonSign: string;
  cardNakshatra: string;
  cardLagna: string;
  cardRulingPlanet: string;
  cardLuckyColor: string;
  cardLuckyNumber: string;
  predictionGeneral: string;
  predictionCareer: string;
  predictionHealth: string;
  predictionRelationships: string;
  predictionRemedy: string;
  muhuratActivity: string;
  muhuratStatus: string;
  muhuratTime: string;
  chartHeading: string;
  chartSubheading: string;
  chartDisclaimer: string;
  reConsultBtn: string;
  requiredError: string;
  fetchError: string;
}

export const translations: Record<SupportedLanguage, AppTranslations> = {
  en: {
    appTitle: "Vedic Astrology Horizon",
    appSubtitle: "Discover your destiny and daily fortune through sacred Indian Vedic calculations",
    formTitle: "Enter Birth Details",
    formSubtitle: "Provide accurate birth details for precise planetary alignment calculations",
    labelName: "Full Name",
    labelDob: "Date of Birth",
    labelTob: "Time of Birth",
    labelPob: "Place of Birth",
    labelGender: "Gender",
    labelLanguage: "Preferred Language",
    genderMale: "Male",
    genderFemale: "Female",
    genderOther: "Other",
    placeholderName: "Enter your full name",
    placeholderPob: "e.g., Bengaluru, Karnataka, India",
    btnSubmit: "Calculate Destiny & Kundali",
    btnLoading: [
      "Consulting the celestial positions...",
      "Calculating Sidereal planetary movements...",
      "Drawing your Lagna Kundali...",
      "Reading Vedic daily fortune scriptures..."
    ],
    tabProfile: "Cosmic Profile",
    tabPredictions: "Daily Fortune",
    tabKundali: "Birth Chart (Kundali)",
    tabMuhurat: "Shubh Muhurat",
    cardSunSign: "Sun Sign (Surya Rashi)",
    cardMoonSign: "Moon Sign (Chandra Rashi)",
    cardNakshatra: "Birth Star (Nakshatra)",
    cardLagna: "Ascendant (Lagna)",
    cardRulingPlanet: "Ruling Planet",
    cardLuckyColor: "Auspicious Color",
    cardLuckyNumber: "Lucky Number",
    predictionGeneral: "General Horoscope",
    predictionCareer: "Wealth & Career",
    predictionHealth: "Health & Vitality",
    predictionRelationships: "Relationships & Family",
    predictionRemedy: "Sacred Vedic Remedy",
    muhuratActivity: "Recommended Activity",
    muhuratStatus: "Vibe",
    muhuratTime: "Auspicious Time Range",
    chartHeading: "Vedic Lagna Kundali (D1 Chart)",
    chartSubheading: "Traditional North Indian Diamond Chart with Lahiri Ayanamsha placements. Houses are fixed counter-clockwise starting from the top central diamond (1st House). Numbers show the Rashi signs.",
    chartDisclaimer: "Note: The planetary alignments are generated using Gemini AI. It calculates Vedic Sidereal positions which vary from Western tropical charts.",
    reConsultBtn: "Recalculate Another Chart",
    requiredError: "Please fill in all the details correctly.",
    fetchError: "Failed to connect to the cosmic oracle. Please ensure your API key is configured and try again."
  },
  hi: {
    appTitle: "वैदिक ज्योतिष क्षितिज",
    appSubtitle: "पवित्र भारतीय वैदिक गणनाओं के माध्यम से अपने भाग्य और दैनिक फल की खोज करें",
    formTitle: "जन्म विवरण दर्ज करें",
    formSubtitle: "सटीक ग्रहों के संरेखण की गणना के लिए सटीक जन्म विवरण प्रदान करें",
    labelName: "पूरा नाम",
    labelDob: "जन्म तिथि",
    labelTob: "जन्म का समय",
    labelPob: "जन्म स्थान",
    labelGender: "लिंग",
    labelLanguage: "पसंदीदा भाषा",
    genderMale: "पुरुष",
    genderFemale: "महिला",
    genderOther: "अन्य",
    placeholderName: "अपना पूरा नाम दर्ज करें",
    placeholderPob: "उदा. बेंगलुरु, कर्नाटक, भारत",
    btnSubmit: "भाग्य और कुंडली की गणना करें",
    btnLoading: [
      "आकाशीय ग्रहों की स्थिति का अध्ययन किया जा रहा है...",
      "ग्रहों के निरयण संरेखण की गणना की जा रही है...",
      "आपकी लग्न कुंडली तैयार की जा रही है...",
      "वैदिक दैनिक भाग्यग्रंथों का विश्लेषण किया जा रहा है..."
    ],
    tabProfile: "ब्रह्मांडीय प्रोफ़ाइल",
    tabPredictions: "दैनिक भाग्यफल",
    tabKundali: "जन्म कुंडली (डी-1)",
    tabMuhurat: "शुभ मुहूर्त",
    cardSunSign: "सूर्य राशि",
    cardMoonSign: "चन्द्र राशि",
    cardNakshatra: "जन्म नक्षत्र",
    cardLagna: "लग्न (Ascendant)",
    cardRulingPlanet: "स्वामी ग्रह",
    cardLuckyColor: "शुभ रंग",
    cardLuckyNumber: "शुभ अंक",
    predictionGeneral: "सामान्य राशिफल",
    predictionCareer: "धन और करियर",
    predictionHealth: "स्वास्थ्य और ऊर्जा",
    predictionRelationships: "रिश्ते और परिवार",
    predictionRemedy: "पवित्र वैदिक उपाय",
    muhuratActivity: "अनुशंसित गतिविधि",
    muhuratStatus: "प्रभाव",
    muhuratTime: "शुभ समय सीमा",
    chartHeading: "वैदिक लग्न कुंडली (डी1 चार्ट)",
    chartSubheading: "लाहिड़ी अयनांश के साथ पारंपरिक उत्तर भारतीय हीरा शैली कुंडली। शीर्ष मध्य भाग (प्रथम भाव) से वामावर्त भाव निश्चित होते हैं। अंक राशियों को दर्शाते हैं।",
    chartDisclaimer: "नोट: ग्रहों का संरेखण जेमिनी एआई का उपयोग करके अनुमानित है। यह वैदिक निरयण गणनाओं पर आधारित है जो पश्चिमी उष्णकटिबंधीय कुंडली से भिन्न होती हैं।",
    reConsultBtn: "अन्य कुंडली की गणना करें",
    requiredError: "कृपया सभी विवरण सही ढंग से भरें।",
    fetchError: "ब्रह्मांडीय भविष्यवाणी से संपर्क विफल रहा। कृपया सुनिश्चित करें कि आपकी एपीआई कुंजी कॉन्फ़िगर है और पुनः प्रयास करें।"
  },
  kn: {
    appTitle: "ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ ದಿಗಂತ",
    appSubtitle: "ಪವಿತ್ರ ಭಾರತೀಯ ವೈದಿಕ ಗಣನೆಗಳ ಮೂಲಕ ನಿಮ್ಮ ದೈನಂದಿನ ಅದೃಷ್ಟ ಮತ್ತು ಭವಿಷ್ಯವನ್ನು ಕಂಡುಕೊಳ್ಳಿ",
    formTitle: "ಜನನ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ",
    formSubtitle: "ನಿಖರವಾದ ಗ್ರಹಗಳ ಜೋಡಣೆ ಲೆಕ್ಕಾಚಾರಕ್ಕಾಗಿ ನಿಖರವಾದ ಜನನ ವಿವರಗಳನ್ನು ಒದಗಿಸಿ",
    labelName: "ಪೂರ್ಣ ಹೆಸರು",
    labelDob: "ಹುಟ್ಟಿದ ದಿನಾಂಕ",
    labelTob: "ಹುಟ್ಟಿದ ಸಮಯ",
    labelPob: "ಹುಟ್ಟಿದ ಸ್ಥಳ",
    labelGender: "ಲಿಂಗ",
    labelLanguage: "ಆದ್ಯತೆಯ ಭಾಷೆ",
    genderMale: "ಪುರುಷ",
    genderFemale: "ಮಹಿಳೆ",
    genderOther: "ಇತರ",
    placeholderName: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    placeholderPob: "ಉದಾಹರಣೆಗೆ, ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ, ಭಾರತ",
    btnSubmit: "ಅದೃಷ್ಟ ಮತ್ತು ಕುಂಡಲಿ ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ",
    btnLoading: [
      "ಖಗೋಳ ಗ್ರಹಗಳ ಸ್ಥಿತಿಯನ್ನು ಅಧ್ಯಯನ ಮಾಡಲಾಗುತ್ತಿದೆ...",
      "ಗ್ರಹಗಳ ಚಲನೆಯನ್ನು ವೈದಿಕ ಪದ್ಧತಿಯಲ್ಲಿ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ...",
      "ನಿಮ್ಮ ಲಗ್ನ ಕುಂಡಲಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...",
      "ವೈದಿಕ ದಿನಭವಿಷ್ಯ ಗ್ರಂಥಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ..."
    ],
    tabProfile: "ವಿಶ್ವ ಪ್ರೊಫೈಲ್",
    tabPredictions: "ದೈನಂದಿನ ಭವಿಷ್ಯ",
    tabKundali: "ಜನನ ಕುಂಡಲಿ (D1)",
    tabMuhurat: "ಶುಭ ಮುಹೂರ್ತ",
    cardSunSign: "ಸೂರ್ಯ ರಾಶಿ",
    cardMoonSign: "ಚಂದ್ರ ರಾಶಿ",
    cardNakshatra: "ಜನ್ಮ ನಕ್ಷತ್ರ",
    cardLagna: "ಲಗ್ನ (Ascendant)",
    cardRulingPlanet: "ಅಧಿಪತಿ ಗ್ರಹ",
    cardLuckyColor: "ಶುಭ ಬಣ್ಣ",
    cardLuckyNumber: "ಅದೃಷ್ಟ ಸಂಖ್ಯೆ",
    predictionGeneral: "ಸಾಮಾನ್ಯ ರಾಶಿಫಲ",
    predictionCareer: "ಧನ ಮತ್ತು ವೃತ್ತಿಜೀವನ",
    predictionHealth: "ಆರೋಗ್ಯ ಮತ್ತು ಶಕ್ತಿ",
    predictionRelationships: "ಸಂಬಂಧಗಳು ಮತ್ತು ಕುಟುಂಬ",
    predictionRemedy: "ಪವಿತ್ರ ವೈದಿಕ ಪರಿಹಾರ",
    muhuratActivity: "ಶಿಫಾರಸು ಮಾಡಿದ ಚಟುವಟಿಕೆ",
    muhuratStatus: "ಪ್ರಭಾವ",
    muhuratTime: "ಶುಭ ಸಮಯದ ಅವಧಿ",
    chartHeading: "ವೈದಿಕ ಲಗ್ನ ಕುಂಡಲಿ (D1 ಚಾರ್ಟ್)",
    chartSubheading: "ಲಹರಿ ಅಯನಾಂಶ ಹೊಂದಿರುವ ಸಾಂಪ್ರದಾಯಿಕ ಉತ್ತರ ಭಾರತದ ವಜ್ರ ಶೈಲಿ ಕುಂಡಲಿ. ಮೇಲಿನ ಮಧ್ಯಭಾಗದಿಂದ (ಮೊದಲ ಮನೆ) ಪ್ರದಕ್ಷಿಣೆಯಲ್ಲದ ದಿಕ್ಕಿನಲ್ಲಿ ಮನೆಗಳು ನಿಶ್ಚಿತವಾಗಿರುತ್ತವೆ. ಸಂಖ್ಯೆಗಳು ರಾಶಿಗಳನ್ನು ಸೂಚಿಸುತ್ತವೆ.",
    chartDisclaimer: "ಗಮನಿಸಿ: ಗ್ರಹಗಳ ಜೋಡಣೆಯನ್ನು ಜೆಮಿನಿ ಎಐ ಬಳಸಿ ಅಂದಾಜಿಸಲಾಗಿದೆ. ಇದು ಪಾಶ್ಚಾತ್ಯ ಜಾತಕಗಳಿಗಿಂತ ಭಿನ್ನವಾಗಿರುವ ವೈದಿಕ ನಿರಯಣ ಗಣನೆಗಳನ್ನು ಆಧರಿಸಿದೆ.",
    reConsultBtn: "ಮತ್ತೊಂದು ಜಾತಕ ಲೆಕ್ಕಹಾಕಿ",
    requiredError: "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಸರಿಯಾಗಿ ಭರ್ತಿ ಮಾಡಿ.",
    fetchError: "ಬ್ರಹ್ಮಾಂಡದ ಭವಿಷ್ಯ ನುಡಿಯುವವರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಎಪಿಐ ಕೀಲಿಯನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ."
  },
  ta: {
    appTitle: "வேத ஜோதிட திசைகள்",
    appSubtitle: "புனிதமான இந்திய வேதக் கணிப்புகளின் மூலம் உங்கள் விதி மற்றும் தினசரி பலன்களைக் கண்டறியுங்கள்",
    formTitle: "பிறப்பு விவரங்களை உள்ளிடவும்",
    formSubtitle: "துல்லியமான கிரக அமைப்புகளின் கணக்கீட்டிற்கு சரியான பிறப்பு விவரங்களை வழங்கவும்",
    labelName: "முழு பெயர்",
    labelDob: "பிறந்த தேதி",
    labelTob: "பிறந்த நேரம்",
    labelPob: "பிறந்த இடம்",
    labelGender: "பாலினம்",
    labelLanguage: "விருப்பமான மொழி",
    genderMale: "ஆண்",
    genderFemale: "பெண்",
    genderOther: "இதர",
    placeholderName: "உங்கள் முழு பெயரை உள்ளிடவும்",
    placeholderPob: "உதாரணமாக, பெங்களூரு, கர்நாடகா, இந்தியா",
    btnSubmit: "விதி மற்றும் ஜாதகத்தை கணிக்குக",
    btnLoading: [
      "விண்ணுலக கிரக நிலைகள் ஆராயப்படுகின்றன...",
      "கிரகங்களின் வேத கணிப்புகள் கணக்கிடப்படுகின்றன...",
      "உங்கள் லக்ன ஜாதக கட்டம் வரையப்படுகிறது...",
      "வேத தினசரி பலன் சாஸ்திரங்கள் பகுப்பாய்வு செய்யப்படுகின்றன..."
    ],
    tabProfile: "பிரபஞ்ச விவரக்குறிப்பு",
    tabPredictions: "தினசரி பலன்கள்",
    tabKundali: "பிறப்பு ஜாதகம் (D1)",
    tabMuhurat: "சுப முகூர்த்தம்",
    cardSunSign: "சூரிய ராசி",
    cardMoonSign: "சந்திர ராசி",
    cardNakshatra: "பிறந்த நட்சத்திரம்",
    cardLagna: "லக்னம் (Ascendant)",
    cardRulingPlanet: "ஆதிக்கம் செலுத்தும் கிரகம்",
    cardLuckyColor: "அதிர்ஷ்ட நிறம்",
    cardLuckyNumber: "அதிர்ஷ்ட எண்",
    predictionGeneral: "பொதுவான பலன்",
    predictionCareer: "செல்வம் & தொழில்",
    predictionHealth: "உடல்நலம் & முக்கியத்துவம்",
    predictionRelationships: "உறவுகள் & குடும்பம்",
    predictionRemedy: "புனித வேத பரிகாரம்",
    muhuratActivity: "பரிந்துரைக்கப்பட்ட செயல்பாடு",
    muhuratStatus: "தாக்கம்",
    muhuratTime: "சுப நேர வரம்பு",
    chartHeading: "வேத லக்ன ஜாதகம் (D1 கட்டம்)",
    chartSubheading: "லஹிரி அயனாம்சத்துடன் கூடிய பாரம்பரிய வட இந்திய வைர வடிவ ஜாதக கட்டம். மேல் மையப் பகுதியிலிருந்து (முதல் வீடு) இடஞ்சுழியாக வீடுகள் நிலையானவை. எண்கள் ராசிகளைக் குறிக்கின்றன.",
    chartDisclaimer: "குறிப்பு: கிரகங்களின் சேர்க்கை ஜெமினி AI ஐப் பயன்படுத்தி தோராயமாக கணக்கிடப்படுகிறது. இது மேற்கத்திய ஜாதகங்களில் இருந்து மாறுபடும் வேத நிலைகளின் அடிப்படையிலானது.",
    reConsultBtn: "மற்றொரு ஜாதகத்தை கணக்கிடுக",
    requiredError: "தயவுசெய்து அனைத்து விவரங்களையும் சரியாக நிரப்பவும்.",
    fetchError: "பிரபஞ்ச ஜோதிடருடன் தொடர்பு கொள்ள முடியவில்லை. உங்கள் ஏபிஐ சாவி சரியாக உள்ளமைக்கப்பட்டுள்ளதா என்பதை உறுதிசெய்து மீண்டும் முயற்சிக்கவும்."
  }
};
