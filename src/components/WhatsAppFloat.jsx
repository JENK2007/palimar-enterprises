import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)
  const [tooltip, setTooltip] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(true)
      // Show tooltip briefly after appearance
      setTimeout(() => {
        setTooltip(true)
        setTimeout(() => setTooltip(false), 4000)
      }, 800)
    }, 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
          {/* Tooltip */}
          <AnimatePresence>
            {tooltip && (
              <motion.div
                initial={{ opacity: 0, x: 10, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="rounded-xl px-4 py-2.5 text-sm font-body font-light text-white/80 whitespace-nowrap"
                style={{
                  background: 'rgba(10,10,10,0.95)',
                  border: '1px solid rgba(224,120,32,0.2)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                }}
              >
                <span style={{ color: '#e07820' }}>Chat with us</span> on WhatsApp!
                <button onClick={() => setTooltip(false)} className="ml-3 text-white/30 hover:text-white/60 transition-colors">
                  <X size={12} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <motion.a
            href="https://wa.me/917019397459"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-14 h-14 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #c9650a 0%, #f5a623 100%)',
              boxShadow: '0 4px 25px rgba(224,120,32,0.45), 0 0 0 0 rgba(224,120,32,0.4)',
            }}
            title="Chat on WhatsApp"
          >
            {/* Ping ring */}
            <span className="absolute inset-0 rounded-full animate-ping opacity-30"
              style={{ background: 'rgba(224,120,32,0.6)', animationDuration: '2.5s' }} />
            <MessageCircle size={24} className="text-white relative z-10" fill="currentColor" />
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  )
}
