import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

export default function Lookbook() {
  return (
    <div className="grid grid-cols-2 min-h-[520px] border-t border-border group max-md:flex max-md:flex-col max-md:min-h-auto">
      {/* Image */}
      <div className="overflow-hidden max-md:h-[52vw]">
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=80"
          alt="Lookbook"
          className="w-full h-full object-cover brightness-[.45] saturate-50 transition-[filter] duration-500 group-hover:brightness-[.55] group-hover:saturate-[.6]"
        />
      </div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="px-16 py-20 flex flex-col justify-center bg-gradient-to-br from-[#0e0c0a] to-[#060605] border-l border-border max-lg:px-9 max-lg:py-12 max-md:px-4 max-md:py-8 max-md:pb-10 max-md:border-l-0 max-md:border-t max-md:border-border"
      >
        <div className="font-space text-[9px] tracking-[.26em] text-gold uppercase mb-[18px] flex items-center gap-[14px]">
          <span className="w-6 h-px bg-gold" />
          Lookbook SS26
        </div>

        <h3 className="font-cormorant text-[clamp(24px,3.2vw,40px)] font-light leading-[1.3] text-cream mb-[14px] tracking-[.02em] max-md:text-[clamp(20px,6vw,28px)]">
          L'élégance naît de la <em className="italic text-gold">simplicité</em>
        </h3>

        <p className="text-[11px] font-light text-muted leading-[2] tracking-[.08em] mb-8 max-w-[360px] max-md:max-w-full max-md:mb-6">
          Découvrez notre vision pour la saison. Des silhouettes épurées,
          des matières nobles, une attitude résolument contemporaine.
        </p>

        <Link
          to="/shop"
          className="border border-gold text-gold bg-transparent px-10 py-[13px] text-[10px] font-semibold tracking-[.22em] uppercase inline-block transition-all duration-300 hover:bg-gold hover:text-black self-start"
        >
          Explorer
        </Link>
      </motion.div>
    </div>
  )
}
