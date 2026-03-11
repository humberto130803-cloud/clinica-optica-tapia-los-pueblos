import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'
import siteConfig from '../siteConfig'

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <button
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-[#EFF9FD] transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="font-heading font-semibold text-[#2E2E2E] pr-4 text-sm sm:text-base">
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0"
        >
          <FiChevronDown className="text-[#1A5F7A]" size={20} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-[#5A6A72] text-sm leading-relaxed border-t border-gray-100 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-[#0D3D52]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-[#A8D5E2]/20 text-[#A8D5E2] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Preguntas Frecuentes
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">
            ¿Tienes alguna{' '}
            <span className="text-[#A8D5E2]">pregunta?</span>
          </h2>
          <p className="text-white/70">
            Aquí encontrarás respuestas a las dudas más comunes de nuestros
            pacientes.
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="space-y-3">
          {siteConfig.faq.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-white/70 text-sm mb-4">
            ¿No encontraste tu respuesta?
          </p>
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold px-7 py-3.5 rounded-full transition-all hover:scale-105"
          >
            Contáctanos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
