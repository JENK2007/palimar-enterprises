import React from 'react'

export default function Logo({ size = 'md' }) {
  const sizes = {
    sm: { container: 'w-8 h-8 sm:w-9 sm:h-9', text: 'text-xs sm:text-sm', name: 'text-base sm:text-lg' },
    md: { container: 'w-9 h-9 sm:w-11 sm:h-11', text: 'text-sm sm:text-base', name: 'text-base sm:text-xl' },
    lg: { container: 'w-12 h-12 sm:w-16 sm:h-16', text: 'text-lg sm:text-xl', name: 'text-xl sm:text-2xl' },
  }
  const s = sizes[size] || sizes.md

  return (
    <div className="flex items-center gap-2 sm:gap-3 select-none">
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
