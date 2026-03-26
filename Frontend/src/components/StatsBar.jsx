import { motion } from 'motion/react'

const stats = [
  { number: '2,847', label: 'Pièces vendues' },
  { number: '12', label: 'Pays livrés' },
  { number: '98%', label: 'Satisfaction' },
  { number: '∞', label: 'Passion' },
]

export default function StatsBar() {
  return (
    <div className="grid grid-cols-4 bg-noir-light border-b border-border max-lg:grid-cols-2 max-md:grid-cols-2">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className={`py-[2.8vh] px-[1.2vw] text-center border-r border-border last:border-r-0 max-lg:[&:nth-child(2)]:border-r-0 max-lg:[&:nth-child(3)]:border-t max-lg:[&:nth-child(3)]:border-border max-lg:[&:nth-child(4)]:border-t max-lg:[&:nth-child(4)]:border-border max-md:py-[2vh] max-md:px-[2vw]`}
        >
          <span className="font-bebas text-[3.6vh] tracking-[.06em] text-gold block leading-none max-md:text-[3vh]">
            {stat.number}
          </span>
          <span className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mt-[0.6vh]">
            {stat.label}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
