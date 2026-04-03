import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative bg-hero-bg min-h-[96vh] grid grid-cols-[55%_45%] overflow-hidden max-lg:grid-cols-[1fr_1fr] max-md:flex max-md:flex-col max-md:min-h-auto">
      {/* Image */}
      <div className="relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=90')] bg-position-[center_15%] bg-cover max-md:h-[52vw] max-md:min-h-50">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-hero-bg max-md:bg-linear-to-b max-md:from-transparent max-md:via-transparent max-md:to-hero-bg" />
      </div>

      {/* Text */}
      <div className="flex flex-col justify-center bg-hero-bg relative overflow-hidden px-[3.4vw] py-[8vh] max-lg:px-[2.8vw] max-lg:py-[5vh] max-md:px-4.5 max-md:py-[3vh] max-md:pb-[4.5vh]">
        {/* Watermark */}
        <span className="absolute -right-3 -bottom-2.5 font-bebas text-[clamp(100px,15vw,180px)] leading-[.88] text-transparent [-webkit-text-stroke:1px_rgba(0,0,0,0.06)] select-none pointer-events-none whitespace-nowrap max-lg:hidden">
          NOVA X
        </span>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-space text-[1.3vh] tracking-[.28em] text-[#999] uppercase mb-[1.6vh] flex items-center gap-3.5 max-md:text-[1.1vh] max-md:mb-[1.2vh]"
        >
          <span className="w-7 h-px bg-[#ccc]" />
          Collection SS26
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-bebas text-[clamp(56px,7.5vw,96px)] leading-[.92] tracking-[.04em] text-surface mb-[1.9vh] relative z-1 max-md:text-[clamp(40px,12vw,64px)] max-md:mb-[1.3vh]"
        >
          REDEFINE
          <span className="block text-transparent [-webkit-text-stroke:2px_#111]">YOUR STYLE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-[1.5vh] font-light text-muted-dark leading-[1.9] tracking-widest mb-[4vh] max-w-[340px] max-md:text-[1.4vh] max-md:max-w-full max-md:mb-[2.5vh]"
        >
          Pièces intemporelles. Confection européenne.<br />
          Éditions limitées sans réassort.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex gap-[1.1vh] items-center flex-wrap max-md:flex-col max-md:items-stretch max-md:gap-2.5"
        >
          <Link
            to="/shop"
            className="bg-surface text-white px-[3vw] py-[1.8vh] text-[1.4vh] font-bold tracking-[.24em] uppercase inline-block transition-colors hover:bg-[#333] max-md:text-center"
          >
            Découvrir
          </Link>
          <Link
            to="/shop"
            className="bg-transparent text-surface px-[2.5vw] py-[1.6vh] text-[1.4vh] font-semibold tracking-[.2em] uppercase border border-[#ccc] inline-block transition-all hover:border-surface max-md:text-center"
          >
            Lookbook
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-12 z-2 flex items-center gap-2.5 max-md:hidden">
          <span className="font-space text-[1.1vh] tracking-[.2em] text-[#aaa] uppercase">Scroll</span>
          <div className="w-9 h-px bg-linear-to-r from-[#bbb] to-transparent" />
        </div>
      </div>
    </section>
  )
}
