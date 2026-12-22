import React from 'react'

export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-8 sm:mb-10">
      {eyebrow && (
        <div className="flex items-center justify-center gap-3 mb-2.5">
          <div className="w-7 h-px bg-blue-500/50" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-blue-500/60 uppercase">
            {eyebrow}
          </span>
          <div className="w-7 h-px bg-blue-500/50" />
        </div>
      )}
      <h2
        className="font-display font-semibold gold-text-static leading-tight"
        style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.5rem)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="font-body font-light text-white/45 tracking-[0.06em] mt-2 max-w-lg mx-auto"
          style={{ fontSize: 'clamp(0.8rem, 1.3vw, 0.925rem)' }}>
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 mt-4">
        <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(224,120,32,0.5))' }} />
        <div className="w-1 h-1 rounded-full bg-blue-500/60" />
        <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, rgba(224,120,32,0.5), transparent)' }} />
      </div>
    </div>
  )
}
