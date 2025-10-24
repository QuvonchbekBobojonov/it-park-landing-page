"use client"

import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"
import { useState, useRef, useEffect } from "react"

const mentorsData = [
  {
    name: "Quvonchbek Bobojonov",
    expertise: "Python & Django",
    image: "/placeholder-user.jpg",
    social: { telegram: "#", linkedin: "#" },
  },
  {
    name: "Dilshod Karimov",
    expertise: "Frontend (React, Tailwind)",
    image: "/placeholder-user.jpg",
    social: { telegram: "#", linkedin: "#" },
  },
  {
    name: "Nargiza Umarova",
    expertise: "UX/UI Design & PM",
    image: "/placeholder-user.jpg",
    social: { telegram: "#", linkedin: "#" },
  },
  {
    name: "Alisher Abdullayev",
    expertise: "Mobile Development",
    image: "/placeholder-user.jpg",
    social: { telegram: "#", linkedin: "#" },
  },
  {
    name: "Gulnoza Karimova",
    expertise: "Data Science & AI",
    image: "/placeholder-user.jpg",
    social: { telegram: "#", linkedin: "#" },
  },
  {
    name: "Rustam Shodmonov",
    expertise: "DevOps & Cloud",
    image: "/placeholder-user.jpg",
    social: { telegram: "#", linkedin: "#" },
  },
]

export default function Mentors() {
  const { language } = useLanguage()
  const t = getTranslation(language)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(3)
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1)
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2)
      } else {
        setCardsPerView(3)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (mentorsData.length - cardsPerView + 1))
    }, 5000)

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current)
    }
  }, [cardsPerView])

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + (mentorsData.length - cardsPerView + 1)) % (mentorsData.length - cardsPerView + 1),
    )
    if (autoplayRef.current) clearInterval(autoplayRef.current)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % (mentorsData.length - cardsPerView + 1))
    if (autoplayRef.current) clearInterval(autoplayRef.current)
  }

  const visibleMentors = mentorsData.slice(currentIndex, currentIndex + cardsPerView)

  return (
    <section id="mentors" className="bg-[#1a1a1a] px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">{t.mentors.title}</h2>
          <p className="text-lg text-gray-400">{t.mentors.description}</p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleMentors.map((mentor, index) => (
              <div
                key={index}
                className="group rounded-xl bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] p-6 border-t-4 border-[#7dba29] hover:shadow-lg hover:shadow-[#7dba29]/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="mb-4 h-40 w-40 mx-auto rounded-lg overflow-hidden bg-[#3a3a3a]">
                  <img
                    src={mentor.image || "/placeholder.svg"}
                    alt={mentor.name}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="mb-2 text-center text-xl font-bold text-white">{mentor.name}</h3>
                <p className="mb-4 text-center text-sm text-[#7dba29]">{mentor.expertise}</p>
                <div className="flex justify-center gap-4">
                  <a
                    href={mentor.social.telegram}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7dba29]/20 text-[#7dba29] hover:bg-[#7dba29] hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#7dba29]"
                    aria-label="Telegram"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295-.042 0-.084 0-.126-.01l.214-3.03 5.514-4.98c.24-.213-.054-.328-.373-.115L8.407 10.834l-2.995-.936c-.65-.203-.658-.65.135-.968l11.743-4.528c.544-.21 1.02.122.85.95z" />
                    </svg>
                  </a>
                  <a
                    href={mentor.social.linkedin}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7dba29]/20 text-[#7dba29] hover:bg-[#7dba29] hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#7dba29]"
                    aria-label="LinkedIn"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 md:-translate-x-16 p-2 text-[#7dba29] hover:bg-[#7dba29]/20 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#7dba29]"
            aria-label="Previous mentors"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 md:translate-x-16 p-2 text-[#7dba29] hover:bg-[#7dba29]/20 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#7dba29]"
            aria-label="Next mentors"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="mt-12 flex justify-center gap-2">
          {Array.from({ length: Math.max(1, mentorsData.length - cardsPerView + 1) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? "w-8 bg-[#7dba29]" : "w-2 bg-[#7dba29]/30 hover:bg-[#7dba29]/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
