import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const translations = {
    en: {
        home: 'Home', services: 'Services', ourMarket: 'Our Market', about: 'About', contact: 'Contact',
        signIn: 'Sign In', login: 'Login', register: 'Register', support: 'Support',
        backHome: 'Back to Home', resetPassword: 'Reset Password', forgotPassword: 'Forgot Password?',
        continueLogin: 'Continue with Login', needHelp: 'Need Help?', gotIt: 'Got It',
        helpSupport: 'Help & Support', emailAddress: 'Email Address', password: 'Password',
        welcomeBack: 'Welcome Back', createAccount: 'Create Your Account',
        english: 'English', kinyarwanda: 'Kinyarwanda', french: 'Francais',
    },
    rw: {
        home: 'Ahabanza', services: 'Serivisi', ourMarket: 'Isoko Ryacu', about: 'Abo Turi Bo', contact: 'Twandikire',
        signIn: 'Injira', login: 'Kwinjira', register: 'Iyandikishe', support: 'Ubufasha',
        backHome: 'Subira Ahabanza', resetPassword: 'Hindura Ijambobanga', forgotPassword: 'Wibagiwe Ijambobanga?',
        continueLogin: 'Komeza Kwinjira', needHelp: 'Ukeneye Ubufasha?', gotIt: 'Ndabyumvise',
        helpSupport: 'Ubufasha n’Inkunga', emailAddress: 'Imeyili', password: 'Ijambobanga',
        welcomeBack: 'Murakaza Neza', createAccount: 'Fungura Konti Yawe',
        english: 'Icyongereza', kinyarwanda: 'Kinyarwanda', french: 'Igifaransa',
    },
    fr: {
        home: 'Accueil', services: 'Services', ourMarket: 'Notre Marché', about: 'A propos', contact: 'Contact',
        signIn: 'Se connecter', login: 'Connexion', register: "S'inscrire", support: 'Assistance',
        backHome: "Retour a l'accueil", resetPassword: 'Reinitialiser le mot de passe', forgotPassword: 'Mot de passe oublie ?',
        continueLogin: 'Continuer la connexion', needHelp: "Besoin d'aide ?", gotIt: "J'ai compris",
        helpSupport: 'Aide et assistance', emailAddress: 'Adresse e-mail', password: 'Mot de passe',
        welcomeBack: 'Bon retour', createAccount: 'Creer votre compte',
        english: 'Anglais', kinyarwanda: 'Kinyarwanda', french: 'Francais',
    },
};

const languageMeta = {
    en: { code: 'GB', name: 'English' },
    rw: { code: 'RW', name: 'Kinyarwanda' },
    fr: { code: 'FR', name: 'Francais' },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState(() => localStorage.getItem('ilp_language') || 'rw');

    const setLanguage = (nextLanguage) => {
        if (!translations[nextLanguage]) return;
        setLanguageState(nextLanguage);
        localStorage.setItem('ilp_language', nextLanguage);
    };

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const value = useMemo(() => ({
        language,
        languageMeta: languageMeta[language],
        languages: languageMeta,
        setLanguage,
        t: (key) => translations[language][key] || translations.en[key] || key,
    }), [language]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
    return context;
}
