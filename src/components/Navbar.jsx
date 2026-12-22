import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'
import Logo from './Logo'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-strong border-b border-blue-500/10 py-2.5'
            : 'bg-transparent py-3.5 sm:py-4'
        }`}
        style={scrolled ? {
          background: 'rgba(10,15,30,0.95)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        } : {}}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button onClick={() => scrollTo('#home')} className="focus:outline-none">
              <Logo size="md" />
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="relative font-body font-light text-sm tracking-[0.05em] text-white/70 hover:text-white transition-colors duration-300 group uppercase"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-blue-500 to-blue-400 group-hover:w-full transition-all duration-400" />
                </button>
              ))}
            </div>

            {/* Action icons + hamburger */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* WhatsApp */}
              <a
                href="https://wa.me/917019397459"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border transition-all duration-300 group"
                style={{
                  borderColor: 'rgba(224,120,32,0.3)',
                  background: 'rgba(224,120,32,0.05)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(224,120,32,0.15)'
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.6)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(224,120,32,0.05)'
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.3)'
                }}
                title="WhatsApp"
              >
                <MessageCircle size={16} style={{ color: '#e07820' }} className="transition-colors" />
              </a>
              {/* Call */}
              <a
                href="tel:+917019397459"
                className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border transition-all duration-300 group"
                style={{
                  borderColor: 'rgba(224,120,32,0.3)',
                  background: 'rgba(224,120,32,0.05)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(224,120,32,0.15)'
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.6)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(224,120,32,0.05)'
                  e.currentTarget.style.borderColor = 'rgba(224,120,32,0.3)'
                }}
                title="Call Us"
              >
                <Phone size={16} style={{ color: '#e07820' }} className="transition-colors" />
              </a>
              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="md:hidden flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border transition-all duration-300"
                style={{
                  borderColor: 'rgba(224,120,32,0.3)',
                  background: 'rgba(224,120,32,0.05)',
                }}
              >
                {menuOpen ? <X size={18} style={{ color: '#e07820' }} /> : <Menu size={18} style={{ color: '#e07820' }} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'rgba(10,15,30,0.97)', backdropFilter: 'blur(12px)' }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="font-display text-2xl sm:text-3xl font-light tracking-widest gold-text-static hover:opacity-80 transition-opacity"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {link.label}
            </button>
          ))}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <a href="https://wa.me/917019397459" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-full border font-body text-sm tracking-widest transition-all"
              style={{
                borderColor: 'rgba(224,120,32,0.4)',
                color: '#e07820',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(224,120,32,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a href="tel:+917019397459"
              className="flex items-center gap-2 px-5 py-3 rounded-full border border-blue-500/40 text-blue-400 font-body text-sm tracking-widest hover:bg-blue-500/10 transition-all">
              <Phone size={16} /> Call
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
