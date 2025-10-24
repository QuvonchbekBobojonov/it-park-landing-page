"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const { language } = useLanguage()
  const t = getTranslation(language)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const getHeroTitle = () => {
    switch (language) {
      case "uz":
        return "Yangibozor IT Park — Kelajak Innovatsiyasi Shu Yerdan Boshlanadi."
      case "ru":
        return "Янгибазар IT Park — Центр Инноваций Будущего."
      case "en":
        return "Yangibozor IT Park — The Future of Innovation Starts Here."
      default:
        return t.hero.title
    }
  }

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#1a1a1a] to-[#0d0d0d] pt-20"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=1080&width=1920&query=modern%20IT%20park%20building%20technology%20hub)",
        }}
      />

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-grid-pattern" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <div
          className={`transform transition-all duration-1000 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="mb-6 text-4xl font-bold text-white md:text-6xl lg:text-7xl text-balance">{getHeroTitle()}</h1>
        </div>

        <div
          className={`transform transition-all duration-1000 delay-300 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="mb-12 max-w-2xl text-lg text-gray-300 md:text-xl">{t.hero.description}</p>

          <button className="group relative inline-flex items-center gap-2 rounded-full bg-[#7dba29] px-8 py-4 font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-[#7dba29]/50 focus:outline-none focus:ring-2 focus:ring-[#7dba29] focus:ring-offset-2 focus:ring-offset-[#1a1a1a]">
            {t.hero.cta}
            <svg
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <svg className="h-6 w-6 text-[#7dba29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
