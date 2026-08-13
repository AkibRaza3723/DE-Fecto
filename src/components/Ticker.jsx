import { motion } from 'framer-motion'

const items = [
  '🚀 NEC Advance Track',
  '⚡ Eureka Pitch Competition',
  '🏛️ Official Partner: CIE Jamia Millia Islamia',
  '🏆 Top 3 Teams Felicitated Officially',
  '📊 Pitch Decks Sent to E-Cell IIT Bombay',
  '🌆 Zonal Rounds — Delhi · Bangalore · Mumbai',
  '📅 18 August 2025',
  '📍 CIE Conference Hall, JMI',
]

export default function Ticker() {
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items]

  return (
    <div className="bg-accent overflow-hidden py-3 border-y border-black/10 flex whitespace-nowrap">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        className="flex min-w-max"
      >
        {duplicatedItems.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-4 px-8 font-body font-bold text-sm tracking-wide text-primary"
          >
            {item}
            <span className="opacity-40 ml-4">|</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
