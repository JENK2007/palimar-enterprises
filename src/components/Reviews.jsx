import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { useReveal } from './useReveal'

const reviews = [
  {
    name: 'Rahul Sharma',
    location: 'Bengaluru',
    rating: 5,
    text: 'Excellent service! Got my PAN card processed within a week. The team at Palimar Enterprises is very professional and helpful. Highly recommended!',
    service: 'PAN Card Service',
    initials: 'RS',
  },
  {
    name: 'Priya Nair',
    location: 'Peenya, Bengaluru',
    rating: 5,
    text: 'Booked my family trip to Goa through them. Everything was perfectly arranged — flights, hotels, and transfers. Stress-free experience!',
    service: 'Travel Booking',
    initials: 'PN',
  },
  {
    name: 'Mohammed Irfan',
    location: 'Bengaluru',
    rating: 5,
    text: 'Very reliable for insurance services. They explained all the policies clearly and helped me choose the best plan for my family. Great support!',
    service: 'Insurance Policy',
    initials: 'MI',
  },
  {
    name: 'Deepa Krishnamurthy',
    location: 'Bengaluru',
    rating: 5,
    text: 'The digital services are top-notch. Quick recharges, bill payments — everything handled efficiently. My go-to place for all government work!',
    service: 'Digital Services',
    initials: 'DK',
  },
  {
    name: 'Suresh Babu',
    location: 'Peenya Industrial Area',
    rating: 5,
    text: 'Applied for a loan through Palimar Enterprises. The process was seamless, documentation was handled by their team. Truly a one-stop solution!',
    service: 'Financial Services',
    initials: 'SB',
  },
  {
    name: 'Anitha Reddy',
    location: 'Bengaluru',
    rating: 5,
    text: 'Outstanding customer support! They resolved my Aadhar correction issue in no time. The staff is courteous and the service is genuinely fast.',
    service: 'Aadhar Services',
    initials: 'AR',
  },
]

export default function Reviews() {
  const [ref, visible] = useReveal()
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  const visibleCount = 3
  const total = reviews.length

  useEffect(() => {
    if (!autoplay) return
    const t = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total)
    }, 5000)
    return () => clearInterval(t)
  }, [autoplay, total])

  const prev = () => {
    setAutoplay(false)
    setCurrent((p) => (p - 1 + total) % total)
  }
  const next = () => {
    setAutoplay(false)
    setCurrent((p) => (p + 1) % total)
  }

  const getVisible = () => {
    return Array.from({ length: visibleCount }, (_, i) => reviews[(current + i) % total])
  }

  return (
    <section id="reviews" className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0f0c02 0%, #120e03 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.2), transparent)' }} />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(224,120,32,1) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <SectionHeader
            eyebrow="Client Testimonials"
            title="What Our Clients Say"
            subtitle="Trusted by thousands of clients across Bengaluru"
          />
        </motion.div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {getVisible().map((review, i) => (
            <motion.div
              key={`${review.name}-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </div>

        {/* Mobile single */}
        <div className="md:hidden">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ReviewCard review={reviews[current]} />
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button onClick={prev}
            className="w-10 h-10 rounded-lg border border-blue-500/30 flex items-center justify-center text-blue-500/60 hover:text-blue-400 hover:border-blue-500/60 hover:bg-blue-500/10 transition-all duration-300">
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setAutoplay(false); setCurrent(i) }}
                className="transition-all duration-300"
                style={{
                  width: i === current ? '24px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i === current
                    ? 'linear-gradient(90deg, #e07820, #f5a623)'
                    : 'rgba(224,120,32,0.2)',
                }}
              />
            ))}
          </div>

          <button onClick={next}
            className="w-10 h-10 rounded-lg border border-blue-500/30 flex items-center justify-center text-blue-500/60 hover:text-blue-400 hover:border-blue-500/60 hover:bg-blue-500/10 transition-all duration-300">
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Google Reviews note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] text-white/20 uppercase">
            ✦ Google Reviews Integration Ready ✦
          </span>
        </motion.div>
      </div>
    </section>
  )
}

function ReviewCard({ review }) {
  return (
    <div className="rounded-lg p-7 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 group"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(224,120,32,0.1)',
        backdropFilter: 'blur(10px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(224,120,32,0.03)'
        e.currentTarget.style.borderColor = 'rgba(224,120,32,0.2)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
        e.currentTarget.style.borderColor = 'rgba(224,120,32,0.1)'
      }}
    >
      {/* Quote icon */}
      <div className="mb-5">
        <Quote size={24} className="text-blue-500/20 group-hover:text-blue-500/40 transition-colors" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} size={13} className="text-blue-400 fill-blue-400" />
        ))}
      </div>

      {/* Text */}
      <p className="font-body font-light text-white/50 text-sm leading-relaxed flex-1 mb-6 group-hover:text-white/65 transition-colors">
        "{review.text}"
      </p>

      {/* Service tag */}
      <div className="mb-4">
        <span className="font-mono text-[9px] tracking-[0.3em] text-blue-500/40 uppercase bg-blue-500/5 px-3 py-1 rounded-lg border border-blue-500/10">
          {review.service}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-blue-500/10">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-body font-medium flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, rgba(224,120,32,0.2), rgba(245,166,35,0.1))',
            border: '1px solid rgba(224,120,32,0.2)',
            color: '#e07820',
          }}>
          {review.initials}
        </div>
        <div>
          <div className="font-body font-medium text-sm text-white/80">{review.name}</div>
          <div className="font-mono text-[9px] tracking-widest text-white/25">{review.location}</div>
        </div>
      </div>
    </div>
  )
}
