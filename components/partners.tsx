"use client"

import { useEffect, useRef, useState } from "react"

export default function Partners() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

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

  const partners = [
    { name: "Tech Innovation Hub", logo: "TIH" },
    { name: "Digital Future", logo: "DF" },
    { name: "StartUp Accelerator", logo: "SA" },
    { name: "Global Tech Network", logo: "GTN" },
    { name: "Innovation Labs", logo: "IL" },
    { name: "Tech Education", logo: "TE" },
  ]

  return (
    <section ref={ref} className="bg-[#0d0d0d] px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">Our Partners</h2>
          <div className="mx-auto h-1 w-20 bg-[#7dba29]" />
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner, index) => (
            <div
              key={index}
              className={`transform rounded-lg border border-[#7dba29]/20 bg-[#7dba29]/5 p-8 transition-all duration-700 hover:border-[#7dba29]/50 hover:bg-[#7dba29]/10 hover:shadow-lg hover:shadow-[#7dba29]/20 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-[#7dba29]/20 to-[#7dba29]/10 mb-4">
                <span className="text-2xl font-bold text-[#7dba29]">{partner.logo}</span>
              </div>
              <h3 className="text-center font-semibold text-white">{partner.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
