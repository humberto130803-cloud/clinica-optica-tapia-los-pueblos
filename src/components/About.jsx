import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'

const values = [
  'Atención personalizada para cada paciente',
  'Profesionales con experiencia en salud visual',
  'Seguimiento continuo de tu caso',
  'Ambiente cálido y de confianza',
  'Precios accesibles para toda la familia',
  'Amplia variedad de armazones y lentes',
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-[#FAFAF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
                alt="Clínica óptica profesional"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1A5F7A]/30 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 max-w-[220px]"
            >
              <div className="text-4xl mb-2">👁️</div>
              <div className="font-heading font-bold text-[#1A5F7A] text-lg">
                Tu visión,
              </div>
              <div className="font-heading font-bold text-[#F4A896] text-lg">
                nuestra misión
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Cuidado visual integral
              </div>
            </motion.div>

            {/* Decorative blob */}
            <div className="absolute -top-6 -left-6 w-28 h-28 bg-[#A8D5E2]/30 rounded-full blur-2xl" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-[#A8D5E2]/30 text-[#1A5F7A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Quiénes Somos
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#2E2E2E] mb-5 leading-tight">
              Una clínica con el corazón
              <span className="text-[#1A5F7A]"> en Los Pueblos</span>
            </h2>
            <p className="text-[#5A6A72] text-lg leading-relaxed mb-6">
              En Clínica Óptica Tapia nos especializamos en brindarte atención
              visual de calidad con el calor humano que te mereces. Somos parte
              de la comunidad de Los Pueblos y entendemos las necesidades de
              nuestros vecinos.
            </p>
            <p className="text-[#5A6A72] leading-relaxed mb-8">
              Nuestro enfoque va más allá del examen de la vista: hacemos
              seguimiento continuo de tu caso para asegurarnos de que tu salud
              visual esté siempre en las mejores manos.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <FiCheckCircle className="text-[#1A5F7A] mt-0.5 shrink-0" size={18} />
                  <span className="text-[#2E2E2E] text-sm">{v}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
