import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 bg-[#EFF9FD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#A8D5E2]/40 text-[#1A5F7A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Encuéntranos
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#2E2E2E]">
            Estamos en{' '}
            <span className="text-[#1A5F7A]">Los Pueblos, Panamá</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4">
              <div className="w-12 h-12 bg-[#EFF9FD] rounded-xl flex items-center justify-center shrink-0">
                <FiMapPin className="text-[#1A5F7A]" size={22} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-[#2E2E2E] mb-1">
                  Dirección
                </h3>
                <p className="text-[#5A6A72] text-sm leading-relaxed">
                  {siteConfig.address}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4">
              <div className="w-12 h-12 bg-[#EFF9FD] rounded-xl flex items-center justify-center shrink-0">
                <FiPhone className="text-[#1A5F7A]" size={22} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-[#2E2E2E] mb-1">
                  Teléfono
                </h3>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-[#1A5F7A] font-semibold hover:underline"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex gap-4">
              <div className="w-12 h-12 bg-[#EFF9FD] rounded-xl flex items-center justify-center shrink-0">
                <FiClock className="text-[#1A5F7A]" size={22} />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-[#2E2E2E] mb-3">
                  Horario de atención
                </h3>
                <div className="space-y-2">
                  {siteConfig.hours.map((h, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center text-sm"
                    >
                      <span className="text-[#5A6A72]">{h.day}</span>
                      <span
                        className={`font-medium ${
                          h.time === 'Cerrado'
                            ? 'text-red-400'
                            : 'text-[#2E2E2E]'
                        }`}
                      >
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#5A6A72] mt-3 bg-yellow-50 border border-yellow-200 rounded-lg p-2">
                  ⚠️ {siteConfig.hoursNote}
                </p>
              </div>
            </div>

            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold py-4 rounded-2xl transition-colors shadow-lg"
            >
              <FaWhatsapp size={22} />
              {siteConfig.whatsappText}
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-xl h-[450px] bg-gray-200"
          >
            <iframe
              title="Clínica Óptica Tapia Los Pueblos — Ubicación"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Clinica+Optica+Tapia+Los+Pueblos+Panama&t=&z=15&ie=UTF8&iwloc=&output=embed"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
