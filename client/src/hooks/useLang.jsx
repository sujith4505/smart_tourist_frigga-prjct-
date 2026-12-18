import { createContext, useContext, useState } from 'react';
export const LANGS = { en: 'English', hi: 'हिन्दी', bn: 'বাংলা', ta: 'தமிழ்', te: 'తెలుగు', mr: 'मराठी', gu: 'ગુજરાતી', kn: 'ಕನ್ನಡ', ml: 'മലയാളം', or: 'ଓଡ଼ିଆ', pa: 'ਪੰਜਾਬੀ' };
const D = {
  en: { welcome: 'Welcome to Tourist Safety', tagline: 'Your Safety is Our Priority - Explore India with Confidence', emergency: 'Emergency Alert', search: 'Search Places', selectState: 'Select a State in India', monitor: 'Health Monitor', monitorSub: 'Monitor your health status', share: 'Share Location', shareSub: 'Share your location with family', nearby: 'Find Nearby Help', nearbySub: 'Find nearby assistance', tips: "Today's Safety Tips", logout: 'Logout', signIn: 'Secure Sign In', pick: 'Please select a method to log in.', sendOtp: 'Send OTP', login: 'LOGIN' },
  hi: { welcome: 'टूरिस्ट सेफ्टी में आपका स्वागत है', tagline: 'आपकी सुरक्षा हमारी प्राथमिकता है - विश्वास के साथ भारत घूमें', emergency: 'आपातकालीन अलर्ट', search: 'स्थान खोजें', selectState: 'भारत का राज्य चुनें', monitor: 'स्वास्थ्य मॉनिटर', monitorSub: 'अपनी स्वास्थ्य स्थिति देखें', share: 'लोकेशन साझा करें', shareSub: 'परिवार के साथ लोकेशन साझा करें', nearby: 'नज़दीकी मदद खोजें', nearbySub: 'नज़दीकी सहायता खोजें', tips: 'आज की सुरक्षा सलाह', logout: 'लॉगआउट', signIn: 'सुरक्षित साइन इन', pick: 'कृपया लॉगिन का तरीका चुनें।', sendOtp: 'OTP भेजें', login: 'लॉगिन' },
  ta: { welcome: 'சுற்றுலா பாதுகாப்புக்கு வரவேற்கிறோம்', tagline: 'உங்கள் பாதுகாப்பே எங்கள் முன்னுரிமை - நம்பிக்கையுடன் இந்தியாவை சுற்றுங்கள்', emergency: 'அவசர எச்சரிக்கை', search: 'இடங்களைத் தேடு', selectState: 'மாநிலத்தைத் தேர்ந்தெடுக்கவும்', monitor: 'சுகாதார கண்காணிப்பு', monitorSub: 'உங்கள் உடல்நிலையை கண்காணிக்கவும்', share: 'இருப்பிடத்தைப் பகிர்', shareSub: 'குடும்பத்துடன் இருப்பிடத்தைப் பகிரவும்', nearby: 'அருகிலுள்ள உதவி', nearbySub: 'அருகிலுள்ள உதவியைக் கண்டறியவும்', tips: 'இன்றைய பாதுகாப்பு குறிப்புகள்', logout: 'வெளியேறு', signIn: 'பாதுகாப்பான உள்நுழைவு', pick: 'உள்நுழையும் முறையைத் தேர்ந்தெடுக்கவும்.', sendOtp: 'OTP அனுப்பு', login: 'உள்நுழை' },
};
const Ctx = createContext();
export const useLang = () => useContext(Ctx);
export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
  const change = l => { localStorage.setItem('lang', l); setLang(l); };
  const t = k => D[lang]?.[k] || D.en[k] || k; // languages without translations fall back to English
  return <Ctx.Provider value={{ lang, change, t }}>{children}</Ctx.Provider>;
}
