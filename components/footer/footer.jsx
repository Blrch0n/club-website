"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "../../hooks/useTranslation";
import logo from "@/public/favicon.ico";
import { FiArrowRight } from "react-icons/fi";

const NAV_KEYS = [
  { key: "nav.top", href: "/" },
  { key: "nav.about", href: "/about" },
  { key: "nav.project", href: "/project" },
  { key: "nav.member", href: "/member" },
  { key: "nav.recruit", href: "/recruit" },
  { key: "nav.news", href: "/news" },
];

export default function FooterPage() {
  const { t, loading } = useTranslation('header');

  return (
    <footer className="bg-gray-100 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          {/* Left side - Logo and Navigation */}
          {/* <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8"> */}
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image 
                src={logo} 
                alt="Smilebaton Logo" 
                width={32} 
                height={32}
                className="rounded-sm"
              />
            </div>
            
            {/* Navigation */}
            <nav className="flex flex-wrap gap-6 lg:gap-8 text-sm font-medium text-gray-700">
              {NAV_KEYS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-black transition-colors"
                >
                  {t(item.key)}
                </Link>
              ))}
            </nav>
          {/* </div> */}

          {/* Right side - Contact Info */}
          <div className="flex flex-col items-start lg:items-end text-right max-w-md">
            <Link 
              href="/contact" 
              className="flex items-center gap-2 text-sm font-medium text-black hover:opacity-70 transition-opacity border-b border-black pb-1"
            >
              {t('footer.contact')}
              <FiArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
