import React from 'react'

export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-16 sm:mb-20">
      {eyebrow && (
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="w-8 h-px bg-blue-500/50" />
          <span className="font-mono text-[10px] tracking-[0.5em] text-blue-500/60 uppercase">
            {eyebrow}
          </span>
          <div className="w-8 h-px bg-blue-500/50" />
        </div>
      )}
      <h2
        className="font-display font-semibold gold-text-static leading-tight"
        style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="font-body font-light text-white/40 tracking-[0.1em] mt-4 max-w-xl mx-auto"
          style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}>
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 mt-6">
        <div className="w-16 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.5))' }} />
        <div className="w-1 h-1 rounded-full bg-blue-500/60" />
        <div className="w-16 h-px" style={{ background: 'linear-gradient(90deg, rgba(224,120,32,0.5), transparent)' }} />
      </div>
    </div>
  )
}
