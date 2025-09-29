import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
    language: Language;
    setLanguage: (language: Language) => void;
    translations: any | null;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>(() => {
        const savedLang = localStorage.getItem('language') as Language;
        return savedLang && (savedLang === 'en' || savedLang === 'zh-tw') ? savedLang : 'en';
    });
    const [translations, setTranslations] = useState<any | null>(null);

    useEffect(() => {
        localStorage.setItem('language', language);
        
        const fetchTranslations = async () => {
            setTranslations(null); // Indicate loading
            try {
                // Path is relative to the index.html file in the root
                const response = await fetch(`./locales/${language}.json`);
                if (!response.ok) {
                    throw new Error(`Failed to load translation file: ${response.statusText}`);
                }
                const data = await response.json();
                setTranslations(data);
            } catch (error) {
                console.error("Error fetching translations:", error);
                setTranslations({}); // Set to empty object on error to prevent crashes
            }
        };

        fetchTranslations();
    }, [language]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, translations }}>
            {children}
        </LanguageContext.Provider>
    );
};