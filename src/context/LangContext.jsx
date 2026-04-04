import { createContext, useContext, useState } from 'react';

const LangContext = createContext();

// Comprehensive translation dictionary
const translations = {
    en: {
        // TopInfoBar
        tollFree: '1800-XXX-XXXX (Toll Free)',
        tollFreeShort: '1800-XXX-XXXX',
        email: 'support@urbansaarthi.gov.in',
        securePortal: 'Secure Portal',
        govLabel: 'Government of Delhi',

        // Navbar
        home: 'Home',
        garbageTracking: 'Garbage Tracking',
        healthcare: 'Healthcare',
        complaints: 'Complaints',
        broadcast: 'Broadcast',
        login: 'Login',
        signIn: 'Sign Up',
        sosPanic: 'SOS PANIC',
        emergencySos: 'EMERGENCY SOS',
        signInRegister: 'Sign In / Register',

        // Hero Section
        civicIntelligence: 'Civic Intelligence.',
        aiPowered: 'AI Powered.',
        heroSubtitle: 'Empowering citizens with real time ai powered municipal workflow, emergency response, and transparent civic infrastructure.',
        trackNearestTruck: 'Track Nearest Truck',
        healthcareAI: 'Healthcare AI+',
        aiPoweredComplaint: 'AI Powered Complaint',
        realtimeGps: 'Real-time GPS Tracking',
        liveEmergencyEta: 'Live Emergency ETA',
        wardLevelInsights: 'Ward-Level Insights',
        worksOnAnyDevice: 'Works on Any Device',

        // Features
        aiPoweredReporting: 'AI-Powered Reporting',
        reportComplaints: 'Report',
        complaintsWord: 'complaints',

        // Profile
        activeCitizen: 'ACTIVE CITIZEN',
        myProfile: 'My Profile',

        // Footer
        platformLinks: 'Platform',
        quickLinks: 'Quick Links',
        legal: 'Legal',

        // Misc
        loading: 'Loading...',
        online: 'Online • Ready to help',
        askMe: 'Ask me anything...',
    },
    hi: {
        // TopInfoBar
        tollFree: '1800-XXX-XXXX (मुफ्त)',
        tollFreeShort: '1800-XXX-XXXX',
        email: 'support@urbansaarthi.gov.in',
        securePortal: 'सुरक्षित पोर्टल',
        govLabel: 'दिल्ली सरकार',

        // Navbar  
        home: 'होम',
        garbageTracking: 'कचरा ट्रैकिंग',
        healthcare: 'स्वास्थ्य सेवा',
        complaints: 'शिकायतें',
        broadcast: 'प्रसारण',
        dashboard: 'डैशबोर्ड',
        login: 'लॉगिन',
        signIn: 'साइन अप',
        sosPanic: 'SOS पैनिक',
        emergencySos: 'आपातकालीन SOS',
        signInRegister: 'साइन इन / रजिस्टर',

        // Hero Section
        civicIntelligence: 'नागरिक बुद्धिमत्ता।',
        aiPowered: 'AI संचालित।',
        heroSubtitle: 'नागरिकों को AI-संचालित नगरपालिका कार्यप्रवाह, आपातकालीन प्रतिक्रिया और पारदर्शी नागरिक बुनियादी ढांचे से सशक्त बनाना।',
        trackNearestTruck: 'नजदीकी ट्रक खोजें',
        healthcareAI: 'स्वास्थ्य AI+',
        aiPoweredComplaint: 'AI शिकायत दर्ज करें',
        realtimeGps: 'रियल-टाइम GPS ट्रैकिंग',
        liveEmergencyEta: 'लाइव इमरजेंसी ETA',
        wardLevelInsights: 'वॉर्ड-स्तरीय जानकारी',
        worksOnAnyDevice: 'सभी डिवाइस पर काम करे',

        // Features
        aiPoweredReporting: 'AI-संचालित रिपोर्टिंग',
        reportComplaints: 'दर्ज करें',
        complaintsWord: 'शिकायतें',

        // Profile
        activeCitizen: 'सक्रिय नागरिक',
        myProfile: 'मेरी प्रोफाइल',

        // Footer
        platformLinks: 'प्लेटफ़ॉर्म',
        quickLinks: 'त्वरित लिंक',
        legal: 'कानूनी',

        // Misc
        loading: 'लोड हो रहा है...',
        online: 'ऑनलाइन • मदद के लिए तैयार',
        askMe: 'कुछ भी पूछें...',
    }
};

export function LangProvider({ children }) {
    // We remove React state for `lang` because React re-renders will wipe out Google Translate's DOM mutations.
    const [currentCode, setCurrentCode] = useState(() => localStorage.getItem('urbansaarthi_lang') || 'en');

    const toggleLang = () => {
        const next = currentCode === 'en' ? 'hi' : 'en';
        setCurrentCode(next);
        localStorage.setItem('urbansaarthi_lang', next);

        // Standard robust protocol for overriding Google Translate via Custom UI
        if (next === 'en') {
            // To restore English flawlessly, clear the translation cookies
            document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
            document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`;
        } else {
            // To set Hindi flawlessly
            document.cookie = `googtrans=/en/${next}; path=/;`;
            document.cookie = `googtrans=/en/${next}; path=/; domain=${window.location.hostname};`;
        }
        
        // Reload ensures the Google script reads the cookie cleanly and mutates the DOM flawlessly from scratch.
        window.location.reload();
    };

    // Keep `t` function defaulting to English always so React renders stable English DOM, 
    // and Google Translate handles ALL translations without conflict.
    const t = (key) => translations.en[key] || key;

    return (
        <LangContext.Provider value={{ lang: currentCode, toggleLang, t }}>
            {children}
        </LangContext.Provider>
    );
}

export const useLang = () => useContext(LangContext);
