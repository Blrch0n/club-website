"use client";

import { useState, useEffect } from 'react';

const translations = {};

export function useTranslation(namespace = 'header') {
  const [lang, setLang] = useState('en');
  const [t, setT] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') || 'en';
    setLang(savedLang);
    loadTranslations(savedLang, namespace);

    // Listen for localStorage changes
    const handleStorageChange = (e) => {
      if (e.key === 'lang') {
        const newLang = e.newValue || 'en';
        setLang(newLang);
        loadTranslations(newLang, namespace);
      }
    };

    // Listen for custom language change events (for same-tab changes)
    const handleLanguageChange = (e) => {
      const newLang = e.detail || 'en';
      setLang(newLang);
      loadTranslations(newLang, namespace);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('languageChanged', handleLanguageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('languageChanged', handleLanguageChange);
    };
  }, [namespace]);

  const loadTranslations = async (language, ns) => {
    setLoading(true);
    try {
      const key = `${language}-${ns}`;
      
      if (!translations[key]) {
        const response = await fetch(`/i18n/${language}/${ns}.json`);
        if (response.ok) {
          const data = await response.json();
          translations[key] = data;
        } else {
          console.warn(`Translation file not found: /i18n/${language}/${ns}.json`);
          translations[key] = {};
        }
      }
      
      setT(translations[key]);
    } catch (error) {
      console.error('Error loading translations:', error);
      setT({});
    } finally {
      setLoading(false);
    }
  };

  const changeLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem('lang', newLang);
    loadTranslations(newLang, namespace);
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: newLang }));
  };

  const translate = (key, defaultValue = key) => {
    const keys = key.split('.');
    let value = t;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return defaultValue;
      }
    }
    
    return value || defaultValue;
  };

  return {
    t: translate,
    lang,
    changeLang,
    loading
  };
}