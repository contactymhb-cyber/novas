import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

export default function SectionHeader({ title, accent = '—', linkText = 'Voir tout →', linkTo = '/shop', className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex items-baseline justify-between px-[3.4vw] pt-[7vh] pb-[2.5vh] max-lg:px-[2.6vh] max-lg:pt-[5vh] max-lg:pb-[2vh] max-md:px-[1.9vh] max-md:pt-[4vh] max-md:pb-[1.5vh] ${className}`}
    >
      <h2 className="font-bebas text-[5.4vh] tracking-[.06em] text-cream max-md:text-[clamp(28px,9vw,40px)]">
        {title} <em className="text-gold not-italic">{accent}</em>
      </h2>
      {linkText && (
        <Link
          to={linkTo}
          className="font-space text-[1.3vh] tracking-[.14em] text-[#777] uppercase border-b border-border-light pb-[0.3vh] transition-all hover:text-gold hover:border-gold"
        >
          {linkText}
        </Link>
      )}
    </motion.div>
  )
}
