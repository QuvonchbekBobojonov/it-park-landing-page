"use client"

import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

interface Stat {
  labelKey: string
  value: number
  suffix: string
}

const stats: Stat[] = [
  { labelKey: "mentors", value: 25, suffix: "+" },
  { labelKey: "students", value: 2500, suffix: "+" },
  { labelKey: "startups", value: 28, suffix: "+" },
  { labelKey: "events", value: 45, suffix: "+" },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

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

  useEffect(() => {
    if (!isVisible) return

    let current = 0
    const increment = target / 50
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 30)

    return () => clearInterval(timer)
  }, [isVisible, target])

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl font-bold text-[#7dba29] md:text-6xl">
        {count}
        {suffix}
      </div>
    </div>
  )
}

export default function Statistics() {
  const { language } = useLanguage()
  const t = getTranslation(language)

  return (
    <section className="bg-[#0d0d0d] px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">Our Impact</h2>
          <div className="mx-auto h-1 w-20 bg-[#7dba29]" />
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="transform rounded-lg border border-[#7dba29]/20 bg-[#1a1a1a] p-8 text-center transition-all duration-300 hover:border-[#7dba29]/50 hover:shadow-lg hover:shadow-[#7dba29]/10"
            >
              <Counter target={stat.value} suffix={stat.suffix} />
              <p className="mt-4 text-lg font-semibold text-white">
                {t.statistics[stat.labelKey as keyof typeof t.statistics]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
