import Header from '@/components/header'
import Footer from '@/components/footer'
import ContactForm from '@/components/contact-form'
import AppointmentForm from '@/components/appointment-form'
import { Phone, Mail, MapPin, Clock, Instagram } from 'lucide-react'

export const metadata = {
  title: 'Contact & Schedule | Rumiko Lane Pet Styling',
  description: 'Book your pet grooming appointment with Rumiko Lane. Serving Buford & Alpharetta, Georgia.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-28 pb-16 bg-gradient-to-br from-cream to-warm-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4">Contact & <span className="text-gold">Schedule</span></h1>
            <p className="text-gray-600 max-w-2xl mx-auto">Ready to pamper your pet? Get in touch or request an appointment below.</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold text-navy mb-6">Send a Message</h2>
                <ContactForm />
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold text-navy mb-6">Request an Appointment</h2>
                <AppointmentForm />
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-navy text-white p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-6">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="text-gold mt-1" size={20} />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-300">(XXX) XXX-XXXX</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="text-gold mt-1" size={20} />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-300">rumikolane@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="text-gold mt-1" size={20} />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-gray-300">Buford / Alpharetta, GA<br />(Address provided upon booking)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="text-gold mt-1" size={20} />
                    <div>
                      <p className="font-medium">Hours</p>
                      <p className="text-gray-300">By Appointment Only</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <a href="https://www.instagram.com/rumiyperro" target="_blank" rel="noopener" className="block bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl hover:opacity-90 transition-opacity">
                <Instagram size={32} className="mb-3" />
                <p className="font-bold text-lg">Follow @rumiyperro</p>
                <p className="text-sm opacity-90">See our beautiful work on Instagram</p>
              </a>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
