"use client"

import { useState } from 'react'
import { Send, Loader2 } from 'lucide-react'

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      const subject = encodeURIComponent(`New message from ${formData?.name ?? 'Website Visitor'}`)
      const body = encodeURIComponent(`Name: ${formData?.name ?? ''}\nEmail: ${formData?.email ?? ''}\nPhone: ${formData?.phone ?? 'Not provided'}\n\nMessage:\n${formData?.message ?? ''}`)
      window.open(`https://mail.google.com/mail/?view=cm&to=rumikolane@gmail.com&su=${subject}&body=${body}`, '_blank')
      
      setSuccess(true)
      setFormData({ name: '', email: '', phone: '', message: '' })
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
          <Send className="text-green-600" size={28} />
        </div>
        <h3 className="text-xl font-semibold text-navy mb-2">Message Sent!</h3>
        <p className="text-gray-600 mb-4">Gmail has opened to send your message. We&apos;ll get back to you soon!</p>
        <button onClick={() => setSuccess(false)} className="text-gold hover:underline">Send another message</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Name *</label>
          <input type="text" required value={formData?.name ?? ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Email *</label>
          <input type="email" required value={formData?.email ?? ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-navy mb-1">Phone</label>
        <input type="tel" value={formData?.phone ?? ''} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-navy mb-1">Message *</label>
        <textarea required rows={4} value={formData?.message ?? ''} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent" />
      </div>
      <button type="submit" disabled={loading} className="w-full bg-gold text-white py-3 rounded-lg font-semibold hover:bg-navy transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
        {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
        {loading ? 'Sending...' : 'Send Message'}
      </button>
      <p className="text-xs text-gray-500 text-center">Your message will be saved and Gmail will open to send the email.</p>
    </form>
  )
}
