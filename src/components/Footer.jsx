import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'FAQ', href: '#faq' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0D3D52] border-t border-[#1A5F7A]/50 pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpg"
                alt="Clínica Óptica Tapia"
                className="h-12 w-12 rounded-full object-cover border-2 border-[#A8D5E2]"
              />
              <div>
                <div className="font-heading font-bold text-white">
                  Clínica Óptica Tapia
                </div>
                <div className="text-[#A8D5E2] text-xs">Los Pueblos, Panamá</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5 max-w-xs">
              Cuidamos tu visión con calidez y profesionalismo. Atención
              optométrica personalizada para toda tu familia en el corazón de
              Los Pueblos.
            </p>
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-colors"
            >
              <FaWhatsapp size={16} />
              WhatsApp
            </a>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-heading font-semibold text-white mb-4">
              Navegación
            </h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/60 hover:text-[#A8D5E2] text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-heading font-semibold text-white mb-4">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/60">
                <FiMapPin size={15} className="text-[#A8D5E2] mt-0.5 shrink-0" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <FiPhone size={15} className="text-[#A8D5E2] shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-[#A8D5E2] transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/60">
                <FiClock size={15} className="text-[#A8D5E2] mt-0.5 shrink-0" />
                <span>Lun–Sáb: 9:00 am – 5:30 pm</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1A5F7A]/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs text-center">
            © {new Date().getFullYear()} Clínica Óptica Tapia Los Pueblos. Todos los derechos reservados.
          </p>
          <a
            href="https://axiomsais.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-[#A8D5E2] text-xs transition-colors"
          >
            Desarrollado por Axiom Software & AI Solutions
          </a>
        </div>
      </div>
    </footer>
  )
}
