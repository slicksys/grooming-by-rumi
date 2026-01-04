"use client"

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Scissors } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services & Pricing' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-warm-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Scissors className="w-8 h-8 text-gold" />
          <span className="text-xl font-semibold text-navy">Rumiko Lane</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          {navLinks?.map((link) => (
            <Link
              key={link?.href}
              href={link?.href ?? '/'}
              className="text-navy hover:text-gold transition-colors font-medium"
            >
              {link?.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-gold text-white px-5 py-2 rounded-full hover:bg-navy transition-colors"
          >
            Book Now
          </Link>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-navy"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream border-t"
          >
            <nav className="flex flex-col p-4 gap-3">
              {navLinks?.map((link) => (
                <Link
                  key={link?.href}
                  href={link?.href ?? '/'}
                  onClick={() => setMobileOpen(false)}
                  className="text-navy hover:text-gold py-2 font-medium"
                >
                  {link?.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="bg-gold text-white px-5 py-2 rounded-full text-center hover:bg-navy transition-colors"
              >
                Book Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
