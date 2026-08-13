import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, MapPin, Award } from 'lucide-react'

export default function Eureka() {
  const containerRef = useRef(null)
  
  // Parallax scroll effect for the poster
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section ref={containerRef} className="py-24 bg-primary relative overflow-hidden min-h-screen flex items-center">
      
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none z-0 opacity-30" />
      
      {/* Decorative Glow */}
      <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase">The Flagship Event</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              De Facto <span className="gradient-text">Eureka</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-body text-lg text-secondary-mute leading-relaxed mb-10"
            >
              Welcome to the ultimate startup pitch competition—designed to filter out the noise and uncover true entrepreneurial potential. Every participant will receive a certificate, while the top three pitchers will be officially felicitated by CIE Jamia and earn a direct ticket to E-Cell IIT Bombay’s prestigious Zonal Rounds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 mb-12"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-accent shrink-0">
                  <Calendar size={20} />
                </div>
                <div>
                  <div className="font-body text-[10px] text-secondary-mute tracking-widest uppercase mb-1">Date & Time</div>
                  <div className="font-heading font-bold text-lg">18 August 2025, 4 PM</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-accent shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="font-body text-[10px] text-secondary-mute tracking-widest uppercase mb-1">Venue</div>
                  <div className="font-heading font-bold text-lg">CIE Conference Hall</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <a href="https://forms.gle/5ryQwcgNNGSrahT37" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-900 text-secondary-deep dark:text-white font-bold rounded-lg w-full sm:w-auto hover:bg-blue-800 hover:-translate-y-1 transition-all">
                <Award size={18} /> Register Your Startup
              </a>
            </motion.div>
          </div>

          {/* Official Poster with Parallax */}
          <div className="order-1 lg:order-2 relative h-[500px] lg:h-[700px] w-full rounded-[2rem] overflow-hidden bg-primary-deep border border-black/10 dark:border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.15)] group">
            <motion.div style={{ y, opacity }} className="w-full h-[120%] -mt-[10%]">
              <img 
                src="/image.png" 
                alt="Eureka Official Poster" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </motion.div>
            
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-deep/60 via-transparent to-white/5 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  )
}
