import React from 'react'

export default function Logo({ size = 'md' }) {
  const sizes = {
    sm: { container: 'w-10 h-10', text: 'text-sm', name: 'text-lg' },
    md: { container: 'w-12 h-12', text: 'text-base', name: 'text-xl' },
    lg: { container: 'w-16 h-16', text: 'text-xl', name: 'text-2xl' },
  }
  const s = sizes[size] || sizes.md

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Emblem */}
      <div className={`${s.container} relative flex items-center justify-center flex-shrink-0`}>
        <div className="absolute inset-0 rounded-sm border rotate-45 transform" style={{ borderColor: 'rgba(224,120,32,0.4)' }} />
        <div className="absolute inset-1 rounded-sm border rotate-45 transform" style={{ borderColor: 'rgba(224,120,32,0.2)' }} />
        <span
          className={`${s.text} font-display font-semibold relative z-10`}
          style={{
            background: 'linear-gradient(135deg, #e07820 0%, #f5a623 40%, #ffd97e 60%, #e07820 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          PE
        </span>
      </div>
      {/* Name */}
      <div className="flex flex-col leading-none">
        <span
          className={`${s.name} font-display font-semibold tracking-[0.15em] uppercase`}
          style={{
            background: 'linear-gradient(135deg, #e07820 0%, #f5a623 40%, #e07820 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          PALIMAR
        </span>
        <span className="text-[9px] font-body font-light tracking-[0.35em] uppercase mt-0.5" style={{ color: 'rgba(224,120,32,0.6)' }}>
          ENTERPRISES
        </span>
      </div>
    </div>
  )
}
