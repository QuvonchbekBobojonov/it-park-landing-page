"use client"

import { useState, useMemo } from "react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

const CATEGORIES = ["all", "frontend", "backend", "mobile", "ai"]

export default function Courses() {
  const { language } = useLanguage()
  const t = getTranslation(language)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const coursesData = t.courses.courses

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    coursesData.forEach((course) => {
      course.tags.forEach((tag) => tags.add(tag))
    })
    return Array.from(tags)
  }, [coursesData])

  const filteredCourses = useMemo(() => {
    return coursesData.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesCategory = activeCategory === "all" || course.category === activeCategory

      const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => course.tags.includes(tag))

      return matchesSearch && matchesCategory && matchesTags
    })
  }, [searchQuery, activeCategory, selectedTags, coursesData])

  const getDescription = (course: (typeof coursesData)[0]) => {
    if (language === "uz") return course.description
    if (language === "ru") return course.descriptionRu
    return course.descriptionEn
  }

  const getLevelLabel = (level: string) => {
    const levelMap: Record<string, Record<string, string>> = {
      uz: { beginner: "Boshlang'ich", intermediate: "O'rta", advanced: "Yuqori" },
      ru: { beginner: "Начинающий", intermediate: "Средний", advanced: "Продвинутый" },
      en: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
    }
    return levelMap[language]?.[level] || level
  }

  const getCategoryLabel = (category: string) => {
    const categoryMap: Record<string, Record<string, string>> = {
      uz: { all: "Barcha Kurslar", frontend: "Frontend", backend: "Backend", mobile: "Mobil", ai: "AI & Data" },
      ru: { all: "Все курсы", frontend: "Frontend", backend: "Backend", mobile: "Мобильная", ai: "AI & Data" },
      en: { all: "All Courses", frontend: "Frontend", backend: "Backend", mobile: "Mobile", ai: "AI & Data" },
    }
    return categoryMap[language]?.[category] || category
  }

  return (
    <section id="courses" className="bg-[#0d0d0d] px-4 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">{t.courses.title}</h2>
          <p className="text-lg text-gray-400">{t.courses.description}</p>
        </div>

        {/* Search Input */}
        <div className="mb-8">
          <input
            type="text"
            placeholder={t.courses.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-[#7dba29]/30 bg-[#1a1a1a] px-4 py-3 text-white placeholder-gray-500 focus:border-[#7dba29] focus:outline-none focus:ring-2 focus:ring-[#7dba29]/20 transition-all"
          />
        </div>

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg px-4 py-2 font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#7dba29] text-white shadow-lg shadow-[#7dba29]/50"
                  : "bg-[#2a2a2a] text-gray-300 hover:text-white hover:bg-[#3a3a3a]"
              }`}
            >
              {getCategoryLabel(category)}
            </button>
          ))}
        </div>

        {/* Tag Filter Chips */}
        {allTags.length > 0 && (
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
                }}
                className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
                  selectedTags.includes(tag)
                    ? "bg-[#7dba29] text-white"
                    : "bg-[#2a2a2a] text-gray-300 hover:bg-[#3a3a3a]"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Courses Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group relative rounded-lg border-t-4 border-t-[#7dba29] bg-[#1a1a1a] p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#7dba29]/20 hover:-translate-y-1"
            >
              {/* Card Header */}
              <div className="mb-4">
                <h3 className="mb-2 text-lg font-bold text-white line-clamp-2">{course.title}</h3>
                <p className="text-sm text-gray-400 line-clamp-2">{getDescription(course)}</p>
              </div>

              {/* Course Info */}
              <div className="mb-4 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">
                    {course.duration} {t.courses.weeks}
                  </span>
                  <span className="text-[#7dba29] font-semibold">{getLevelLabel(course.level)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">{t.courses.price}:</span>
                  <span className="text-[#7dba29] font-semibold">
                    {course.price === "free" ? t.courses.free : course.price}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-4 flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#7dba29]/20 px-2 py-1 text-xs font-medium text-[#7dba29]">
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA Button */}
              <button className="w-full rounded-lg bg-[#7dba29] py-2 font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-[#7dba29]/50 focus:outline-none focus:ring-2 focus:ring-[#7dba29] focus:ring-offset-2 focus:ring-offset-[#1a1a1a]">
                {t.courses.register}
              </button>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredCourses.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-lg text-gray-400">
              {language === "uz" ? "Kurslar topilmadi" : language === "ru" ? "Курсы не найдены" : "No courses found"}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
