import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Mentors from "@/components/mentors"
import Courses from "@/components/courses"
import Statistics from "@/components/statistics"
import Gallery from "@/components/gallery"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-[#1a1a1a]">
      <Navbar />
      <Hero />
      <About />
      <Mentors />
      <Courses />
      <Statistics />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  )
}
