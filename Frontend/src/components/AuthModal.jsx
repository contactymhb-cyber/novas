import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'

export default function AuthModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-300 flex items-center justify-center px-[1.5vh]"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-105 bg-linear-to-br from-[#0e0c0a] to-noir border border-border p-[3.5vw] max-md:p-[5vw]"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-[1.5vh] right-[1.5vh] text-muted-dark text-[1.8vh] bg-transparent border-none cursor-pointer transition-colors hover:text-cream"
            >
              ✕
            </button>

            {/* Content */}
            <div className="text-center mb-[3vh]">
              <span className="font-bebas text-[2.4vh] tracking-[.12em] text-gold block mb-[1vh]">NOVA X</span>
              <h2 className="font-bebas text-[clamp(28px,4vw,36px)] tracking-[.06em] text-cream leading-none mb-[1.5vh]">
                Connexion requise
              </h2>
              <p className="text-[1.5vh] font-light text-muted leading-[1.8] tracking-[.06em]">
                Vous devez être connecté ou créer un compte pour pouvoir ajouter des articles à votre panier et effectuer vos achats sur Nova X.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-[1vh]">
              <Link
                to="/login"
                onClick={onClose}
                className="w-full py-[2vh] bg-surface text-white text-[1.4vh] font-bold tracking-[.24em] uppercase text-center transition-all duration-300 hover:bg-[#333] font-montserrat block"
              >
                Se connecter
              </Link>
              <Link
                to="/register"
                onClick={onClose}
                className="w-full py-[2vh] bg-transparent text-gold text-[1.4vh] font-bold tracking-[.24em] uppercase text-center border border-gold transition-all duration-300 hover:bg-gold hover:text-black font-montserrat block"
              >
                Créer un compte
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
