"use client"

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Heart, Trophy } from 'lucide-react'

export default function AboutPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/businessCard.jpg"
                alt="Rumiko Lane business card"
                fill
                className="object-cover"
              />
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
              Meet <span className="text-gold">Rumi</span>
            </h2>
            
            <p className="text-gray-600 mb-6">
              Rumiko Lane is a Certified Pet Stylist who graduated top of her class from Merryfield Academy, where she trained under USA Dog Grooming Champions. Her instructors recommended she join the USA grooming team—a testament to her exceptional skill.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <Trophy className="text-gold mt-1" size={20} />
                <div>
                  <p className="font-semibold text-navy">Champion-Level Training</p>
                  <p className="text-sm text-gray-500">Trained by USA Dog Grooming Champions</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <GraduationCap className="text-gold mt-1" size={20} />
                <div>
                  <p className="font-semibold text-navy">Top of Class Graduate</p>
                  <p className="text-sm text-gray-500">Merryfield Academy certified</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="text-gold mt-1" size={20} />
                <div>
                  <p className="font-semibold text-navy">Calm, Loving Environment</p>
                  <p className="text-sm text-gray-500">No kennels—pets are pampered throughout</p>
                </div>
              </div>
            </div>
            
            <Link href="/about" className="inline-flex items-center gap-2 text-gold font-semibold hover:text-navy transition-colors">
              Learn More About Rumi →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
