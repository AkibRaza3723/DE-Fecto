import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { Trophy, Medal, Award } from 'lucide-react'
import { useRef } from 'react'

const prizes = [
  { place: '2nd Runner-up', icon: Award, color: 'from-blue-700 to-blue-900', text: 'text-blue-500', height: 'h-[300px]', delay: 0.2 },
  { place: 'Winner', icon: Trophy, color: 'from-yellow-400 to-yellow-600', text: 'text-yellow-400', height: 'h-[400px]', delay: 0 },
  { place: '1st Runner-up', icon: Medal, color: 'from-gray-300 to-gray-500', text: 'text-gray-300', height: 'h-[340px]', delay: 0.1 },
]

function TiltCard({ prize, children }) {
  const ref = useRef(null)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    
    const width = rect.width
    const height = rect.height
    
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: prize.delay, duration: 0.6, ease: "easeOut" }}
      className={`relative w-full max-w-sm mx-auto ${prize.height} rounded-3xl p-1 bg-gradient-to-b ${prize.color} shadow-2xl flex flex-col items-center justify-start overflow-hidden group`}
    >
      {/* Glare effect */}
      <motion.div 
        className="absolute inset-0 z-20 pointer-events-none rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"])} ${useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"])}, rgba(255,255,255,0.4) 0%, transparent 60%)`
        }}
      />
      
      {/* Inner Card */}
      <div 
        className="w-full h-full bg-primary-deep rounded-[1.4rem] p-8 flex flex-col items-center justify-center text-center relative z-10"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className={`w-20 h-20 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center mb-6 shadow-inner ${prize.text}`}>
          <prize.icon size={36} />
        </div>
        <h3 className="font-heading font-bold text-2xl mb-2 text-secondary">{prize.place}</h3>
        <p className="font-body text-xs text-secondary-mute">Direct Entry to E-Cell IIT Bombay Zonal Rounds + Felicitation</p>
      </div>
    </motion.div>
  )
}

export default function Prizes() {
  return (
    <section id="prizes" className="py-32 bg-primary relative overflow-hidden">
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none z-0 opacity-30" />
      
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] pointer-events-none z-0" />

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-4"
          >
            The Stakes
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold"
          >
            Think Big <span className="gradient-text">Win Big</span>
          </motion.h2>
        </div>

        {/* Podium Layout */}
        <div className="flex flex-col md:flex-row items-end justify-center gap-8 md:gap-4 max-w-5xl mx-auto min-h-[450px]">
          <div className="order-2 md:order-1 w-full md:w-1/3">
            <TiltCard prize={prizes[0]} />
          </div>
          <div className="order-1 md:order-2 w-full md:w-1/3 z-20">
            <TiltCard prize={prizes[1]} />
          </div>
          <div className="order-3 md:order-3 w-full md:w-1/3">
            <TiltCard prize={prizes[2]} />
          </div>
        </div>

      </div>
    </section>
  )
}
