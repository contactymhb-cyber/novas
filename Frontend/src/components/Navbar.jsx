import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { totalItems } = useCart()
  const { isLoggedIn } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav className="sticky top-0 z-200 flex items-center h-[5.5vh] px-[3.4vh] bg-noir/97 backdrop-blur-[20px] border-b border-border max-md:px-[3vw] max-md:h-[5vh]">
        {/* Left links */}
        <div className="flex gap-[4vw] items-center flex-1 max-md:hidden">
          <Link to="/" className="text-[1.4vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream">
            Accueil
          </Link>
          <Link to="/shop" className="text-[1.4vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream">
            Collections
          </Link>
          <Link to="/lookbook" className="text-[1.4vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream max-lg:hidden">
            Lookbook
          </Link>
          <Link to="/about" className="text-[1.4vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream">
            Histoire
          </Link>
        </div>

        {/* Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="font-bebas text-[3.2vh] tracking-[.12em] text-cream/90 max-md:text-[2.6vh]">
            NOVA X
          </span>
        </Link>

        {/* Right links */}
        <div className="flex gap-[3.3vh] items-center flex-1 justify-end max-md:gap-2.5">
          {isLoggedIn ? (
            <Link to="/account" className="text-[1.4vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream max-md:hidden">
              Compte
            </Link>
          ) : (
            <Link to="/login" className="text-[1.4vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream max-md:hidden">
              Se connecter
            </Link>
          )}

          {isLoggedIn && (
            <Link
              to="/cart"
              className="text-[1.4vh] font-medium tracking-[.2em] text-muted uppercase border border-border-light px-[1.4vw] py-[0.8vh] min-h-7 flex items-center transition-all hover:border-gold hover:text-gold max-md:px-[3vw] max-md:text-[1.3vh]"
            >
              Panier({totalItems})
            </Link>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="hidden max-md:flex flex-col gap-1.25 w-5 cursor-pointer bg-transparent border-none"
          >
            <span className="h-[1.5px] bg-muted block w-full" />
            <span className="h-[1.5px] bg-muted block w-full" />
            <span className="h-[1.5px] bg-muted block w-full" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[4vh] min-top-[44px] left-0 right-0 z-199 bg-noir border-b border-border overflow-hidden md:hidden"
          >
            <div className="flex flex-col py-[3vh] px-[4vw] gap-[1.5vh]">
              {[
                { to: '/', label: 'Accueil' },
                { to: '/shop', label: 'Collections' },
                { to: '/about', label: 'Histoire' },
                { to: '/lookbook', label: 'Lookbook' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-[1.5vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream py-[1vh] border-b border-border"
                >
                  {link.label}
                </Link>
              ))}
              {isLoggedIn ? (
                <Link
                  to="/account"
                  onClick={() => setMobileOpen(false)}
                  className="text-[1.5vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream py-[1vh] border-b border-border"
                >
                  Compte
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-[1.5vh] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream py-[1vh] border-b border-border"
                >
                  Se connecter
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
