import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { cn } from '../lib/utils'

const faqs = [
  { q: "What is Eureka?", a: "Eureka is the flagship startup pitch competition organized by De Facto in association with CIE Jamia, under the NEC Advance Track." },
  { q: "Who can participate?", a: "Any student team with a scalable startup idea or early-stage prototype can participate. Solo founders are also welcome." },
  { q: "Is there a registration fee?", a: "No, participation in Eureka is completely free of cost for all student founders." },
  { q: "What is the NEC Advance Track?", a: "National Entrepreneurship Challenge (NEC) is an initiative by E-Cell IIT Bombay. We are participating in the Advance Track to build Jamia's entrepreneurial ecosystem." },
  { q: "What are the prizes?", a: "Top 3 teams receive official felicitation from CIE Jamia, and their pitch decks are sent directly to E-Cell IIT Bombay for the Zonal Rounds." },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-32 bg-primary-deep relative">
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 bg-dot-pattern [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none z-0 opacity-30" />
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm font-bold tracking-[0.2em] uppercase mb-4"
          >
            F.A.Q
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold"
          >
            Common <span className="text-secondary-mute">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "border rounded-2xl overflow-hidden transition-colors duration-300",
                openIndex === i ? "bg-primary-light/50 border-accent/30" : "bg-transparent border-black/5 dark:border-white/5 hover:border-black/10 dark:border-white/10"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={cn(
                  "font-heading font-bold text-lg md:text-xl transition-colors duration-300",
                  openIndex === i ? "text-accent" : "text-secondary"
                )}>
                  {faq.q}
                </span>
                <span className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300",
                  openIndex === i ? "bg-accent text-primary" : "bg-black/5 dark:bg-white/5 text-secondary-mute"
                )}>
                  {openIndex === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-0 font-body text-secondary-mute leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
