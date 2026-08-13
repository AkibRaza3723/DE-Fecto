import { motion } from 'framer-motion'
import { Target, Lightbulb, Users, ArrowUpRight } from 'lucide-react'

const pillars = [
  {
    icon: Target,
    title: 'Incubation',
    desc: 'Connecting early-stage student founders with incubation opportunities at CIE Jamia.',
    span: 'col-span-1 md:col-span-2',
    color: 'from-orange-500/20 to-transparent'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'Fostering a culture of problem-solving and rapid prototyping through hackathons.',
    span: 'col-span-1',
    color: 'from-blue-500/20 to-transparent'
  }
]

export default function About() {
  return (
    <section id="about" className="py-32 bg-primary relative overflow-hidden">
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none z-0 opacity-30" />
      
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-4"
          >
            About De Facto
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl font-bold mb-8 leading-tight"
          >
            Igniting the spirit of <span className="text-secondary-mute">entrepreneurship</span> at Jamia Millia Islamia.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg text-secondary-mute leading-relaxed"
          >
            We are in official collaboration with Entrepreneurship cell of Jamia Millia Islamia, <b>CIE JMI</b> , dedicated to nurturing student-led startups. By providing a platform for ideation, mentorship, and funding, De Facto bridges the gap between raw talent and industry success.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              className={`group relative overflow-hidden rounded-3xl bg-primary-light/50 border border-black/5 dark:border-white/5 p-8 hover:bg-primary-light transition-colors ${pillar.span}`}
            >
              {/* Gradient BG on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 flex flex-col h-full justify-between gap-12">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-accent border border-black/10 dark:border-white/10 group-hover:scale-110 transition-transform duration-500">
                    <pillar.icon size={24} />
                  </div>
                  <ArrowUpRight size={24} className="text-secondary-deep dark:text-white/20 group-hover:text-accent transition-colors" />
                </div>
                
                <div>
                  <h3 className="font-heading text-2xl font-bold mb-3">{pillar.title}</h3>
                  <p className="font-body text-sm text-secondary-mute leading-relaxed max-w-sm">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
