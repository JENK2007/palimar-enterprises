import React from 'react'
import { motion } from 'framer-motion'
import { Plane, CreditCard, Shield, Wallet, FileText, Headphones, Stamp, Vote, Smartphone } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { useReveal } from './useReveal'

const services = [
  {
    icon: Wallet,
    title: 'Money Transfer & Withdrawal',
    description: 'Fast and secure money transfer services including NEFT, IMPS, and UPI transactions. Instant cash withdrawal and deposit assistance for all major banks and payment wallets.',
    tag: 'Banking & Finance',
  },
  {
    icon: CreditCard,
    title: 'PAN & Aadhaar Services',
    description: 'Hassle-free PAN card applications, Aadhaar card updates, corrections, and other government ID documentation assistance.',
    tag: 'Government ID',
  },
  {
    icon: Plane,
    title: 'Travel & Ticket Booking',
    description: 'Premium domestic and international flight bookings, train/bus ticket reservations, and customized travel packages.',
    tag: 'Travel',
  },
  {
    icon: FileText,
    title: 'Xerox & Digital Services',
    description: 'High-speed photocopy services and professional document lamination for IDs, certificates, and everyday paperwork.',
    tag: 'Digital',
  },
  {
    icon: Shield,
    title: 'Insurance & Loan Filings',
    description: 'Comprehensive life, health, and vehicle insurance plans alongside expert assistance for personal and business loan applications.',
    tag: 'Finance & Insurance',
  },
  {
    icon: Headphones,
    title: 'BOB BC Point',
    description: 'Authorized Bank of Baroda Business Correspondent Point offering banking services including account opening, cash deposit, withdrawal, and money transfer facilities.',
    tag: 'Support',
  },
  {
    icon: Stamp,
    title: 'Passport Application',
    description: 'Passport applications and renewals, including fresh passports, reissue after expiry, and updates to name, address, and other personal details.',
    tag: 'Government ID',
  },
  {
    icon: Vote,
    title: 'Voter ID Services',
    description: 'New voter ID (EPIC) applications, name and address corrections, and electoral roll updates handled at the counter.',
    tag: 'Government ID',
  },
  {
    icon: Smartphone,
    title: 'Mobile, DTH & Bill Payments',
    description: 'Instant mobile and DTH recharges, plus electricity, water, and other utility bill payments for all major providers.',
    tag: 'Digital',
  },
]

export default function Services() {
  const [ref, visible] = useReveal()

  return (
    <section id="services" className="section-padding relative" style={{ background: 'linear-gradient(180deg, #0f0c02 0%, #120e03 50%, #0f0c02 100%)' }}>
      {/* Background detail */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(224,120,32,1) 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.4), transparent)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              eyebrow="What We Offer"
              title="Our Premium Services"
              subtitle="Comprehensive solutions crafted with precision and expertise for every need"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} visible={visible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index, visible }) {
  const Icon = service.icon

  const openEnquiry = () => {
    window.dispatchEvent(new CustomEvent('palimar-enquiry', { detail: service.title }))
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onClick={openEnquiry}
      className="group relative flex h-full w-full flex-col rounded-xl p-4 sm:p-5 text-left cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(224,120,32,0.18)',
        backdropFilter: 'blur(10px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(224,120,32,0.045)'
        e.currentTarget.style.borderColor = 'rgba(224,120,32,0.32)'
        e.currentTarget.style.boxShadow = '0 6px 28px rgba(224,120,32,0.1)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
        e.currentTarget.style.borderColor = 'rgba(224,120,32,0.18)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-14 h-14 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(224,120,32,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Consistent header row: Icon + Tag */}
      <div className="flex items-center justify-between gap-3 mb-3.5">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
          style={{
            background: 'rgba(224,120,32,0.08)',
            border: '1px solid rgba(224,120,32,0.18)',
          }}
        >
          {service.title === 'BOB BC Point' ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
            }}>
              <span style={{
                fontSize: '11px',
                fontWeight: '800',
                color: '#e07820',
                fontFamily: 'serif',
                letterSpacing: '0.5px',
              }}>BOB</span>
              <span style={{
                fontSize: '5.5px',
                color: 'rgba(224,120,32,0.6)',
                letterSpacing: '0.8px',
                fontFamily: 'sans-serif',
                marginTop: '1px',
              }}>BANK</span>
            </div>
          ) : (
            <Icon size={18} className="text-blue-500 group-hover:text-blue-300 transition-colors" />
          )}
        </div>

        <span className="font-mono text-[8.5px] sm:text-[9px] tracking-[0.14em] sm:tracking-[0.18em] text-blue-400/70 uppercase px-2 py-1 rounded-md border border-blue-500/15 bg-blue-500/5 whitespace-nowrap">
          {service.tag}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-display font-semibold text-white text-[15px] sm:text-base leading-snug mb-1.5 group-hover:text-blue-100 transition-colors duration-300">
        {service.title}
      </h3>

      {/* Description */}
      <p className="font-body font-light text-white/45 text-[13px] leading-[1.5] group-hover:text-white/60 transition-colors duration-300 flex-1">
        {service.description}
      </p>

      {/* Bottom accent line (absolute so it doesn't add vertical height) */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, rgba(224,120,32,0.65), transparent)' }} />
    </motion.button>
  )
}
