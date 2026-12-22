import React from 'react'
import { MapPin, Phone, Mail, MessageCircle, Clock, ExternalLink } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0f0c02 0%, #000000 100%)' }}>
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.4), transparent)' }} />

      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(rgba(224,120,32,1) 1px, transparent 1px), linear-gradient(90deg, rgba(224,120,32,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* BG glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(224,120,32,1) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-6">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-8 sm:mb-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Logo size="md" />
            </div>
            <p className="font-body font-light text-white/40 text-[13px] leading-relaxed mb-4">
              Your trusted one-stop destination for travel, government ID, insurance, digital, and financial services in Bengaluru.
            </p>
            {/* Social / Action row */}
            <div className="flex gap-3">
              <a href="https://wa.me/917019397459" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 group"
                style={{
                  borderColor: 'rgba(224,120,32,0.25)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.5)'
                  e.currentTarget.style.background = 'rgba(224,120,32,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.25)'
                  e.currentTarget.style.background = 'transparent'
                }}
                title="WhatsApp">
                <MessageCircle size={15} style={{ color: 'rgba(224,120,32,0.6)' }} className="group-hover:text-[#e07820] transition-colors" />
              </a>
              <a href="tel:+917019397459"
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 group"
                style={{
                  borderColor: 'rgba(224,120,32,0.25)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.5)'
                  e.currentTarget.style.background = 'rgba(224,120,32,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.25)'
                  e.currentTarget.style.background = 'transparent'
                }}
                title="Call">
                <Phone size={15} style={{ color: 'rgba(224,120,32,0.6)' }} className="group-hover:text-[#e07820] transition-colors" />
              </a>
              <a href="mailto:palimarenterprises1@gmail.com"
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 group"
                style={{
                  borderColor: 'rgba(224,120,32,0.25)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.5)'
                  e.currentTarget.style.background = 'rgba(224,120,32,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.25)'
                  e.currentTarget.style.background = 'transparent'
                }}
                title="Email">
                <Mail size={15} style={{ color: 'rgba(224,120,32,0.6)' }} className="group-hover:text-[#e07820] transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="flex flex-col gap-2">
              {[
                { label: 'Home', id: '#home' },
                { label: 'Our Services', id: '#services' },
                { label: 'Client Reviews', id: '#reviews' },
                { label: 'Contact Us', id: '#contact' },
              ].map(link => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="font-body font-light text-[13px] transition-colors duration-300 flex items-center gap-2 group"
                    style={{
                      color: 'rgba(255,255,255,0.35)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e07820'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
                  >
                    <span className="w-4 h-px transition-all duration-300" style={{ background: 'rgba(224,120,32,0.2)' }}
                      onMouseEnter={e => {
                        e.style.width = '24px'
                        e.style.background = 'rgba(224,120,32,0.5)'
                      }}
                      onMouseLeave={e => {
                        e.style.width = '16px'
                        e.style.background = 'rgba(224,120,32,0.2)'
                      }}
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <FooterHeading>Our Services</FooterHeading>
            <ul className="flex flex-col gap-2">
              {[
                'Money Transfer & Withdrawal',
                'PAN & Aadhaar Services',
                'Travel & Ticket Booking',
                'Xerox & Digital Services',
                'Insurance & Loan Filings',
                'BOB BC Point',
                'Passport Application',
                'Voter ID Services',
                'Mobile, DTH & Bill Payments',
              ].map(s => (
                <li key={s}>
                  <button
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent('palimar-enquiry', { detail: s }))
                      scrollTo('#contact')
                    }}
                    className="font-body font-light text-[13px] transition-colors duration-300 flex items-center gap-2 group text-left"
                    style={{
                      color: 'rgba(255,255,255,0.35)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#e07820'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
                  >
                    <span className="w-4 h-px flex-shrink-0 transition-all duration-300" style={{ background: 'rgba(224,120,32,0.2)' }}
                      onMouseEnter={e => {
                        e.style.width = '24px'
                        e.style.background = 'rgba(224,120,32,0.5)'
                      }}
                      onMouseLeave={e => {
                        e.style.width = '16px'
                        e.style.background = 'rgba(224,120,32,0.2)'
                      }}
                    />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <FooterHeading>Contact & Hours</FooterHeading>
            <div className="flex flex-col gap-4">
              <a href="https://share.google/0w846f0gf5MHM7bfr"
                target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-3 group">
                <MapPin size={14} style={{ color: 'rgba(224,120,32,0.4)' }} className="group-hover:text-[#e07820] mt-0.5 flex-shrink-0 transition-colors" />
                <span className="font-body font-light text-white/35 text-sm group-hover:text-white/55 transition-colors leading-relaxed">
                  Palimar Enterprises,<br />Peenya, Bengaluru
                </span>
              </a>
              <a href="tel:+917019397459" className="flex items-center gap-3 group">
                <Phone size={14} style={{ color: 'rgba(224,120,32,0.4)' }} className="group-hover:text-[#e07820] flex-shrink-0 transition-colors" />
                <span className="font-body font-light text-white/35 text-sm group-hover:text-[#e07820] transition-colors">
                  +91 70193 97459
                </span>
              </a>
              <a href="mailto:palimarenterprises1@gmail.com" className="flex items-center gap-3 group">
                <Mail size={14} style={{ color: 'rgba(224,120,32,0.4)' }} className="group-hover:text-[#e07820] flex-shrink-0 transition-colors" />
                <span className="font-body font-light text-white/35 text-[13px] group-hover:text-[#e07820] transition-colors break-all">
                  palimarenterprises1@gmail.com
                </span>
              </a>

              {/* Hours */}
              <div className="mt-1 p-4 rounded-xl"
                style={{ background: 'rgba(224,120,32,0.04)', border: '1px solid rgba(224,120,32,0.1)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={13} style={{ color: 'rgba(224,120,32,0.5)' }} />
                  <span className="font-mono text-[9px] tracking-[0.35em] uppercase" style={{ color: 'rgba(224,120,32,0.5)' }}>Working Hours</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-body font-light text-white/30 text-xs">Mon – Sat</span>
                    <span className="font-mono text-[10px]" style={{ color: 'rgba(224,120,32,0.5)' }}>9:00 AM – 9:30 PM</span>
                  </div>
                  <div className="h-px my-0.5" style={{ background: 'rgba(224,120,32,0.1)' }} />
                  <div className="flex justify-between items-center">
                    <span className="font-body font-light text-white/30 text-xs">Sunday</span>
                    <span className="font-mono text-[10px]" style={{ color: 'rgba(224,120,32,0.5)' }}>9:00 AM – 1:30 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-5"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.2), transparent)' }} />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
          <p className="font-mono text-[10px] tracking-[0.25em] text-white/20 uppercase">
            © {year} Palimar Enterprises. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-blue-500/30" />
            <span className="font-mono text-[10px] tracking-[0.25em] text-white/15 uppercase">
              Peenya, Bengaluru, Karnataka
            </span>
            <div className="w-1 h-1 rounded-full bg-blue-500/30" />
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterHeading({ children }) {
  return (
    <div className="mb-5">
      <h4 className="font-mono text-[10px] tracking-[0.4em] text-blue-500/60 uppercase mb-2">
        {children}
      </h4>
      <div className="w-8 h-px bg-blue-500/30" />
    </div>
  )
}
