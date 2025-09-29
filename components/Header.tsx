import React from 'react';
import { ICONS } from '../constants';
import { useTranslation } from '../hooks/useTranslation';
import { Language } from '../types';

const Header: React.FC = () => {
    const { t, language, setLanguage } = useTranslation();

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setLanguage(e.target.value as Language);
    };

    return (
        <header className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg sticky top-0 z-10 w-full border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-3">
                        <ICONS.Sparkles className="h-7 w-7 text-indigo-500" />
                        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                            {t('appTitle')}
                        </h1>
                    </div>
                    <div className="relative">
                        <select
                            value={language}
                            onChange={handleLanguageChange}
                            aria-label="Select language"
                            className="pl-3 pr-8 py-2 text-sm bg-transparent dark:text-slate-300 dark:bg-slate-800 dark:border-slate-700 dark:focus:ring-indigo-500 dark:focus:border-indigo-500 rounded-md border-slate-300 focus:ring-indigo-500 focus:border-indigo-500 appearance-none"
                        >
                            <option value="en">{t('lang_en')}</option>
                            <option value="zh-tw">{t('lang_zh-tw')}</option>
                        </select>
                         <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700 dark:text-slate-300">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
