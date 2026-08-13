import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const events = [
  { time: '04:00 PM', title: 'Inauguration & Keynote', desc: 'Opening remarks by Dr. Rihan Khan Suri, Director of CIE JMI.', side: 'left' },
  { time: '04:10 PM', title: 'Pitch Session 1', desc: 'First batch of 10 startups present their 3-minute pitches to the jury.', side: 'right' },
  { time: '05:00 PM', title: 'Break ', desc: 'Interact with mentors, judges, and fellow student founders.', side: 'left' },
  { time: '05:15 PM', title: 'Pitch Session 2', desc: 'Second batch of 10 startups present their ideas.', side: 'right' },
  { time: '05:50 PM', title: 'Jury Deliberation', desc: 'Judges finalize the top 3 startups to be sent to IIT Bombay.', side: 'left' },
  { time: '06:00 PM', title: 'Felicitation & Closing', desc: 'Winner announcement and official certificate distribution.', side: 'right' },
]

export default function Timeline() {
  const containerRef = useRef(null)
  
  // Tracing beam effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })
  
  const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section id="timeline" ref={containerRef} className="py-32 bg-primary-deep relative border-t border-black/5 dark:border-white/5">
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none z-0 opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-4"
          >
            Schedule
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold"
          >
            Event <span className="text-secondary-mute">Timeline</span>
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          
          {/* Central Line Background */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-black/5 dark:bg-white/5 -translate-x-1/2" />
          
          {/* Animated Tracing Beam */}
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-accent to-transparent -translate-x-1/2 z-10 origin-top shadow-[0_0_15px_rgba(59,130,246,0.8)]"
            style={{ height: beamHeight }}
          />

          {/* Timeline Items */}
          <div className="space-y-12">
            {events.map((ev, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row items-center ${ev.side === 'left' ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary border-2 border-black/20 dark:border-white/20 -translate-x-1/2 z-20" />
                
                {/* Content */}
                <motion.div 
                  initial={{ opacity: 0, x: ev.side === 'left' ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={`w-full md:w-1/2 pl-12 md:pl-0 ${ev.side === 'left' ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'}`}
                >
                  <div className="p-6 rounded-2xl bg-primary-light/30 border border-black/5 dark:border-white/5 hover:border-accent/30 transition-colors backdrop-blur-sm group">
                    <div className="font-body text-xs text-accent font-bold tracking-widest mb-2 flex items-center gap-2 group-hover:scale-105 transition-transform origin-left w-fit">
                      {ev.time}
                    </div>
                    <h3 className="font-heading font-bold text-xl mb-2 text-secondary">{ev.title}</h3>
                    <p className="font-body text-sm text-secondary-mute leading-relaxed">{ev.desc}</p>
                  </div>
                </motion.div>
                
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
