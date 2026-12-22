import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Send, MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react'
import SectionHeader from './SectionHeader'
import SuccessModal from './SuccessModal'
import { useReveal } from './useReveal'

const services = [
  'Money Transfer & Withdrawal',
  'PAN & Aadhaar Services',
  'Travel & Ticket Booking',
  'Xerox & Digital Services',
  'Insurance & Loan Filings',
  'BOB BC Point',
  'Passport Application',
  'Voter ID Services',
  'Mobile, DTH & Bill Payments',
]

const initialForm = { name: '', service: '', message: '' }

export default function Contact() {
  const [ref, visible] = useReveal()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const onEnquiry = (event) => {
      const service = event.detail
      if (!services.includes(service)) return
      setForm(prev => ({ ...prev, service }))
      setErrors(prev => ({ ...prev, service: '' }))
    }
    window.addEventListener('palimar-enquiry', onEnquiry)
    return () => window.removeEventListener('palimar-enquiry', onEnquiry)
  }, [])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.service) e.service = 'Please select a service'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})

    // WhatsApp auto-fill
    const msg = encodeURIComponent(
      `Hello PALIMAR ENTERPRISES,\n\nName: ${form.name}\nService: ${form.service}\nMessage: ${form.message}\n\nI would like to know more about your services.`
    )
    window.open(`https://wa.me/917019397459?text=${msg}`, '_blank')

    setShowModal(true)
    setForm(initialForm)
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <section id="contact" className="section-padding relative"
      style={{ background: 'linear-gradient(180deg, #0f0c02 0%, #0f0c02 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.25), transparent)' }} />

      {/* BG glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-[0.03] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(224,120,32,1) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Get In Touch"
            title="Contact Us"
            subtitle="Reach out and our team will respond promptly to assist you"
          />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-10 items-start">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 flex flex-col gap-3"
          >
            <ContactInfoCard
              icon={MapPin}
              label="Visit Us"
              value="Palimar Enterprises, Peenya, Bengaluru"
              href="https://share.google/0w846f0gf5MHM7bfr"
              external
            />
            <ContactInfoCard
              icon={Phone}
              label="Call Us"
              value="+91 70193 97459"
              href="tel:+917019397459"
            />
            <ContactInfoCard
              icon={MessageCircle}
              label="WhatsApp"
              value="+91 70193 97459"
              href="https://wa.me/917019397459"
              external
            />
            <ContactInfoCard
              icon={Mail}
              label="Email Us"
              value="palimarenterprises1@gmail.com"
              href="mailto:palimarenterprises1@gmail.com"
            />
            <ContactInfoCard
              icon={Clock}
              label="Working Hours"
              value={
                <span>
                  Mon–Sat: 9:00 AM – 9:30 PM<br />
                  Sunday: 9:00 AM – 1:30 PM
                </span>
              }
            />

            {/* Quick action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-1">
              <a
                href="https://wa.me/917019397459"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-body font-medium text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(135deg, #c9650a 0%, #e07820 50%, #f5a623 100%)',
                  color: '#ffffff',
                  boxShadow: '0 4px 20px rgba(224,120,32,0.3)',
                }}
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
              <a
                href="tel:+917019397459"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-body font-light text-xs sm:text-sm tracking-widest uppercase border transition-all duration-300 hover:scale-[1.02]"
                style={{
                  borderColor: 'rgba(224,120,32,0.4)',
                  color: '#e07820',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(224,120,32,0.1)'
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.6)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.4)'
                }}
              >
                <Phone size={15} /> Call Now
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-3"
          >
            <div className="rounded-xl p-5 sm:p-7"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(224,120,32,0.12)',
                backdropFilter: 'blur(12px)',
              }}>
              {/* Form eyebrow */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-5 h-px" style={{ background: 'rgba(224,120,32,0.5)' }} />
                <span className="font-mono text-[10px] tracking-[0.35em] uppercase" style={{ color: 'rgba(224,120,32,0.55)' }}>
                  Send an Inquiry
                </span>
              </div>

              <div className="flex flex-col gap-4">
                {/* Name */}
                <FormField label="Full Name" error={errors.name}>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}
                    className="luxury-input w-full rounded-lg px-4 py-3 text-sm"
                  />
                </FormField>

                {/* Service */}
                <FormField label="Service Required" error={errors.service}>
                  <select
                    value={form.service}
                    onChange={e => handleChange('service', e.target.value)}
                    className="luxury-input w-full rounded-lg px-4 py-3 text-sm appearance-none cursor-pointer"
                  >
                    <option value="">Select a service…</option>
                    {services.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </FormField>

                {/* Message */}
                <FormField label="Your Message" error={errors.message}>
                  <textarea
                    placeholder="Tell us how we can help you…"
                    rows={4}
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                    className="luxury-input w-full rounded-lg px-4 py-3 text-sm resize-none"
                  />
                </FormField>

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  className="mt-1 w-full flex items-center justify-center gap-3 py-3.5 rounded-lg font-body font-medium tracking-widest text-xs sm:text-sm uppercase transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    background: 'linear-gradient(135deg, #c9650a 0%, #e07820 50%, #f5a623 100%)',
                    backgroundSize: '200% auto',
                    color: '#ffffff',
                    boxShadow: '0 4px 24px rgba(224,120,32,0.4)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundPosition = 'right center'
                    e.currentTarget.style.boxShadow = '0 6px 40px rgba(224,120,32,0.6)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundPosition = 'left center'
                    e.currentTarget.style.boxShadow = '0 4px 24px rgba(224,120,32,0.4)'
                  }}
                >
                  <Send size={16} />
                  Send via WhatsApp
                </button>

                <p className="text-center font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
                  ✦ Opens WhatsApp with your details pre-filled ✦
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <SuccessModal show={showModal} onClose={() => setShowModal(false)} />
    </section>
  )
}

function FormField({ label, error, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-mono text-[10px] tracking-[0.35em] uppercase pl-1" style={{ color: 'rgba(224,120,32,0.5)' }}>
        {label}
      </label>
      {children}
      {error && (
        <span className="font-mono text-[9px] tracking-widest text-red-400/70 pl-1">{error}</span>
      )}
    </div>
  )
}

function ContactInfoCard({ icon: Icon, label, value, href, external }) {
  const Inner = (
    <div className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl transition-all duration-300 group"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(224,120,32,0.1)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(224,120,32,0.04)'
        e.currentTarget.style.borderColor = 'rgba(224,120,32,0.22)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
        e.currentTarget.style.borderColor = 'rgba(224,120,32,0.1)'
      }}
    >
      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{ background: 'rgba(224,120,32,0.08)', border: '1px solid rgba(224,120,32,0.15)' }}>
        <Icon size={15} style={{ color: '#e07820' }} className="transition-colors" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-mono text-[9px] tracking-[0.3em] uppercase mb-0.5" style={{ color: 'rgba(224,120,32,0.45)' }}>{label}</div>
        <div className="font-body font-light text-white/60 text-[13px] sm:text-sm leading-snug group-hover:text-white/80 transition-colors break-words">
          {value}
        </div>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
        {Inner}
      </a>
    )
  }
  return Inner
}
