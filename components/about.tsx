"use client"

import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  const { language } = useLanguage()
  const t = getTranslation(language)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} className="bg-[#1a1a1a] px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">{t.about.title}</h2>
          <div className="mx-auto h-1 w-20 bg-[#7dba29]" />
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Mission */}
          <div
            className={`transform rounded-lg border border-[#7dba29]/20 bg-[#7dba29]/5 p-8 transition-all duration-700 hover:border-[#7dba29]/50 hover:bg-[#7dba29]/10 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#7dba29]/20">
              <svg className="h-6 w-6 text-[#7dba29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="mb-3 text-xl font-bold text-white">{t.about.mission}</h3>
            <p className="text-gray-400">{t.about.missionText}</p>
          </div>

          {/* Startups Support */}
          <div
            className={`transform rounded-lg border border-[#7dba29]/20 bg-[#7dba29]/5 p-8 transition-all duration-700 delay-100 hover:border-[#7dba29]/50 hover:bg-[#7dba29]/10 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#7dba29]/20">
              <svg className="h-6 w-6 text-[#7dba29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
            </div>
            <h3 className="mb-3 text-xl font-bold text-white">{t.about.incubation}</h3>
            <p className="text-gray-400">{t.about.incubationText}</p>
          </div>

          {/* Digital Education */}
          <div
            className={`transform rounded-lg border border-[#7dba29]/20 bg-[#7dba29]/5 p-8 transition-all duration-700 delay-200 hover:border-[#7dba29]/50 hover:bg-[#7dba29]/10 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#7dba29]/20">
              <svg className="h-6 w-6 text-[#7dba29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17.25m20-11.002c0 5.251-4.5 9.999-10 9.999"
                />
              </svg>
            </div>
            <h3 className="mb-3 text-xl font-bold text-white">{t.about.education}</h3>
            <p className="text-gray-400">{t.about.educationText}</p>
          </div>
        </div>

        {/* Partners Section */}
        <div className="mt-20 rounded-lg border border-[#7dba29]/20 bg-[#7dba29]/5 p-12">
          <h3 className="mb-8 text-center text-2xl font-bold text-white">Our Partners & Opportunities</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#7dba29]/20">
                <svg className="h-5 w-5 text-[#7dba29]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Industry Partnerships</h4>
                <p className="text-sm text-gray-400">
                  Collaborations with leading tech companies and international organizations
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#7dba29]/20">
                <svg className="h-5 w-5 text-[#7dba29]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Funding Access</h4>
                <p className="text-sm text-gray-400">
                  Direct connections to venture capital and investment opportunities
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#7dba29]/20">
                <svg className="h-5 w-5 text-[#7dba29]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Mentorship Programs</h4>
                <p className="text-sm text-gray-400">
                  Expert guidance from industry leaders and successful entrepreneurs
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#7dba29]/20">
                <svg className="h-5 w-5 text-[#7dba29]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white">Networking Events</h4>
                <p className="text-sm text-gray-400">
                  Regular conferences, workshops, and community building activities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
