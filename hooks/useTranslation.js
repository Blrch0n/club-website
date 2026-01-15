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