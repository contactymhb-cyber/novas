import { useState } from 'react'
import { motion } from 'motion/react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-[#0d0c0a] to-[#060605] px-[52px] py-20 border-t border-border text-center max-lg:px-7 max-lg:py-14 max-md:px-4 max-md:py-11"
    >
      <span className="font-space text-[9px] tracking-[.26em] text-gold uppercase block mb-3">
        Newsletter
      </span>
      <h3 className="font-cormorant text-[clamp(28px,4vw,48px)] font-light tracking-[.06em] text-cream mb-[10px]">
        Restez dans la <em className="italic text-gold">boucle</em>
      </h3>
      <p className="text-[11px] font-light text-[#777] tracking-[.1em] mb-7">
        Accès anticipé aux drops, contenus exclusifs et invitations privées.
      </p>

      {submitted ? (
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-space text-[10px] tracking-[.2em] text-gold uppercase"
        >
          Merci pour votre inscription ✓
        </motion.p>
      ) : (
        <form onSubmit={handleSubmit} className="flex max-w-[460px] mx-auto max-md:flex-col max-md:max-w-full">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre adresse email"
            required
            className="flex-1 px-5 py-[14px] text-[10px] tracking-[.1em] border-none border-b border-[#333] bg-transparent text-cream outline-none font-montserrat placeholder:text-[#555] max-md:px-0"
          />
          <button
            type="submit"
            className="bg-transparent border border-gold text-gold px-7 py-[14px] text-[10px] font-semibold tracking-[.18em] uppercase cursor-pointer font-montserrat transition-all duration-300 whitespace-nowrap hover:bg-gold hover:text-black max-md:py-[13px] max-md:mt-1"
          >
            S'inscrire
          </button>
        </form>
      )}
    </motion.div>
  )
}
