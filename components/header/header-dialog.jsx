"use client";

import React, { useState, useEffect } from 'react';

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'mn', name: 'Монгол', flag: '🇲🇳' },
];

export default function LanguageChoiseDialog({ onClose, onLanguageChange }) {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem('lang');
    if (saved) {
      const savedLang = LANGUAGES.find(l => l.code === saved);
      if (savedLang) {
        setSelectedLanguage(saved);
      }
    }
  }, []);

  const handleLanguageSelect = (languageCode) => {
    setSelectedLanguage(languageCode);
    localStorage.setItem('lang', languageCode);
    const selectedLang = LANGUAGES.find(l => l.code === languageCode);
    if (selectedLang && onLanguageChange) {
      onLanguageChange(selectedLang);
    }
    console.log('Selected language:', languageCode);
    onClose();
  };

  return (
    <>
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      <div className="absolute top-full right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 z-50 min-w-[180px]">
        <div className="py-2">
          {LANGUAGES.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageSelect(language.code)}
              className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors ${
                selectedLanguage === language.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
              }`}
            >
              <span className="text-base">{language.flag}</span>
              <span className="font-medium text-sm">{language.name}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
