import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

export default function SectionHeader({ title, accent = '—', linkText = 'Voir tout →', linkTo = '/shop', className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex items-baseline justify-between px-[52px] pt-[60px] pb-6 max-lg:px-7 max-lg:pt-11 max-lg:pb-5 max-md:px-4 max-md:pt-8 max-md:pb-[14px] ${className}`}
    >
      <h2 className="font-bebas text-[48px] tracking-[.06em] text-cream max-md:text-[clamp(28px,9vw,40px)]">
        {title} <em className="text-gold not-italic">{accent}</em>
      </h2>
      {linkText && (
        <Link
          to={linkTo}
          className="font-space text-[9px] tracking-[.14em] text-[#777] uppercase border-b border-border-light pb-[2px] transition-all hover:text-gold hover:border-gold"
        >
          {linkText}
        </Link>
      )}
    </motion.div>
  )
}
