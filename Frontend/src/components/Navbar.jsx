import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { totalItems } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <nav className="sticky top-0 z-[200] flex items-center h-[68px] px-[52px] bg-noir/97 backdrop-blur-[20px] border-b border-border md:px-7 max-md:px-4 max-md:h-[58px]">
        {/* Left links */}
        <div className="flex gap-9 items-center flex-1 max-md:hidden">
          <Link to="/shop" className="text-[10px] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream">
            Collections
          </Link>
          <Link to="/lookbook" className="text-[10px] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream max-lg:hidden">
            Lookbook
          </Link>
          <Link to="/about" className="text-[10px] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream">
            Histoire
          </Link>
        </div>

        {/* Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="font-bebas text-[28px] tracking-[.12em] text-cream/90 max-md:text-[22px]">
            NOVA X
          </span>
        </Link>

        {/* Right links */}
        <div className="flex gap-9 items-center flex-1 justify-end max-md:gap-[10px]">
          <Link to="/shop" className="text-[10px] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream max-md:hidden max-lg:hidden">
            Recherche
          </Link>
          <Link to="/account" className="text-[10px] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream max-md:hidden">
            Compte
          </Link>
          <Link
            to="/cart"
            className="text-[10px] font-medium tracking-[.2em] text-muted uppercase border border-border-light px-5 py-[7px] transition-all hover:border-gold hover:text-gold max-md:px-[14px] max-md:text-[9px]"
          >
            Panier({totalItems})
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="hidden max-md:flex flex-col gap-[5px] w-5 cursor-pointer bg-transparent border-none"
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
            className="fixed top-[58px] left-0 right-0 z-[199] bg-noir border-b border-border overflow-hidden md:hidden"
          >
            <div className="flex flex-col py-6 px-4 gap-4">
              {[
                { to: '/shop', label: 'Collections' },
                { to: '/about', label: 'Histoire' },
                { to: '/lookbook', label: 'Lookbook' },
                { to: '/account', label: 'Compte' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-[11px] font-medium tracking-[.2em] text-muted uppercase transition-colors hover:text-cream py-2 border-b border-border"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
