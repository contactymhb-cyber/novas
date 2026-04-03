import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nom, setNom] = useState('')
  const [prenom, setPrenom] = useState('')
  const [adresse, setAdresse] = useState('')
  const [ville, setVille] = useState('')
  const [codePostal, setCodePostal] = useState('')
  const [telephone, setTelephone] = useState('')
  const [error, setError] = useState('')
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register({ email, password, prenom, nom, adresse, ville, code_postal: codePostal, telephone })
      }
      navigate('/account')
    } catch (err) {
      setError(err.message)
    }
  }

  const switchMode = (newMode) => {
    setMode(newMode)
    setEmail('')
    setPassword('')
    setNom('')
    setPrenom('')
    setAdresse('')
    setVille('')
    setCodePostal('')
    setTelephone('')
  }

  const inputClass =
    'w-full px-[1.2vw] py-[1.6vh] text-[1.5vh] tracking-[.06em] border border-border bg-transparent text-cream outline-none font-montserrat focus:border-gold transition-colors placeholder:text-muted-darker max-md:px-[4vw]'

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

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {mode === 'login' ? (
                <>
                  <h2 className="font-cormorant text-[clamp(28px,3.5vw,48px)] font-light text-surface leading-tight mb-[3vh] max-md:text-[clamp(22px,6vw,32px)] max-md:mb-[2vh]">
                    L'intersection parfaite entre le <em className="italic text-surface/70">streetwear</em> et le <em className="italic text-surface/70">luxe discret</em>.
                  </h2>
                  <p className="text-[1.5vh] font-light text-surface/60 leading-loose tracking-[.06em] max-w-95 mb-[4vh] max-md:mb-[2vh] max-md:max-w-full">
                    Nova X est née d'une conviction simple : la mode contemporaine peut être à la fois minimaliste et audacieuse. Chaque pièce est confectionnée en Europe, en édition limitée.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="font-cormorant text-[clamp(28px,3.5vw,48px)] font-light text-surface leading-tight mb-[3vh] max-md:text-[clamp(22px,6vw,32px)] max-md:mb-[2vh]">
                    Rejoignez une communauté qui redéfinit le <em className="italic text-surface/70">style contemporain</em>.
                  </h2>
                  <p className="text-[1.5vh] font-light text-surface/60 leading-loose tracking-[.06em] max-w-95 mb-[4vh] max-md:mb-[2vh] max-md:max-w-full">
                    Accédez en avant-première aux drops exclusifs, profitez de la livraison offerte dès 150€ et rejoignez un univers où chaque pièce raconte une histoire.
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-[2vw] items-center">
            {[
              { num: '2,847', label: 'Pièces vendues' },
              { num: '98%', label: 'Satisfaction' },
              { num: '12', label: 'Pays livrés' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <span className="font-bebas text-[3vh] text-surface/70 block leading-none">{s.num}</span>
                <span className="font-space text-[1vh] tracking-[.14em] text-surface/40 uppercase block mt-[0.4vh]">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right — Form */}
      <div className="bg-noir flex items-center justify-center px-[5vw] py-[8vh] max-md:py-[5vh] max-md:px-[6vw]">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full max-w-105"
        >
          {/* Mode toggle */}
          <div className="grid grid-cols-2 gap-[1.1vh] mb-[4vh]">
            <button
              onClick={() => switchMode('login')}
              className={`text-left bg-linear-to-br from-[#0e0c0a] to-noir border p-[1.5vh] cursor-pointer transition-all duration-200 ${
                mode === 'login' ? 'border-gold' : 'border-border hover:border-border-light'
              }`}
            >
              <span className="font-space text-[0.8vh] tracking-[.18em] text-muted-dark uppercase block mb-[0.4vh]">Espace membre</span>
              <span className={`font-bebas text-[1.9vh] tracking-[.04em] block leading-none ${mode === 'login' ? 'text-gold' : 'text-cream'}`}>Connexion</span>
            </button>
            <button
              onClick={() => switchMode('register')}
              className={`text-left bg-linear-to-br from-[#0e0c0a] to-noir border p-[1.5vh] cursor-pointer transition-all duration-200 ${
                mode === 'register' ? 'border-gold' : 'border-border hover:border-border-light'
              }`}
            >
              <span className="font-space text-[0.8vh] tracking-[.18em] text-muted-dark uppercase block mb-[0.4vh]">Nouveau membre</span>
              <span className={`font-bebas text-[1.9vh] tracking-[.04em] block leading-none ${mode === 'register' ? 'text-gold' : 'text-cream'}`}>Inscription</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-[3vh]">
                <p className="font-space text-[1.2vh] tracking-[.26em] text-gold uppercase mb-[1.5vh] flex items-center gap-[1vh]">
                  <span className="w-5 h-px bg-gold" />
                  {mode === 'login' ? 'Espace membre' : 'Nouveau membre'}
                </p>
                <h1 className="font-bebas text-[clamp(36px,5vw,52px)] tracking-[.06em] text-cream leading-none">
                  {mode === 'login' ? 'Connexion' : 'Créer un compte'}
                </h1>
                <p className="mt-[1.2vh] text-[1.5vh] font-light text-muted tracking-[.06em]">
                  {mode === 'login' ? 'Accédez à votre espace personnel' : 'Rejoignez l\'univers Nova X'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-[2.2vh]">
                {mode === 'register' && (
                  <>
                    <div className="grid grid-cols-2 gap-[1.1vh]">
                      <div>
                        <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Prénom</label>
                        <input
                          type="text"
                          value={prenom}
                          onChange={(e) => setPrenom(e.target.value)}
                          required
                          className={inputClass}
                          placeholder="Prénom"
                        />
                      </div>
                      <div>
                        <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Nom</label>
                        <input
                          type="text"
                          value={nom}
                          onChange={(e) => setNom(e.target.value)}
                          required
                          className={inputClass}
                          placeholder="Nom"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={inputClass}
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
                    className={inputClass}
                    placeholder="••••••••"
                  />
                </div>

                {mode === 'register' && (
                  <>
                    <div>
                      <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Adresse</label>
                      <input
                        type="text"
                        value={adresse}
                        onChange={(e) => setAdresse(e.target.value)}
                        required
                        className={inputClass}
                        placeholder="123 Rue de la Mode"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-[1.1vh]">
                      <div>
                        <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Ville</label>
                        <input
                          type="text"
                          value={ville}
                          onChange={(e) => setVille(e.target.value)}
                          required
                          className={inputClass}
                          placeholder="Paris"
                        />
                      </div>
                      <div>
                        <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Code postal</label>
                        <input
                          type="text"
                          value={codePostal}
                          onChange={(e) => setCodePostal(e.target.value)}
                          required
                          className={inputClass}
                          placeholder="75001"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase block mb-[1vh]">Téléphone</label>
                      <input
                        type="tel"
                        value={telephone}
                        onChange={(e) => setTelephone(e.target.value)}
                        className={inputClass}
                        placeholder="+33 6 12 34 56 78"
                      />
                    </div>
                  </>
                )}

                {error && (
                  <p className="text-red-400 text-[1.3vh] tracking-[.04em] text-center">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-[2vh] bg-gold text-black text-[1.4vh] font-bold tracking-[.24em] uppercase border-none cursor-pointer transition-all duration-300 hover:bg-cream font-montserrat"
                >
                  {mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
                </button>
              </form>

              <div className="mt-[3vh] pt-[2.5vh] border-t border-border text-center">
                <p className="text-[1.4vh] font-light text-muted tracking-[.06em]">
                  {mode === 'login' ? 'Pas encore de compte ?' : 'Déjà un compte ?'}
                  <button
                    onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
                    className="ml-[0.6vw] text-gold font-montserrat text-[1.4vh] font-semibold tracking-[.08em] uppercase transition-colors hover:text-cream bg-transparent border-none cursor-pointer"
                  >
                    {mode === 'login' ? 'S\'inscrire' : 'Se connecter'}
                  </button>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
