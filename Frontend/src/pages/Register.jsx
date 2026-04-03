import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    register(email, password, name)
    navigate('/account')
  }

  return (
    <div className="min-h-screen grid grid-cols-2 max-md:grid-cols-1">
      {/* Left — Brand side */}
      <div className="bg-hero-bg flex flex-col justify-center px-[5vw] py-[8vh] relative overflow-hidden max-md:py-[5vh] max-md:px-[6vw]">
        <div className="absolute inset-0 opacity-[.03]" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-1"
        >
          <Link to="/" className="font-bebas text-[5vh] tracking-[.12em] text-surface/80 block mb-[4vh] max-md:text-[3.5vh] max-md:mb-[2vh]">
            NOVA X
          </Link>

          <h2 className="font-cormorant text-[clamp(28px,3.5vw,48px)] font-light text-surface leading-tight mb-[3vh] max-md:text-[clamp(22px,6vw,32px)] max-md:mb-[2vh]">
            Rejoignez une communauté qui redéfinit le <em className="italic text-surface/70">style contemporain</em>.
          </h2>

          <p className="text-[1.5vh] font-light text-surface/60 leading-loose tracking-[.06em] max-w-95 mb-[4vh] max-md:mb-[2vh] max-md:max-w-full">
            Accédez en avant-première aux drops exclusifs, profitez de la livraison offerte dès 150€ et rejoignez un univers où chaque pièce raconte une histoire.
          </p>

          <div className="space-y-[1.5vh]">
            {[
              'Accès anticipé aux nouvelles collections',
              'Livraison offerte dès 150€',
              'Retours gratuits sous 30 jours',
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-[1vh]">
                <span className="w-[0.6vh] h-[0.6vh] bg-surface/50 rounded-full" />
                <span className="text-[1.4vh] font-light text-surface/55 tracking-[.06em]">{benefit}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right — Register form */}
      <div className="bg-noir flex items-center justify-center px-[5vw] py-[8vh] max-md:py-[5vh] max-md:px-[6vw]">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full max-w-105"
        >
          <div className="mb-[5vh]">
            <p className="font-space text-[1.2vh] tracking-[.26em] text-gold uppercase mb-[1.5vh] flex items-center gap-[1vh]">
              <span className="w-5 h-px bg-gold" />
              Nouveau membre
            </p>
            <h1 className="font-bebas text-[clamp(36px,5vw,52px)] tracking-[.06em] text-cream leading-none">
              Créer un compte
            </h1>
            <p className="mt-[1.2vh] text-[1.5vh] font-light text-muted tracking-[.06em]">
              Rejoignez l'univers Nova X
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-[2.5vh]">
            <div>
              <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Nom</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-[1.2vw] py-[1.6vh] text-[1.5vh] tracking-[.06em] border border-border bg-transparent text-cream outline-none font-montserrat focus:border-gold transition-colors placeholder:text-muted-darker"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-[1.2vw] py-[1.6vh] text-[1.5vh] tracking-[.06em] border border-border bg-transparent text-cream outline-none font-montserrat focus:border-gold transition-colors placeholder:text-muted-darker"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-[1.2vw] py-[1.6vh] text-[1.5vh] tracking-[.06em] border border-border bg-transparent text-cream outline-none font-montserrat focus:border-gold transition-colors placeholder:text-muted-darker"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full py-[2vh] bg-gold text-black text-[1.4vh] font-bold tracking-[.24em] uppercase border-none cursor-pointer transition-all duration-300 hover:bg-cream font-montserrat"
            >
              Créer mon compte
            </button>
          </form>

          <div className="mt-[4vh] pt-[3vh] border-t border-border text-center">
            <p className="text-[1.4vh] font-light text-muted tracking-[.06em]">
              Déjà un compte ?
              <Link
                to="/login"
                className="ml-[0.6vw] text-gold font-montserrat text-[1.4vh] font-semibold tracking-[.08em] uppercase transition-colors hover:text-cream"
              >
                Se connecter
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
