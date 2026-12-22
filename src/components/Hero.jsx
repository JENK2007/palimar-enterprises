import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, MessageCircle, Phone } from 'lucide-react'

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 8 + 4,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 6,
  duration: Math.random() * 4 + 6,
}))

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: '#0f0c02',
        backgroundImage: 'url(\'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80\')',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundAttachment: 'fixed',
      }}>
      {/* Dark overlay */}
      <div className="bg-overlay" style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(3, 2, 0, 0.45) 0%, rgba(5, 4, 0, 0.35) 40%, rgba(8, 6, 0, 0.25) 100%)',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      {/* Subtle top fade overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.06) 30%, transparent 55%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Cinematic gradient overlays */}
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(224,120,32,0.08) 0%, transparent 70%)',
          zIndex: 2,
        }}
      />
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 80% 80%, rgba(224,120,32,0.04) 0%, transparent 60%)',
          zIndex: 2,
        }}
      />
      <div className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 20% 50%, rgba(224,120,32,0.03) 0%, transparent 60%)',
          zIndex: 2,
        }}
      />

      {/* Dark overlay - ellipse at top */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 120% 55% at 50% 0%, rgba(3,2,0,0.55) 0%, rgba(4,3,0,0.35) 30%, rgba(5,4,0,0.20) 55%, transparent 75%)',
        zIndex: 2,
      }} />

      {/* Dark overlay - linear gradient top to bottom */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, rgba(5,5,5,0.8) 0%, rgba(5,5,5,0.3) 40%, transparent 70%)',
        zIndex: 2,
      }} />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(224,120,32,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(224,120,32,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          zIndex: 2,
        }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: `radial-gradient(circle, rgba(224,120,32,0.7) 0%, transparent 70%)`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            zIndex: 2,
          }}
        />
      ))}

      {/* Decorative lines */}
      <div className="absolute left-0 top-1/3 w-32 h-px opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, #e07820)', zIndex: 2 }} />
      <div className="absolute right-0 top-2/3 w-32 h-px opacity-20"
        style={{ background: 'linear-gradient(90deg, #e07820, transparent)', zIndex: 2 }} />
      <div className="absolute left-8 top-1/4 w-px h-32 opacity-10"
        style={{ background: 'linear-gradient(180deg, transparent, #e07820, transparent)', zIndex: 2 }} />
      <div className="absolute right-8 top-1/2 w-px h-32 opacity-10"
        style={{ background: 'linear-gradient(180deg, transparent, #e07820, transparent)', zIndex: 2 }} />

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-8 max-w-6xl mx-auto pt-24" style={{ zIndex: 3 }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-12 h-px" style={{ background: 'rgba(224,120,32,0.5)' }} />
          <span className="font-mono text-[11px] tracking-[0.5em] uppercase" style={{ color: 'rgba(224,120,32,0.7)' }}>
            Est. Premium Services
          </span>
          <div className="w-12 h-px" style={{ background: 'rgba(224,120,32,0.5)' }} />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display font-semibold leading-none mb-6"
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 7.5rem)',
            fontFamily: "'Cinzel', serif",
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            background: 'linear-gradient(135deg, #c9650a 0%, #e07820 30%, #f5a623 55%, #ffd97e 75%, #e07820 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          <span className="block">PALIMAR</span>
          <span className="block" style={{ fontSize: 'clamp(1rem, 3.5vw, 3rem)' }}>
            ENTERPRISES
          </span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center justify-center gap-4 my-8"
        >
          <div className="flex-1 max-w-[120px] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.6))' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#e07820' }} />
          <div className="flex-1 max-w-[120px] h-px"
            style={{ background: 'linear-gradient(90deg, rgba(224,120,32,0.6), transparent)' }} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-body font-light text-white/60 tracking-[0.15em] uppercase mb-12"
          style={{
            fontSize: 'clamp(0.75rem, 2vw, 1rem)',
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '0.22em',
            color: 'rgba(245, 166, 35, 0.80)',
            textShadow: '0 0 20px rgba(224, 120, 32, 0.2)',
          }}
        >
          Your Trusted Partner for Digital Services &amp; Travel
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/917019397459"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-4 rounded-lg font-body font-medium tracking-widest text-sm uppercase transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #c9650a 0%, #e07820 50%, #f5a623 100%)',
              backgroundSize: '200% auto',
              color: '#ffffff',
              boxShadow: '0 4px 30px rgba(224,120,32,0.35)',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundPosition = 'right center'}
            onMouseLeave={e => e.currentTarget.style.backgroundPosition = 'left center'}
          >
            <MessageCircle size={16} />
            WhatsApp Us
          </a>
          <button
            onClick={() => scrollTo('#services')}
            className="flex items-center gap-2.5 px-8 py-4 rounded-lg font-body font-light tracking-widest text-sm uppercase border transition-all duration-300 hover:scale-105"
            style={{
              borderColor: 'rgba(224,120,32,0.4)',
              color: '#e07820',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(224,120,32,0.1)'
              e.currentTarget.style.borderColor = 'rgba(224,120,32,0.7)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(224,120,32,0.4)'
            }}
          >
            Our Services
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex items-center justify-center gap-8 sm:gap-16 mt-20"
        >
          {[
            { value: '10+', label: 'Years Experience' },
            { value: '5000+', label: 'Happy Clients' },
            { value: '9', label: 'Core Services' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-semibold gold-text-static"
                style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)', color: '#f5a623', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>
                {stat.value}
              </div>
              <div className="font-mono text-[10px] tracking-[0.1em] text-[#cd8824] uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => scrollTo('#services')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[25]"
        style={{
          position: 'absolute',
          zIndex: 25,
          pointerEvents: 'auto',
          opacity: 1,
          visibility: 'visible',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'rgba(224, 120, 32, 0.8)',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          textShadow: '0 0 15px rgba(224, 120, 32, 0.3)',
        }}
      >
        <span className="font-mono text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" style={{ color: 'rgba(59, 130, 246, 0.7)' }} />
      </motion.button>
    </section>
  )
}
