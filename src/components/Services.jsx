import { motion } from 'framer-motion'
import {
  FaEye,
  FaUserMd,
  FaGlasses,
  FaCircle,
  FaPrescriptionBottleAlt,
  FaHeartbeat,
} from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  FaEye,
  FaUserMd,
  FaGlasses,
  FaCircle,
  FaPrescriptionBottleAlt,
  FaHeartbeat,
}

const cardColors = [
  { bg: '#EFF9FD', icon: '#1A5F7A', border: '#A8D5E2' },
  { bg: '#FFF5F3', icon: '#E07860', border: '#F4A896' },
  { bg: '#EFF9FD', icon: '#1A5F7A', border: '#A8D5E2' },
  { bg: '#FFF5F3', icon: '#E07860', border: '#F4A896' },
  { bg: '#EFF9FD', icon: '#1A5F7A', border: '#A8D5E2' },
  { bg: '#FFF5F3', icon: '#E07860', border: '#F4A896' },
]

export default function Services() {
  return (
    <section
      id="servicios"
      className="py-20 relative overflow-hidden isolate"
      style={{
        background: 'linear-gradient(135deg, #0D3D52 0%, #1A5F7A 100%)',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#A8D5E2]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F4A896]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#A8D5E2]/20 text-[#A8D5E2] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Nuestros Servicios
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">
            Todo lo que necesitas
            <span className="text-[#A8D5E2]"> para tu salud visual</span>
          </h2>
          <p className="text-white/70 max-w-xl mx-auto">
            Ofrecemos servicios optométricos completos con la calidez y
            profesionalismo que nos caracterizan.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            const colors = cardColors[i % cardColors.length]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-3xl p-7 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: colors.bg, border: `2px solid ${colors.border}` }}
                >
                  {Icon && <Icon size={26} style={{ color: colors.icon }} />}
                </div>
                <h3 className="font-heading font-bold text-xl text-[#2E2E2E] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#5A6A72] text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F4A896] hover:bg-[#E07860] text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg"
          >
            ¿Tienes dudas? Escríbenos →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
