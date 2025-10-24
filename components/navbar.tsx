"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function Navbar() {
  const { language, setLanguage } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const t = getTranslation(language)

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[#7dba29]/20 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-[#7dba29] flex items-center justify-center">
            <span className="text-white font-bold text-sm">YIP</span>
          </div>
          <span className="text-gray-900 font-bold hidden sm:inline">Yangibozor IT Park</span>
        </div>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-gray-700 hover:text-[#7dba29] transition-colors text-sm font-medium">
            Home
          </a>
          <a href="#about" className="text-gray-700 hover:text-[#7dba29] transition-colors text-sm font-medium">
            {t.nav.about}
          </a>
          <a href="#mentors" className="text-gray-700 hover:text-[#7dba29] transition-colors text-sm font-medium">
            {t.nav.mentors}
          </a>
          <a href="#courses" className="text-gray-700 hover:text-[#7dba29] transition-colors text-sm font-medium">
            {t.nav.courses}
          </a>
          <a href="#gallery" className="text-gray-700 hover:text-[#7dba29] transition-colors text-sm font-medium">
            {t.nav.events}
          </a>
          <a href="#contact" className="text-gray-700 hover:text-[#7dba29] transition-colors text-sm font-medium">
            {t.nav.contact}
          </a>
        </div>

        {/* Language Switcher */}
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
          {(["uz", "ru", "en"] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                language === lang ? "bg-[#7dba29] text-white" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Hamburger Menu - Mobile */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden ml-4 p-2 text-gray-700 hover:text-[#7dba29] transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-[#7dba29]/20 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-4">
            <a href="#home" className="text-gray-700 hover:text-[#7dba29] transition-colors font-medium">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-[#7dba29] transition-colors font-medium">
              {t.nav.about}
            </a>
            <a href="#mentors" className="text-gray-700 hover:text-[#7dba29] transition-colors font-medium">
              {t.nav.mentors}
            </a>
            <a href="#courses" className="text-gray-700 hover:text-[#7dba29] transition-colors font-medium">
              {t.nav.courses}
            </a>
            <a href="#gallery" className="text-gray-700 hover:text-[#7dba29] transition-colors font-medium">
              {t.nav.events}
            </a>
            <a href="#contact" className="text-gray-700 hover:text-[#7dba29] transition-colors font-medium">
              {t.nav.contact}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
