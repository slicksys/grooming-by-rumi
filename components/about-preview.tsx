"use client"

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Heart, Trophy, Sparkles } from 'lucide-react'

export default function AboutPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-4">
        {/* Meet Rumi Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-20"
        >
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/rumi-and-sophie.jpg"
                alt="Rumi with a happy client"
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

        {/* Studio Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">
              Our <span className="text-gold">Studio</span>
            </h2>
            
            <p className="text-gray-600 mb-6">
              Step into a fully equipped, modern grooming studio designed with your pet&apos;s comfort and safety in mind. Our space features professional-grade grooming tables, state-of-the-art bathing stations, and high-velocity dryers for efficient, stress-free grooming sessions.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Sparkles className="text-gold mt-1" size={20} />
                <div>
                  <p className="font-semibold text-navy">Modern Equipment</p>
                  <p className="text-sm text-gray-500">Professional-grade tools for superior results</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="text-gold mt-1" size={20} />
                <div>
                  <p className="font-semibold text-navy">Stress-Free Environment</p>
                  <p className="text-sm text-gray-500">Quiet, calm atmosphere for anxious pets</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative order-1 md:order-2">
            <div className="relative aspect-[4/3] max-w-lg mx-auto rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/GroomingStudio.png"
                alt="Rumiko Lane's professional grooming studio"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
