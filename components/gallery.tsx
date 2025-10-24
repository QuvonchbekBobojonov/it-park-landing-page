"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

const galleryItems = [
  {
    id: 1,
    title: "Tech Conference 2024",
    category: "Events",
    image: "/tech-conference-event-people-networking.jpg",
  },
  {
    id: 2,
    title: "Modern Office Space",
    category: "Facilities",
    image: "/modern-office-workspace-technology.jpg",
  },
  {
    id: 3,
    title: "Startup Pitch Day",
    category: "Events",
    image: "/startup-pitch-presentation-audience.jpg",
  },
  {
    id: 4,
    title: "Collaboration Hub",
    category: "Facilities",
    image: "/collaborative-workspace-meeting-room.jpg",
  },
  {
    id: 5,
    title: "Workshop Session",
    category: "Education",
    image: "/workshop-training-digital-skills.jpg",
  },
  {
    id: 6,
    title: "Innovation Lab",
    category: "Facilities",
    image: "/innovation-lab-technology-development.jpg",
  },
]

export default function Gallery() {
  const [filter, setFilter] = useState("All")
  const { language } = useLanguage()
  const t = getTranslation(language)

  const categories = ["All", "Events", "Facilities", "Education"]
  const filteredItems = filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter)

  return (
    <section id="gallery" className="bg-[#1a1a1a] px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">{t.gallery.title}</h2>
          <div className="mx-auto h-1 w-20 bg-[#7dba29]" />
        </div>

        {/* Filter Buttons */}
        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`rounded-full px-6 py-2 font-semibold transition-all duration-300 ${
                filter === category
                  ? "bg-[#7dba29] text-white"
                  : "border border-[#7dba29]/20 text-gray-300 hover:border-[#7dba29]/50"
              }`}
            >
              {category === "All" ? "All" : t.gallery[category.toLowerCase() as keyof typeof t.gallery]}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg border border-[#7dba29]/20 transition-all duration-300 hover:border-[#7dba29]/50"
              style={{
                animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="relative h-64 overflow-hidden bg-[#2a2a2a]">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <h3 className="text-center text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm text-[#7dba29]">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
