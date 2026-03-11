import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPhone, FiMenu, FiX } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="Clínica Óptica Tapia"
            className="h-10 w-10 rounded-full object-cover border-2 border-[#A8D5E2]"
          />
          <span
            className={`font-heading font-bold text-sm leading-tight transition-colors ${
              scrolled ? 'text-[#1A5F7A]' : 'text-white'
            }`}
          >
            Óptica Tapia
            <br />
            <span className="font-normal text-xs opacity-75">Los Pueblos</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-[#A8D5E2] ${
                scrolled ? 'text-[#2E2E2E]' : 'text-white/90'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center gap-2 bg-[#F4A896] hover:bg-[#E07860] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
          >
            <FiPhone size={14} />
            {siteConfig.phone}
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-[#1A5F7A]' : 'text-white'
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/97 backdrop-blur-md border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-[#2E2E2E] font-medium border-b border-gray-100 last:border-0 hover:text-[#1A5F7A] transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`tel:${siteConfig.phone}`}
                className="mt-3 flex items-center justify-center gap-2 bg-[#F4A896] text-white font-semibold py-3 rounded-full"
              >
                <FiPhone size={16} />
                Llamar: {siteConfig.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
