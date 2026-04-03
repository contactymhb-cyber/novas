import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

export default function Lookbook() {
  return (
    <div className="grid grid-cols-2 min-h-[54vh] border-t border-border group max-md:flex max-md:flex-col max-md:min-h-auto">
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
        className="px-[3.4vw] py-[8vh] flex flex-col justify-center bg-linear-to-br from-[#0e0c0a] to-[#060605] border-l border-border max-lg:px-[2.5vw] max-lg:py-[5vh] max-md:px-[1.9vh] max-md:py-[3.5vh] max-md:pb-[4.5vh] max-md:border-l-0 max-md:border-t max-md:border-border"
      >
        <div className="font-space text-[1.3vh] tracking-[.26em] text-gold uppercase mb-[2vh] flex items-center gap-3.5">
          <span className="w-6 h-px bg-gold" />
          Lookbook SS26
        </div>

        <h3 className="font-cormorant text-[clamp(24px,3.2vw,40px)] font-light leading-[1.3] text-cream mb-[1.5vh] tracking-[.02em] max-md:text-[clamp(20px,6vw,28px)]">
          L'élégance naît de la <em className="italic text-gold">simplicité</em>
        </h3>

        <p className="text-[1.5vh] font-light text-muted leading-loose tracking-[.08em] mb-[3.5vh] max-w-90 max-md:max-w-full max-md:mb-[3vh]">
          Découvrez notre vision pour la saison. Des silhouettes épurées,
          des matières nobles, une attitude résolument contemporaine.
        </p>

        <Link
          to="/shop"
          className="border border-gold text-gold bg-transparent px-[2.8vw] py-[1.6vh] text-[1.4vh] font-semibold tracking-[.22em] uppercase inline-block transition-all duration-300 hover:bg-gold hover:text-black self-start"
        >
          Explorer
        </Link>
      </motion.div>
    </div>
  )
}
