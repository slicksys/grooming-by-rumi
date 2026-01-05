"use client"

import { useState } from 'react'
import { Calendar, Loader2, CheckCircle } from 'lucide-react'

const services = ['Basic Bath & Brush', 'Full Grooming Package', 'Nail & Paw Care', 'De-Matting Service', 'Show Cut / Breed Standard']
const times = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']

export default function AppointmentForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', petName: '', petBreed: '', petColor: '', petWeight: '', isVaccinated: false, service: '', preferredDate: '', preferredTime: '', notes: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      const subject = encodeURIComponent(`Appointment Request from ${formData?.name ?? 'Client'} for ${formData?.petName ?? 'Pet'}`)
      const body = encodeURIComponent(`APPOINTMENT REQUEST\n\nClient: ${formData?.name ?? ''}\nEmail: ${formData?.email ?? ''}\nPhone: ${formData?.phone ?? ''}\n\nPet Name: ${formData?.petName ?? ''}\nBreed: ${formData?.petBreed ?? ''}\nColor: ${formData?.petColor ?? ''}\nWeight: ${formData?.petWeight ?? ''}\nVaccinated: ${formData?.isVaccinated ? 'Yes' : 'No'}\n\nService: ${formData?.service ?? ''}\nPreferred Date: ${formData?.preferredDate ?? ''}\nPreferred Time: ${formData?.preferredTime ?? ''}\n\nNotes: ${formData?.notes ?? 'None'}`)
      window.open(`https://mail.google.com/mail/?view=cm&to=rumikolane@gmail.com&su=${subject}&body=${body}`, '_blank')
      
      setSuccess(true)
      setFormData({ name: '', email: '', phone: '', petName: '', petBreed: '', petColor: '', petWeight: '', isVaccinated: false, service: '', preferredDate: '', preferredTime: '', notes: '' })
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-green-600" size={28} />
        </div>
        <h3 className="text-xl font-semibold text-navy mb-2">Request Submitted!</h3>
        <p className="text-gray-600 mb-4">Gmail has opened to send your request. We&apos;ll confirm your appointment soon!</p>
        <button onClick={() => setSuccess(false)} className="text-gold hover:underline">Request another appointment</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Your Name *</label>
          <input type="text" required value={formData?.name ?? ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Email *</label>
          <input type="email" required value={formData?.email ?? ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Phone *</label>
          <input type="tel" required value={formData?.phone ?? ''} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Pet&apos;s Name *</label>
          <input type="text" required value={formData?.petName ?? ''} onChange={(e) => setFormData({ ...formData, petName: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Breed *</label>
          <input type="text" required value={formData?.petBreed ?? ''} onChange={(e) => setFormData({ ...formData, petBreed: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Color</label>
          <input type="text" value={formData?.petColor ?? ''} onChange={(e) => setFormData({ ...formData, petColor: e.target.value })} placeholder="e.g., White, Brown" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Weight (lbs)</label>
          <input type="text" value={formData?.petWeight ?? ''} onChange={(e) => setFormData({ ...formData, petWeight: e.target.value })} placeholder="e.g., 15 lbs" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
        <div className="flex items-center pt-6">
          <input type="checkbox" id="vaccinated" checked={formData?.isVaccinated ?? false} onChange={(e) => setFormData({ ...formData, isVaccinated: e.target.checked })} className="w-5 h-5 text-gold border-gray-300 rounded focus:ring-gold" />
          <label htmlFor="vaccinated" className="ml-2 text-sm font-medium text-navy">Vaccinated</label>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-navy mb-1">Service *</label>
        <select required value={formData?.service ?? ''} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent bg-white">
          <option value="">Select a service</option>
          {services?.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Preferred Date *</label>
          <input type="date" required value={formData?.preferredDate ?? ''} onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Preferred Time *</label>
          <select required value={formData?.preferredTime ?? ''} onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent bg-white">
            <option value="">Select a time</option>
            {times?.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-navy mb-1">Notes</label>
        <textarea rows={3} value={formData?.notes ?? ''} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} placeholder="Any special requests or concerns..." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
      </div>
      <button type="submit" disabled={loading} className="w-full bg-navy text-white py-3 rounded-lg font-semibold hover:bg-gold transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
        {loading ? <Loader2 className="animate-spin" size={20} /> : <Calendar size={20} />}
        {loading ? 'Submitting...' : 'Request Appointment'}
      </button>
      <p className="text-xs text-gray-500 text-center">Your request will be saved and Gmail will open. Appointments confirmed via email/phone.</p>
    </form>
  )
}
