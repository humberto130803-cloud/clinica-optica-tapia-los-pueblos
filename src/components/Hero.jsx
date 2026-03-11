import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&q=80)',
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D3D52]/90 via-[#1A5F7A]/75 to-[#A8D5E2]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D3D52]/60 via-transparent to-transparent" />

      {/* Decorative circle */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-[#A8D5E2]/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full bg-[#F4A896]/10 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white/90 text-sm px-4 py-2 rounded-full mb-6"
        >
          <span className="w-2 h-2 bg-[#F4A896] rounded-full animate-pulse" />
          Clínica Óptica en Los Pueblos, Panamá
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-6"
        >
          Cuidamos tu visión
          <br />
          <span className="text-[#A8D5E2]">con calidez y</span>
          <br />
          <span className="text-[#F4A896]">profesionalismo</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Exámenes de la vista, lentes de armazón, lentes de contacto y atención
          optométrica personalizada para toda tu familia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg shadow-green-900/30"
          >
            <FaWhatsapp size={22} />
            {siteConfig.whatsappText}
          </a>
          <a
            href="#servicios"
            className="flex items-center gap-2 border border-white/40 hover:border-white text-white font-medium px-8 py-4 rounded-full transition-all hover:bg-white/10"
          >
            Ver servicios
            <FiArrowRight size={18} />
          </a>
        </motion.div>

        {/* Clinic photo badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 flex justify-center"
        >
          <div className="relative">
            <img
              src="/clinica.jpg"
              alt="Clínica Óptica Tapia Los Pueblos"
              className="w-64 h-40 object-cover rounded-2xl shadow-2xl border-2 border-white/20"
            />
            <div className="absolute -bottom-3 -right-3 bg-[#F4A896] text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg">
              ⭐ 4.0 en Google
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-white/60 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
