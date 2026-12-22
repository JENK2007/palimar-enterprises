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
    <section className="relative py-16"
      style={{ background: 'linear-gradient(180deg, #0f0c02 0%, #120e03 50%, #0f0c02 100%)' }}>
      {/* Top / bottom gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.2), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.2), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl group transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(224,120,32,0.08)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(224,120,32,0.04)'
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.18)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.08)'
                }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(224,120,32,0.07)', border: '1px solid rgba(224,120,32,0.12)' }}>
                  <Icon size={18} style={{ color: '#e07820' }} className="transition-colors" />
                </div>
                <div className="font-display font-semibold gold-text-static mb-1"
                  style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#f5a623', fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                  {p.value}
                </div>
                <div className="font-mono text-[9px] tracking-[0.35em] uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {p.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
