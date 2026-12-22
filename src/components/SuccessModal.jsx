import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, X } from 'lucide-react'

export default function SuccessModal({ show, onClose }) {
  useEffect(() => {
    if (show) {
      const t = setTimeout(onClose, 5000)
      return () => clearTimeout(t)
    }
  }, [show, onClose])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          style={{ backdropFilter: 'blur(16px)', background: 'rgba(5,5,5,0.85)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
            className="relative max-w-md w-full rounded-3xl p-10 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(20,18,10,0.98) 0%, rgba(10,10,10,0.98) 100%)',
              border: '1px solid rgba(224,120,32,0.25)',
              boxShadow: '0 0 60px rgba(224,120,32,0.1), 0 40px 80px rgba(0,0,0,0.6)',
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/5 transition-all"
            >
              <X size={16} />
            </button>

            {/* Glow ring */}
            <div className="relative inline-flex items-center justify-center mb-7">
              <div className="absolute inset-0 rounded-full animate-ping opacity-20"
                style={{ background: 'rgba(224,120,32,0.4)', animationDuration: '2s' }} />
              <div className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  background: 'radial-gradient(circle, rgba(224,120,32,0.15) 0%, rgba(224,120,32,0.05) 100%)',
                  border: '1px solid rgba(224,120,32,0.3)',
                }}>
                <CheckCircle size={36} className="text-blue-400" />
              </div>
            </div>

            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-6 h-px bg-blue-500/40" />
              <span className="font-mono text-[9px] tracking-[0.5em] text-blue-500/50 uppercase">Message Sent</span>
              <div className="w-6 h-px bg-blue-500/40" />
            </div>

            {/* Title */}
            <h3 className="font-display text-2xl font-semibold gold-text-static mb-4">
              Thank You!
            </h3>

            {/* Body */}
            <p className="font-body font-light text-white/50 text-sm leading-relaxed tracking-wide">
              Thank you for contacting{' '}
              <span className="text-blue-400 font-medium">PALIMAR ENTERPRISES</span>.
              <br />
              Our team will contact you shortly.
            </p>

            {/* Auto-close bar */}
            <div className="mt-8 h-0.5 rounded-full overflow-hidden bg-white/5">
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 5, ease: 'linear' }}
                className="h-full"
                style={{ background: 'linear-gradient(90deg, #e07820, #f5a623)' }}
              />
            </div>
            <p className="font-mono text-[9px] tracking-widest text-white/20 mt-2 uppercase">
              Closing automatically…
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
