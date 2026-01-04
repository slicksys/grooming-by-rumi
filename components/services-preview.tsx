"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Droplets, Scissors, PawPrint, Sparkles } from 'lucide-react'

const services = [
  { icon: Droplets, title: 'Bath & Brush', price: 'From $65', desc: 'Deep cleansing, conditioning, and brush out' },
  { icon: Scissors, title: 'Full Groom', price: 'From $95', desc: 'Complete styling with breed-specific cuts' },
  { icon: PawPrint, title: 'Nail & Paw Care', price: 'From $25', desc: 'Nail trim, filing, and paw pad treatment' },
  { icon: Sparkles, title: 'Show Cut', price: 'From $150', desc: 'Competition-quality breed standard styling' },
]

export default function ServicesPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-20 bg-warm-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Premium <span className="text-gold">Services</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto">From basic baths to show-quality cuts, every pet receives personalized attention in a calm, kennel-free environment.</p>
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services?.map((service, i) => {
            const Icon = service?.icon
            return (
              <motion.div
                key={service?.title ?? i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-cream rounded-full flex items-center justify-center mb-4 group-hover:bg-gold transition-colors">
                  {Icon && <Icon className="text-gold group-hover:text-white transition-colors" size={28} />}
                </div>
                <h3 className="font-semibold text-navy text-lg mb-1">{service?.title}</h3>
                <p className="text-gold font-medium mb-2">{service?.price}</p>
                <p className="text-gray-500 text-sm">{service?.desc}</p>
              </motion.div>
            )
          })}
        </div>
        
        <div className="text-center mt-10">
          <Link href="/services" className="bg-navy text-white px-8 py-3 rounded-full font-semibold hover:bg-gold transition-all inline-block">
            View All Services & Pricing
          </Link>
        </div>
      </div>
    </section>
  )
}
