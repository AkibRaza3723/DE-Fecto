import { motion } from 'framer-motion'
import { Mail, MapPin, Calendar } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'

const contacts = [
  { icon: Mail, label: 'Email', val: 'defacto.jmi@gmail.com', link: 'mailto:defacto.jmi@gmail.com' },
  { icon: FaInstagram, label: 'Instagram', val: '@defacto_nec', link: 'https://www.instagram.com/defacto_nec/' },
  { icon: MapPin, label: 'Venue', val: 'CIE Conference Hall' },
  { icon: Calendar, label: 'Event Date', val: '18 August 2025' },
]

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-primary relative overflow-hidden">
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none z-0 opacity-30" />
      
      {/* Decorative glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-4"
          >
            Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold"
          >
            Contact <span className="text-secondary-mute">Us</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative p-8 rounded-3xl bg-primary-light/30 border border-black/5 dark:border-white/5 hover:border-accent/30 hover:bg-primary-light/80 transition-all duration-300 text-center flex flex-col items-center justify-center overflow-hidden"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10 w-16 h-16 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-primary transition-all duration-300 shadow-[0_0_0_rgba(59,130,246,0)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <item.icon size={28} />
              </div>
              
              <div className="relative z-10">
                <div className="font-body text-[10px] text-secondary-mute tracking-[0.2em] uppercase mb-2">{item.label}</div>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer" className="font-heading font-bold text-lg hover:text-accent transition-colors">
                    {item.val}
                  </a>
                ) : (
                  <div className="font-heading font-bold text-lg text-secondary">
                    {item.val}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
