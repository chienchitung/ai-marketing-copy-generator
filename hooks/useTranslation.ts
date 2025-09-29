import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import { Language } from '../types';

export const useTranslation = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useTranslation must be used within a LanguageProvider');
    }
    
    const t = (key: string): any => {
        // Guard against calls while translations are null (loading)
        if (context.translations === null) {
            // Components that need objects (like dropdowns) should check isTranslationsLoading first.
            // For simple text nodes, returning an empty string is a safe default.
            return '';
        }

        const keys = key.split('.');
        let result = context.translations;
        for (const k of keys) {
            result = result?.[k];
            if (result === undefined) {
                // Don't warn if translations object is just empty (e.g. from a failed fetch)
                if (Object.keys(context.translations).length > 0) {
                    console.warn(`Translation key not found: ${key}`);
                }
                return key;
            }
        }
        return result ?? key;
    };

    return { 
        t, 
        language: context.language, 
        setLanguage: context.setLanguage as (lang: Language) => void,
        isTranslationsLoading: context.translations === null,
    };
};