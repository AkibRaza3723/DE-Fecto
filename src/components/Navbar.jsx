import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import { cn } from '../lib/utils'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-primary-deep/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5 py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center font-heading font-bold text-lg shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-transform group-hover:scale-105">
            DF
          </div>
          <div>
            <div className="font-heading font-bold text-lg text-secondary leading-tight">De Facto</div>
            <div className="font-body text-[10px] text-accent tracking-[0.15em] uppercase font-bold">NEC Advance Track</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link 
            to="/" 
            className={cn(
              "font-body text-sm font-semibold tracking-wide transition-colors hover:text-secondary",
              location.pathname === '/' ? "text-secondary" : "text-secondary-mute"
            )}
          >
            About
          </Link>
          <Link 
            to="/eureka" 
            className={cn(
              "font-body text-sm font-semibold tracking-wide transition-colors hover:text-secondary",
              location.pathname === '/eureka' ? "text-secondary" : "text-secondary-mute"
            )}
          >
            Eureka
          </Link>
          <a href="#" className="flex items-center gap-2 px-5 py-2.5 bg-blue-900 hover:bg-blue-800 border border-blue-800 rounded-full text-secondary-deep dark:text-white text-sm font-bold transition-all hover:border-blue-700">
            Register <ArrowRight size={14} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-secondary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-primary-deep/95 backdrop-blur-xl border-b border-black/5 dark:border-white/5"
          >
            <div className="flex flex-col gap-4 p-6">
              <Link 
                to="/" 
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "font-body text-base font-semibold",
                  location.pathname === '/' ? "text-accent" : "text-secondary"
                )}
              >
                About
              </Link>
              <Link 
                to="/eureka" 
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "font-body text-base font-semibold",
                  location.pathname === '/eureka' ? "text-accent" : "text-secondary"
                )}
              >
                Eureka
              </Link>
              <a href="#" className="flex items-center justify-center gap-2 px-5 py-3 mt-2 bg-blue-900 text-secondary-deep dark:text-white hover:bg-blue-800 rounded-lg text-sm font-bold transition-colors">
                Register Now <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
