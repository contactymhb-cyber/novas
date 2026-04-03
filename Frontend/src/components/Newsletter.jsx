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
      className="bg-linear-to-br from-[#0d0c0a] to-[#060605] px-[3.4vw] py-[8vh] border-t border-border text-center max-lg:px-[2.6vh] max-lg:py-[6vh] max-md:px-[1.9vh] max-md:py-[5vh]"
    >
      <span className="font-space text-[1.3vh] tracking-[.26em] text-gold uppercase block mb-[1vh]">
        Newsletter
      </span>
      <h3 className="font-cormorant text-[clamp(28px,4vw,48px)] font-light tracking-[.06em] text-cream mb-[1vh]">
        Restez dans la <em className="italic text-gold">boucle</em>
      </h3>
      <p className="text-[1.5vh] font-light text-[#777] tracking-widest mb-[3vh]">
        Accès anticipé aux drops, contenus exclusifs et invitations privées.
      </p>

      {submitted ? (
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-space text-[1.4vh] tracking-[.2em] text-gold uppercase"
        >
          Merci pour votre inscription ✓
        </motion.p>
      ) : (
        <form onSubmit={handleSubmit} className="flex max-w-115 mx-auto max-md:flex-col max-md:max-w-full">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre adresse email"
            required
            className="flex-1 px-[1.4vw] py-[1.8vh] text-[1.4vh] tracking-widest border-none border-b border-[#333] bg-transparent text-cream outline-none font-montserrat placeholder:text-[#555] max-md:px-0"
          />
          <button
            type="submit"
            className="bg-transparent border border-gold text-gold px-[2.2vw] py-[1.8vh] text-[1.4vh] font-semibold tracking-[.18em] uppercase cursor-pointer font-montserrat transition-all duration-300 whitespace-nowrap hover:bg-gold hover:text-black max-md:py-[1.6vh] max-md:mt-[0.5vh]"
          >
            S'inscrire
          </button>
        </form>
      )}
    </motion.div>
  )
}
