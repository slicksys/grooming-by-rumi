"use client"

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star, Award } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/CujoCosmoLarge.jpg"
          alt="Beautifully groomed dogs"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Left side - Title */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Award className="text-gold" size={24} />
            <span className="text-gold font-medium">Certified Pet Stylist</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Luxury Grooming for Your <span className="text-gold">Beloved</span> Pet
          </h1>
          
          <div className="flex items-center gap-2 mb-8">
            {[1,2,3,4,5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-gold text-gold" />
            ))}
            <span className="text-gray-200 ml-2">5-Star Reviews</span>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="bg-gold text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-navy transition-all shadow-lg hover:shadow-xl">
              Book Appointment
            </Link>
            <Link href="/services" className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-navy transition-all">
              View Services
            </Link>
          </div>
        </motion.div>
        
        {/* Right side - Description */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl"
        >
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Experience premium pet styling only available at Grooming by Rumi. Rumi was trained and certified at Merryfield Academy under USA Dog Grooming Champions and has over 14 years of pet styling experience. Rumi is truly talented and a competent pet stylist. You can be sure she will deliver high quality in a safe environment. Your loved one deserves the best.
          </p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden relative">
              <Image src="/rumisasha.jpg" alt="Rumi with pet" fill className="object-cover" />
            </div>
            <div>
              <p className="font-semibold text-navy">Rumiko Lane</p>
              <p className="text-sm text-gray-500">Serving Buford & Alpharetta, GA</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
