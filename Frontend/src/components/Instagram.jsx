import { motion } from 'motion/react'
import { instagramImages } from '../data/products'

export default function Instagram() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center pt-[8vh] px-[3.4vw] pb-[3vh] max-md:pt-[4.5vh] max-md:px-[1.9vh] max-md:pb-[2vh]"
      >
        <p className="font-space text-[1.3vh] tracking-[.24em] text-[#777] uppercase mb-[0.8vh]">
          @novax.studio
        </p>
        <h3 className="font-cormorant text-[clamp(22px,3vw,34px)] font-light tracking-[.06em] text-cream">
          Suivez l'<em className="italic text-gold">univers</em>
        </h3>
      </motion.div>

      <div className="grid grid-cols-6 gap-px bg-surface-light h-[22vh] max-lg:grid-cols-3 max-lg:h-[26vh] max-md:grid-cols-3 max-md:h-auto">
        {instagramImages.map((src, i) => (
          <motion.a
            key={i}
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="overflow-hidden block bg-surface group max-md:aspect-square"
          >
            <img
              src={src}
              alt={`Instagram ${i + 1}`}
              loading="lazy"
              className="w-full h-full object-cover brightness-[.7] saturate-[.6] transition-all duration-400 group-hover:brightness-[.9] group-hover:saturate-[.8] group-hover:scale-105"
            />
          </motion.a>
        ))}
      </div>
    </>
  )
}
