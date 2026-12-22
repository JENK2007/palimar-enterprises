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
    <section id="home" className="relative min-h-[80svh] sm:min-h-[84svh] flex items-center justify-center overflow-hidden py-24 sm:py-28 pb-16 sm:pb-20 bg-scroll md:bg-fixed"
      style={{
        backgroundColor: '#0f0c02',
        backgroundImage: 'url(\'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80\')',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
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
      <div className="relative z-10 text-center px-4 sm:px-8 max-w-5xl mx-auto" style={{ zIndex: 3 }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-5"
        >
          <div className="w-8 sm:w-12 h-px" style={{ background: 'rgba(224,120,32,0.5)' }} />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.35em] sm:tracking-[0.45em] uppercase" style={{ color: 'rgba(224,120,32,0.75)' }}>
            Est. Premium Services
          </span>
          <div className="w-8 sm:w-12 h-px" style={{ background: 'rgba(224,120,32,0.5)' }} />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display font-semibold leading-none mb-4"
          style={{
            fontSize: 'clamp(2.2rem, 6.5vw, 5.25rem)',
            fontFamily: "'Cinzel', serif",
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            background: 'linear-gradient(135deg, #c9650a 0%, #e07820 30%, #f5a623 55%, #ffd97e 75%, #e07820 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          <span className="block">PALIMAR</span>
          <span className="block" style={{ fontSize: 'clamp(0.95rem, 2.6vw, 2.15rem)' }}>
            ENTERPRISES
          </span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex items-center justify-center gap-3 my-5 sm:my-6"
        >
          <div className="flex-1 max-w-[100px] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.6))' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#e07820' }} />
          <div className="flex-1 max-w-[100px] h-px"
            style={{ background: 'linear-gradient(90deg, rgba(224,120,32,0.6), transparent)' }} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="font-body font-light text-white/60 uppercase mb-7 sm:mb-8 max-w-2xl mx-auto"
          style={{
            fontSize: 'clamp(0.7rem, 1.6vw, 0.92rem)',
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '0.18em',
            color: 'rgba(245, 166, 35, 0.85)',
            textShadow: '0 0 20px rgba(224, 120, 32, 0.2)',
          }}
        >
          Your Trusted Partner for Digital Services &amp; Travel
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto"
        >
          <a
            href="https://wa.me/917019397459"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3 sm:py-3.5 rounded-lg font-body font-medium tracking-widest text-xs sm:text-sm uppercase transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #c9650a 0%, #e07820 50%, #f5a623 100%)',
              backgroundSize: '200% auto',
              color: '#ffffff',
              boxShadow: '0 4px 24px rgba(224,120,32,0.35)',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundPosition = 'right center'}
            onMouseLeave={e => e.currentTarget.style.backgroundPosition = 'left center'}
          >
            <MessageCircle size={16} />
            WhatsApp Us
          </a>
          <button
            onClick={() => scrollTo('#services')}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3 sm:py-3.5 rounded-lg font-body font-light tracking-widest text-xs sm:text-sm uppercase border transition-all duration-300 hover:scale-105"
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex items-center justify-center flex-wrap gap-6 sm:gap-12 mt-10 sm:mt-12"
        >
          {[
            { value: '10+', label: 'Years Experience' },
            { value: '5000+', label: 'Happy Clients' },
            { value: '9', label: 'Core Services' },
          ].map((stat) => (
            <div key={stat.label} className="text-center min-w-[85px]">
              <div className="font-display font-semibold gold-text-static leading-none"
                style={{ fontSize: 'clamp(1.35rem, 2.8vw, 2rem)', color: '#f5a623', fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }}>
                {stat.value}
              </div>
              <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.12em] text-[#cd8824] uppercase mt-1.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        onClick={() => scrollTo('#services')}
        aria-label="Scroll to services"
        className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1 z-[25] transition-opacity hover:opacity-100 opacity-80"
        style={{
          color: 'rgba(224, 120, 32, 0.8)',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.7rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          textShadow: '0 0 15px rgba(224, 120, 32, 0.3)',
        }}
      >
        <span className="font-mono text-[9px] tracking-[0.35em] uppercase">Scroll</span>
        <ChevronDown size={15} className="animate-bounce" style={{ color: 'rgba(224, 120, 32, 0.75)' }} />
      </motion.button>
    </section>
  )
}
