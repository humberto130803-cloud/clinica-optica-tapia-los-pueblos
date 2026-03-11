import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiPhone } from 'react-icons/fi'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1200&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A5F7A]/95 via-[#1A5F7A]/85 to-[#A8D5E2]/40" />

      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F4A896]/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#A8D5E2]/15 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-white/15 backdrop-blur-sm border border-white/25 text-white/90 text-sm px-4 py-2 rounded-full mb-6">
            ¡Tu visión merece lo mejor!
          </span>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-6 leading-tight">
            Agenda tu cita hoy
            <br />
            <span className="text-[#F4A896]">¡Es fácil y rápido!</span>
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
            No esperes más para cuidar tu salud visual. Escríbenos por WhatsApp
            y te atenderemos de inmediato.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold px-9 py-4 rounded-full transition-all hover:scale-105 shadow-xl shadow-green-900/30 text-lg"
            >
              <FaWhatsapp size={24} />
              {siteConfig.whatsappText}
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center justify-center gap-2 border-2 border-white/50 hover:border-white text-white font-semibold px-9 py-4 rounded-full transition-all hover:bg-white/10"
            >
              <FiPhone size={20} />
              Llamar: {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
