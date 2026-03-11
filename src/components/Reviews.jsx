import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          size={16}
          className={star <= rating ? 'text-yellow-400' : 'text-gray-200'}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="resenas" className="py-20 bg-[#FAFAF7]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#A8D5E2]/30 text-[#1A5F7A] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Lo que dicen nuestros pacientes
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#2E2E2E] mb-4">
            Reseñas de{' '}
            <span className="text-[#1A5F7A]">nuestros clientes</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex">
              {[1, 2, 3, 4].map((s) => (
                <FaStar key={s} className="text-yellow-400" size={22} />
              ))}
              <FaStar className="text-gray-300" size={22} />
            </div>
            <span className="font-heading font-bold text-2xl text-[#2E2E2E]">
              {siteConfig.overallRating.toFixed(1)}
            </span>
            <span className="text-[#5A6A72] text-sm flex items-center gap-1">
              <FaGoogle className="text-[#4285F4]" size={14} />
              Google Reviews
            </span>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-7 shadow-md hover:shadow-lg transition-shadow border border-gray-100"
            >
              {/* Quote mark */}
              <div className="text-5xl font-heading text-[#A8D5E2] leading-none mb-3">
                "
              </div>
              <p className="text-[#5A6A72] leading-relaxed mb-6 text-sm">
                {review.text}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-heading font-semibold text-[#2E2E2E] text-sm">
                    {review.name}
                  </div>
                  <div className="text-xs text-[#5A6A72]">{review.role}</div>
                </div>
                <StarRating rating={review.rating} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-[#5A6A72] text-sm">
            ¿Ya nos visitaste? ¡Ayúdanos dejando tu reseña en Google!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
