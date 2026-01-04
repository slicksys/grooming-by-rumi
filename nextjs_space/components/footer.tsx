import Link from 'next/link'
import { Scissors, Instagram, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="w-6 h-6 text-gold" />
              <span className="text-xl font-semibold">Rumiko Lane</span>
            </div>
            <p className="text-gray-300 text-sm">Certified Pet Stylist providing luxury grooming services in Buford & Alpharetta, Georgia.</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gold">Quick Links</h4>
            <nav className="flex flex-col gap-2 text-sm">
              <Link href="/about" className="hover:text-gold transition-colors">About Rumi</Link>
              <Link href="/services" className="hover:text-gold transition-colors">Services & Pricing</Link>
              <Link href="/contact" className="hover:text-gold transition-colors">Contact</Link>
            </nav>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gold">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <div className="flex items-center gap-2"><Phone size={16} /><span>(XXX) XXX-XXXX</span></div>
              <div className="flex items-center gap-2"><Mail size={16} /><span>rumikolane@gmail.com</span></div>
              <a href="https://www.instagram.com/rumiyperro" target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-gold transition-colors"><Instagram size={16} /><span>@rumiyperro</span></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          © 2026 Rumiko Lane Pet Styling. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
