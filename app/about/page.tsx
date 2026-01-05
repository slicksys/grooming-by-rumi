import Header from '@/components/header'
import Footer from '@/components/footer'
import Image from 'next/image'
import { GraduationCap, Award, Heart, Star, CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'About Rumiko Lane | Certified Pet Stylist',
  description: 'Learn about Rumiko Lane, a top-of-class graduate from Merryfield Academy, trained by USA Dog Grooming Champions.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-28 pb-16 bg-gradient-to-br from-cream to-warm-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4">About <span className="text-gold">Rumi</span></h1>
            <p className="text-gray-600 max-w-2xl mx-auto">A passionate pet stylist dedicated to making every furry friend look and feel their best.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-600 text-lg">
                Rumiko Lane is a Certified Pet Stylist who has dedicated herself to the art and science of pet grooming. She trained at the prestigious <strong className="text-navy">Merryfield School of Pet Grooming</strong>, where she learned under instructors who are <strong className="text-gold">USA Dog Grooming Champions</strong>.
              </p>
              
              <p className="text-gray-600 text-lg">
                Graduating <strong className="text-navy">top of her class</strong>, Rumi received recommendations to join the USA grooming team—an honor reserved for only the most talented stylists. Her expertise spans breed-specific grooming, show cuts, and creative styling for small to medium breeds.
              </p>
              
              <p className="text-gray-600 text-lg">
                What sets Rumi apart is her genuine love for animals. She talks to her clients throughout their stay, ensuring they feel calm and comfortable. Her home studio is commercially equipped yet designed to promote relaxation—<strong className="text-gold">pets are never left in a kennel</strong>.
              </p>
            </div>
            
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image src="/merryfieldacademy.jpg" alt="Merryfield School of Pet Grooming" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gold text-white p-4 rounded-xl shadow-lg">
                <GraduationCap size={32} />
                <p className="font-semibold mt-1">Merryfield Certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Gallery Section - Rumi's Love for Pets */}
      <section className="py-16 bg-navy">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white text-center mb-4">A True <span className="text-gold">Pet Lover</span></h2>
          <p className="text-gray-300 text-center mb-12 max-w-2xl mx-auto">Every pet that visits Rumi receives personalized attention and care. Here are some of our happy clients!</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/rumi-and-blizzard.jpg" alt="Rumi with Blizzard" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/rumi-and-sasha.jpg" alt="Rumi with Sasha" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/rumi-and-sophie2.jpg" alt="Rumi with Sophie" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src="/rumi-and-sophie.jpg" alt="Beautifully groomed Cosmo" fill className="object-cover hover:scale-105 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-navy text-center mb-12">Why Choose <span className="text-gold">Grooming by Rumi</span></h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Champion-Trained', desc: 'Learned from USA Dog Grooming Champions' },
              { icon: Star, title: 'Top Graduate', desc: 'Graduated top of her class at Merryfield Academy' },
              { icon: Heart, title: 'Pet-First Approach', desc: 'Talks to pets throughout, never uses kennels' },
              { icon: CheckCircle, title: 'High-End Breeds', desc: 'Expert in standard cuts and show cuts' },
              { icon: GraduationCap, title: 'Fully Certified', desc: 'Professional certification and ongoing education' },
              { icon: Star, title: 'Luxury Experience', desc: 'Calm, commercial-grade home studio' },
            ].map((item) => {
              const Icon = item?.icon
              return (
                <div key={item?.title} className="bg-cream p-6 rounded-xl">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mb-4">
                    {Icon && <Icon className="text-gold" size={24} />}
                  </div>
                  <h3 className="font-semibold text-navy mb-2">{item?.title}</h3>
                  <p className="text-gray-600 text-sm">{item?.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
