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

  const getVisible = (count = visibleCount) => {
    return Array.from({ length: count }, (_, i) => reviews[(current + i) % total])
  }

  return (
    <section id="reviews" className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0f0c02 0%, #120e03 100%)' }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.2), transparent)' }} />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(224,120,32,1) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Client Testimonials"
            title="What Our Clients Say"
            subtitle="Trusted by thousands of clients across Bengaluru"
          />
        </motion.div>

        {/* Desktop 3-column grid */}
        <div className="hidden lg:grid grid-cols-3 gap-5 items-stretch">
          {getVisible(3).map((review, i) => (
            <motion.div
              key={`${review.name}-${current}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="h-full"
            >
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </div>

        {/* Tablet 2-column grid */}
        <div className="hidden md:grid lg:hidden grid-cols-2 gap-4 items-stretch">
          {getVisible(2).map((review, i) => (
            <motion.div
              key={`${review.name}-${current}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="h-full"
            >
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </div>

        {/* Mobile single */}
        <div className="md:hidden">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <ReviewCard review={reviews[current]} />
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5 mt-7">
          <button onClick={prev} aria-label="Previous review"
            className="w-9 h-9 rounded-lg border border-blue-500/30 flex items-center justify-center text-blue-500/60 hover:text-blue-400 hover:border-blue-500/60 hover:bg-blue-500/10 transition-all duration-300">
            <ChevronLeft size={16} />
          </button>

          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                aria-label={`Show review ${i + 1}`}
                onClick={() => { setAutoplay(false); setCurrent(i) }}
                className="transition-all duration-300"
                style={{
                  width: i === current ? '22px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i === current
                    ? 'linear-gradient(90deg, #e07820, #f5a623)'
                    : 'rgba(224,120,32,0.2)',
                }}
              />
            ))}
          </div>

          <button onClick={next} aria-label="Next review"
            className="w-9 h-9 rounded-lg border border-blue-500/30 flex items-center justify-center text-blue-500/60 hover:text-blue-400 hover:border-blue-500/60 hover:bg-blue-500/10 transition-all duration-300">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Google Reviews note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center mt-5"
        >
          <span className="font-mono text-[9px] tracking-[0.25em] text-white/25 uppercase">
            ✦ Google Reviews Integration Ready ✦
          </span>
        </motion.div>
      </div>
    </section>
  )
}

function ReviewCard({ review }) {
  return (
    <div className="rounded-xl p-5 h-full flex flex-col transition-all duration-300 hover:-translate-y-0.5 group"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(224,120,32,0.12)',
        backdropFilter: 'blur(10px)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(224,120,32,0.035)'
        e.currentTarget.style.borderColor = 'rgba(224,120,32,0.24)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
        e.currentTarget.style.borderColor = 'rgba(224,120,32,0.12)'
      }}
    >
      {/* Top row: Stars + Quote icon */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-1">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} size={12} className="text-blue-400 fill-blue-400" />
          ))}
        </div>
        <Quote size={18} className="text-blue-500/20 group-hover:text-blue-500/40 transition-colors" />
      </div>

      {/* Text */}
      <p className="font-body font-light text-white/55 text-[13px] leading-relaxed flex-1 mb-4 group-hover:text-white/70 transition-colors">
        "{review.text}"
      </p>

      {/* Author + service tag */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-blue-500/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-body font-medium flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(224,120,32,0.2), rgba(245,166,35,0.1))',
              border: '1px solid rgba(224,120,32,0.2)',
              color: '#e07820',
            }}>
            {review.initials}
          </div>
          <div className="min-w-0">
            <div className="font-body font-medium text-[13px] text-white/85 truncate">{review.name}</div>
            <div className="font-mono text-[9px] tracking-wider text-white/30 truncate">{review.location}</div>
          </div>
        </div>
        <span className="font-mono text-[8px] tracking-[0.15em] text-blue-400/60 uppercase bg-blue-500/5 px-2 py-0.5 rounded border border-blue-500/10 whitespace-nowrap shrink-0">
          {review.service}
        </span>
      </div>
    </div>
  )
}
