import React from 'react'
import { motion } from 'framer-motion'
import { Award, Users, MapPin, Clock } from 'lucide-react'
import { useReveal } from './useReveal'

const pillars = [
  { icon: Award, value: '10+', label: 'Years of Excellence' },
  { icon: Users, value: '5000+', label: 'Happy Clients' },
  { icon: MapPin, value: 'Peenya', label: 'Bengaluru, KA' },
  { icon: Clock, value: 'Daily', label: 'Open 9AM – 9:30PM' },
]

export default function TrustBanner() {
  const [ref, visible] = useReveal()

  return (
    <section className="relative py-8 sm:py-10"
      style={{ background: 'linear-gradient(180deg, #0f0c02 0%, #120e03 50%, #0f0c02 100%)' }}>
      {/* Top / bottom gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.2), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.2), transparent)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          {pillars.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 16 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="flex items-center gap-3 sm:gap-3.5 p-3.5 sm:p-4 rounded-xl group transition-all duration-300 hover:-translate-y-0.5 h-full"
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
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(224,120,32,0.08)', border: '1px solid rgba(224,120,32,0.15)' }}>
                  <Icon size={17} style={{ color: '#e07820' }} className="transition-colors" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-semibold gold-text-static leading-tight"
                    style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.4rem)', color: '#f5a623', fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                    {p.value}
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.14em] sm:tracking-[0.2em] uppercase mt-0.5 truncate" style={{ color: 'rgba(255,255,255,0.42)' }}>
                    {p.label}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
