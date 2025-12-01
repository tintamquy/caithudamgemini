import React from 'react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../constants';
import { useStore } from '../store/useStore';

export const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();
  const setLanguage = useStore((state) => state.setLanguage);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLanguage(lng);
  };

  return (
    <div className="relative inline-block text-left group">
        <button className="flex items-center space-x-1 text-sm text-gray-300 hover:text-white transition-colors bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
            <span>{SUPPORTED_LANGUAGES.find(l => l.code === i18n.language)?.flag || '🌐'}</span>
            <span className="uppercase">{i18n.language}</span>
        </button>
        
        <div className="absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-slate-800 ring-1 ring-black ring-opacity-5 focus:outline-none hidden group-hover:block z-50 animate-fade-in">
            <div className="py-1">
                {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`flex items-center w-full px-4 py-2 text-sm ${i18n.language === lang.code ? 'bg-slate-700 text-teal-400' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`}
                    >
                        <span className="mr-2">{lang.flag}</span>
                        {lang.name}
                    </button>
                ))}
            </div>
        </div>
    </div>
  );
};