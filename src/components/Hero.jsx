import { motion } from 'framer-motion'
import { Search } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-[#050505] overflow-hidden pt-20">
      
      {/* Right side wavy background */}
      <div className="absolute inset-y-0 right-0 w-full md:w-2/3 lg:w-3/4 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] z-10" />
        <img 
          src="/wavy_bg.png" 
          alt="Abstract Waves" 
          className="w-full h-full object-cover object-right opacity-80"
        />
      </div>

      <div className="container relative z-20 mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Column */}
        <div className="md:col-span-7 lg:col-span-6 flex flex-col pt-12 md:pt-0">
          
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-heading text-6xl md:text-8xl lg:text-[7rem] font-bold text-white mb-10 tracking-tight leading-none"
          >
            Eureka.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-lg mb-8"
          >
            <input 
              type="text" 
              placeholder="Search startups or teams..." 
              className="w-full bg-transparent border border-white/30 rounded-full py-4 px-6 text-white placeholder-white/50 focus:outline-none focus:border-white transition-colors"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white hover:text-accent transition-colors">
              <Search size={24} strokeWidth={2.5} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#register" className="px-8 py-3 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-bold rounded-full uppercase tracking-wider transition-colors">
              Register Now
            </a>
            <a href="/eureka" className="px-8 py-3 bg-transparent border border-white/30 hover:border-white text-white text-sm rounded-full transition-colors">
              know more
            </a>
          </motion.div>

        </div>

        {/* Right Column */}
        <div className="md:col-span-5 lg:col-span-5 lg:col-start-8 flex flex-col justify-center mt-12 md:mt-32">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            {/* Template Logo replica */}
            <div className="flex items-center gap-2 mb-6 opacity-80">
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[16px] border-l-[#60A5FA] border-b-[12px] border-b-transparent" />
              <div className="w-6 h-6 rounded-full border-2 border-[#C084FC]" />
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-normal text-white mb-6">
              Advance Track.
            </h2>
            
            <p className="font-body text-sm text-white/70 leading-loose max-w-sm text-justify">
              The flagship startup pitch competition by De Facto in official association with Centre of Innovation & Entrepreneurship (CIE), Jamia Millia Islamia. Top pitchers get direct access to E-Cell IIT Bombay's prestigious Zonal Rounds.
            </p>
          </motion.div>

        </div>

      </div>

      {/* Tiny scroll icon at bottom */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 border-2 border-[#3B82F6] rounded-full flex justify-center pt-1 opacity-60">
          <div className="w-1 h-2 bg-[#3B82F6] rounded-full" />
        </div>
      </motion.div>

    </section>
  )
}
