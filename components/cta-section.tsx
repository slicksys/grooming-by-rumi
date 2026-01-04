"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, Phone } from 'lucide-react'

export default function CTASection() {
  const { ref, inView } = useInView({ triggerOnce: true })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-navy to-navy/90">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Pamper Your Pet?
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Book your appointment today and give your furry friend the luxury treatment they deserve.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="bg-gold text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-navy transition-all flex items-center gap-2">
              <Calendar size={20} /> Schedule Appointment
            </Link>
            <a href="tel:+1XXXXXXXXXX" className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-navy transition-all flex items-center gap-2">
              <Phone size={20} /> Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
