import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { FaLinkedin, FaTwitter } from 'react-icons/fa'

const team = [
  { name: 'Dr. Rihan Khan Suri', role: 'Director, CIE JMI', desc: 'Guiding force behind the entrepreneurial ecosystem at Jamia.', img: 'https://i.pravatar.cc/300?img=11' },
  { name: 'Sarah Ahmed', role: 'President, De Facto', desc: 'Leading the NEC Advance Track initiative and overall strategy.', img: 'https://i.pravatar.cc/300?img=5' },
  { name: 'Ayaan Ali', role: 'Head of Events', desc: 'Orchestrating the Eureka Pitch Competition and Zonal Rounds.', img: 'https://i.pravatar.cc/300?img=12' },
  { name: 'Zainab Khan', role: 'Corporate Relations', desc: 'Managing sponsorships and partnerships with VCs.', img: 'https://i.pravatar.cc/300?img=9' },
]

export default function Team() {
  return (
    <section id="team" className="py-32 bg-primary-deep relative">
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none z-0 opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-4"
          >
            The Team
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold"
          >
            Behind <span className="text-secondary-mute">De Facto</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative rounded-3xl bg-primary overflow-hidden border border-black/5 dark:border-white/5"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                
                {/* Social Links overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20 flex justify-center gap-3 bg-gradient-to-t from-primary/90 to-transparent">
                  {[FaLinkedin, FaTwitter, Mail].map((Icon, idx) => (
                    <a key={idx} href="#" className="w-10 h-10 rounded-full bg-black/10 dark:bg-white/10 backdrop-blur-md flex items-center justify-center text-secondary-deep dark:text-white hover:bg-accent hover:text-primary transition-colors">
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="p-6 relative">
                <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <h3 className="font-heading font-bold text-xl mb-1">{member.name}</h3>
                <div className="font-body text-xs text-accent font-bold tracking-wider uppercase mb-3">{member.role}</div>
                <p className="font-body text-sm text-secondary-mute leading-relaxed">{member.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
