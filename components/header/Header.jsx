"use client";
import logo from '@/public/favicon.ico'
import Image from 'next/image'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { TbWorld } from "react-icons/tb";
import { FiChevronUp } from "react-icons/fi";
import { FiChevronDown } from "react-icons/fi";
import LanguageChoiseDialog from "./header-dialog";
import { useTranslation } from "../../hooks/useTranslation";

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'mn', name: 'Монгол', flag: '🇲🇳' },
];

const NAV_KEYS = [
  { key: "nav.top", href: "/" },
  { key: "nav.about", href: "/about" },
  { key: "nav.project", href: "/project" },
  { key: "nav.member", href: "/member" },
  { key: "nav.recruit", href: "/recruit" },
  { key: "nav.news", href: "/news" },
  { key: "nav.contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isLanguageDialogOpen, setIsLanguageDialogOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState(LANGUAGES[0]);
  const { t, lang, changeLang, loading } = useTranslation('header');

  useEffect(() => {
    const saved = localStorage.getItem('lang');
    if (saved) {
      const savedLang = LANGUAGES.find(l => l.code === saved);
      if (savedLang) {
        setCurrentLanguage(savedLang);
      }
    }
  }, []);

  useEffect(() => {
    const currentLang = LANGUAGES.find(l => l.code === lang);
    if (currentLang) {
      setCurrentLanguage(currentLang);
    }
  }, [lang]);

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
    changeLang(language.code);
  };

  return (
    <header className="w-full h-[72px] border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl h-full px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image 
            src={logo} 
            alt="sysco Logo" 
            width={42} 
            height={42}
            className="rounded-sm"
          />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-8 text-sm font-medium text-gray-900">
          {NAV_KEYS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative pb-1 transition-opacity ${
                  isActive
                    ? "after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-black"
                    : "hover:opacity-70"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>
        <div className="relative">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-70 transition-opacity"
            onClick={() => setIsLanguageDialogOpen(true)}
          >
            <TbWorld />
            <span className="text-sm">{currentLanguage.name}</span>
            <FiChevronUp 
              className={`text-xs transition-transform duration-300 ease-in-out ${
                isLanguageDialogOpen ? 'rotate-180' : 'rotate-0'
              }`} 
            />
          </div>
          
          {isLanguageDialogOpen && (
            <LanguageChoiseDialog 
              onClose={() => setIsLanguageDialogOpen(false)}
              onLanguageChange={handleLanguageChange}
            />
          )}
        </div>
      </div>
    </header>
  );
}
