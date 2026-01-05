import Header from '@/components/header'
import Footer from '@/components/footer'
import Link from 'next/link'
import Image from 'next/image'
import { Droplets, Scissors, PawPrint, Sparkles, Wind, Bug, Package, CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Services & Pricing | Rumiko Lane Pet Styling',
  description: 'Premium dog grooming services in Buford & Alpharetta, GA. Bath, full groom, nail care, de-matting, and show cuts.',
}

const services = [
  { icon: Droplets, title: 'Basic Bath & Brush', price: '$65 - $85', desc: 'Shampoo, conditioning, blow dry, brush out, ear cleaning, and light cologne.', features: ['Premium shampoo', 'Conditioning treatment', 'Blow dry & brush', 'Ear cleaning'] },
  { icon: Scissors, title: 'Full Grooming Package', price: '$95 - $135', desc: 'Complete grooming including bath, haircut, nail trim, ear cleaning, and styling.', features: ['Everything in Basic Bath', 'Breed-specific haircut', 'Nail trim & file', 'Sanitary trim'] },
  { icon: PawPrint, title: 'Nail & Paw Care', price: '$25 - $35', desc: 'Nail trimming, filing, and paw pad treatment for comfort and health.', features: ['Nail trim', 'Smooth filing', 'Paw pad moisturizing', 'Quick walk-in service'] },
  { icon: Wind, title: 'De-Matting Service', price: '$30 - $60+', desc: 'Gentle removal of mats and tangles to restore coat health.', features: ['Gentle technique', 'Conditioning spray', 'Tangle removal', 'Price varies by severity'] },
  { icon: Sparkles, title: 'Show Cut / Breed Standard', price: '$150 - $200+', desc: 'Competition-quality styling following breed standards for show dogs.', features: ['AKC breed standards', 'Precision scissoring', 'Hand stripping (if needed)', 'Show-ready finish'] },
  { icon: Bug, title: 'Flea & Tick Treatment', price: '$20 add-on', desc: 'Medicated bath treatment to eliminate fleas and ticks.', features: ['Medicated shampoo', 'Thorough treatment', 'Coat inspection', 'Prevention tips'] },
]

const packages = [
  { name: 'Pamper Package', visits: 4, discount: '10%', desc: 'Prepay for 4 full grooms', price: '$342', original: '$380' },
  { name: 'VIP Package', visits: 6, discount: '15%', desc: 'Prepay for 6 full grooms', price: '$485', original: '$570', popular: true },
  { name: 'Annual Wellness', visits: 12, discount: '20%', desc: 'Monthly grooming for a year', price: '$912', original: '$1,140' },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-28 pb-16 bg-gradient-to-br from-cream to-warm-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4">Services & <span className="text-gold">Pricing</span></h1>
            <p className="text-gray-600 max-w-2xl mx-auto">Premium grooming services for small to medium breeds. Every pet receives personalized attention in a calm, kennel-free environment.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services?.map((service) => {
              const Icon = service?.icon
              return (
                <div key={service?.title} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all">
                  <div className="w-14 h-14 bg-cream rounded-full flex items-center justify-center mb-4">
                    {Icon && <Icon className="text-gold" size={28} />}
                  </div>
                  <h3 className="font-semibold text-navy text-xl mb-1">{service?.title}</h3>
                  <p className="text-gold font-bold text-lg mb-3">{service?.price}</p>
                  <p className="text-gray-600 text-sm mb-4">{service?.desc}</p>
                  <ul className="space-y-2">
                    {service?.features?.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle size={16} className="text-gold" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-navy">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <Package className="text-gold mx-auto mb-4" size={40} />
            <h2 className="text-3xl font-bold text-white mb-4">Prepaid <span className="text-gold">Packages</span></h2>
            <p className="text-gray-300">Save when you prepay for multiple grooming sessions.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {packages?.map((pkg) => (
              <div key={pkg?.name} className={`bg-white p-6 rounded-xl relative ${pkg?.popular ? 'ring-4 ring-gold' : ''}`}>
                {pkg?.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-white text-sm px-4 py-1 rounded-full">Most Popular</span>}
                <h3 className="font-bold text-navy text-xl mb-2">{pkg?.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{pkg?.desc}</p>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-gold">{pkg?.price}</span>
                  <span className="text-gray-400 line-through ml-2">{pkg?.original}</span>
                </div>
                <p className="text-green-600 font-semibold mb-4">Save {pkg?.discount}!</p>
                <Link href="/contact" className="block text-center bg-navy text-white py-2 rounded-full hover:bg-gold transition-colors">
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Gallery of groomed pets */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy text-center mb-4">Our <span className="text-gold">Happy Clients</span></h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">See the beautiful results of Rumi&apos;s expert grooming.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/superdog.jpg" alt="Beautiful Bernese Mountain Dog" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/riley.jpg" alt="Riley after grooming" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/AlsoRiley.jpg" alt="Riley looking handsome" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/cute.jpg" alt="Adorable pup with bow" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/poodle.jpg" alt="Poodle grooming" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/cosmo.jpg" alt="Cosmo looking fabulous" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-cream text-center">
        <p className="text-gray-500 text-sm max-w-3xl mx-auto mb-2 px-4">
          * All prices listed are approximate and subject to change based on size, weight, breed, and condition of pet&apos;s coat. Please contact us for a personalized quote.
        </p>
        <p className="text-gray-500 text-sm max-w-3xl mx-auto mb-4 px-4">
          * References are available on request or see for yourself, <a href="https://www.instagram.com/rumiyperro/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-navy underline font-medium">visit my portfolio</a>.
        </p>
        <Link href="/contact" className="bg-gold text-white px-8 py-3 rounded-full font-semibold hover:bg-navy transition-all inline-block">
          Book Your Appointment
        </Link>
      </section>
      
      <Footer />
    </main>
  )
}
