import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-[#1A5F7A] py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {siteConfig.trustStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-heading font-bold text-3xl text-[#A8D5E2] mb-1">
                {stat.value}
              </div>
              <div className="text-white/75 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
