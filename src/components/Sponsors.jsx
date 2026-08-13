import { motion } from 'framer-motion'
import { Handshake } from 'lucide-react'

const sponsors = [
  { name: 'E-Cell IIT Bombay', type: 'Title Sponsor', emoji: '🏆', color: '#818cf8', tier: 'gold' },
  { name: 'CIE Jamia', type: 'Venue Partner', emoji: '🏛️', color: '#22c55e', tier: 'gold' },
]

export default function Sponsors() {
  return (
    <section id="sponsors" className="py-32 bg-primary relative border-t border-black/5 dark:border-white/5">
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none z-0 opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-4"
          >
            Partnerships
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold"
          >
            Backed By <span className="text-secondary-mute">The Best</span>
          </motion.h2>
        </div>

        {/* Gold Tier */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 md:mx-[15%] lg:mx-[20%]">
          {sponsors.filter(s => s.tier === 'gold').map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-6 p-8 rounded-3xl bg-primary-light/30 border border-black/10 dark:border-white/10 hover:bg-primary-light/50 transition-colors"
            >
              <div className="text-5xl md:text-6xl filter drop-shadow-xl">{s.emoji}</div>
              <div>
                <div className="font-heading font-bold text-2xl mb-1">{s.name}</div>
                <div className="font-body text-xs font-bold tracking-widest uppercase" style={{ color: s.color }}>{s.type}</div>
              </div>
            </motion.div>
          ))}
        </div>



        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto rounded-3xl border border-accent/20 bg-accent/5 p-10 text-center"
        >
          <h3 className="font-heading text-2xl font-bold mb-3">Want to Sponsor Eureka?</h3>
          <p className="font-body text-sm text-secondary-mute mb-8">
            Reach 150+ motivated student founders and gain national-level visibility through our NEC platform.
          </p>
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-black/5 dark:bg-white/5 hover:bg-accent hover:text-primary text-secondary border border-black/10 dark:border-white/10 rounded-full font-bold transition-all">
            <Handshake size={18} /> Partner With Us
          </a>
        </motion.div>

      </div>
    </section>
  )
}
