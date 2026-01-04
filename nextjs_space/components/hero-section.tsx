"use client"

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star, Award } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-cream to-warm-white">
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Award className="text-gold" size={24} />
            <span className="text-gold font-medium">Certified Pet Stylist</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6">
            Luxury Grooming for Your <span className="text-gold">Beloved</span> Pet
          </h1>
          
          <p className="text-gray-600 text-lg mb-6">
            Experience premium pet styling only available at Grooming by Rumi. Rumi was trained and certified at Merryfield Academy under USA Dog Grooming Champions and has over 14 years of pet styling experience. Rumi is truly talented and a competent pet stylist. You can be sure she will deliver high quality in a safe environment. Your loved one deserves the best.
          </p>
          
          <div className="flex items-center gap-2 mb-8">
            {[1,2,3,4,5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-gold text-gold" />
            ))}
            <span className="text-gray-600 ml-2">5-Star Reviews</span>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="bg-gold text-white px-8 py-3 rounded-full font-semibold hover:bg-navy transition-all shadow-lg hover:shadow-xl">
              Book Appointment
            </Link>
            <Link href="/services" className="border-2 border-navy text-navy px-8 py-3 rounded-full font-semibold hover:bg-navy hover:text-white transition-all">
              View Services
            </Link>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/GroomingStudio.png"
              alt="Rumiko Lane's professional grooming studio"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg">
            <p className="text-sm text-gray-500">Serving</p>
            <p className="font-semibold text-navy">Buford & Alpharetta, GA</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
