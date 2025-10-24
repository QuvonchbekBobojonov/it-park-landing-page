"use client"

import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { language } = useLanguage()
  const t = getTranslation(language)

  return (
    <footer className="border-t border-[#7dba29]/20 bg-[#0d0d0d] px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-white">Yangibozor IT Park</h3>
            <p className="text-sm text-gray-300">Innovation Hub of the Future</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold text-white">{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#about" className="transition-colors hover:text-[#7dba29]">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#mentors" className="transition-colors hover:text-[#7dba29]">
                  {t.nav.mentors}
                </a>
              </li>
              <li>
                <a href="#courses" className="transition-colors hover:text-[#7dba29]">
                  {t.nav.courses}
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#7dba29]">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 font-semibold text-white">{t.footer.resources}</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="transition-colors hover:text-[#7dba29]">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-[#7dba29]">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-[#7dba29]">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-[#7dba29]">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="mb-4 font-semibold text-white">{t.footer.followUs}</h4>
            <div className="flex gap-4">
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7dba29]/20 text-[#7dba29] transition-all hover:bg-[#7dba29] hover:text-white"
                aria-label="Telegram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295-.042 0-.084 0-.126-.01l.214-3.03 5.514-4.98c.24-.213-.054-.328-.373-.115L8.407 10.834l-2.995-.936c-.65-.203-.658-.65.135-.968l11.743-4.528c.544-.21 1.02.122.85.95z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7dba29]/20 text-[#7dba29] transition-all hover:bg-[#7dba29] hover:text-white"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.25c2.694 0 3.013.01 4.077.059 1.064.048 1.791.218 2.427.465.636.247 1.175.578 1.714 1.117.539.539.87 1.078 1.117 1.714.247.636.417 1.363.465 2.427.049 1.064.059 1.383.059 4.077s-.01 3.013-.059 4.077c-.048 1.064-.218 1.791-.465 2.427-.247.636-.578 1.175-1.117 1.714-.539.539-1.078.87-1.714 1.117-.636.247-1.363.417-2.427.465-1.064.049-1.383.059-4.077.059s-3.013-.01-4.077-.059c-1.064-.048-1.791-.218-2.427-.465-.636-.247-1.175-.578-1.714-1.117-.539-.539-.87-1.078-1.117-1.714-.247-.636-.417-1.363-.465-2.427-.049-1.064-.059-1.383-.059-4.077s.01-3.013.059-4.077c.048-1.064.218-1.791.465-2.427.247-.636.578-1.175 1.117-1.714.539-.539 1.078-.87 1.714-1.117.636-.247 1.363-.417 2.427-.465 1.064-.049 1.383-.059 4.077-.059z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7dba29]/20 text-[#7dba29] transition-all hover:bg-[#7dba29] hover:text-white"
                aria-label="Facebook"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3.221 12h-2.221v7h-3v-7H8v-2.5h2v-2.1c0-1.923 1.484-2.98 2.904-2.98.822 0 1.533.06 1.738.087v2.015h-1.194c-.931 0-1.111.44-1.111 1.085v1.793h2.218l-.289 2.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-[#7dba29]/20 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} Yangibozor IT Park. {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
