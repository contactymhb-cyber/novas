import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: '◈' },
  { to: '/admin/commandes', label: 'Commandes', icon: '◇' },
  { to: '/admin/inventaire', label: 'Inventaire', icon: '◻' },
  { to: '/admin/boutique', label: 'Gérer la boutique', icon: '✦' },
]

export default function AdminLayout() {
  const location = useLocation()

  return (
    <div className="flex min-h-screen bg-noir">
      {/* Sidebar */}
      <aside className="w-[15vw] bg-noir-card border-r border-border flex flex-col shrink-0 max-md:w-55 text-center">
        {/* Logo */}
        <div className="px-[2.6vh] py-[2.2vh] border-b border-border">
          <span className="font-bebas text-[2.5vh] tracking-[.12em] text-cream/90">NOVA X</span>
          <span className="font-space text-[1.5vh] tracking-[.2em] text-gold uppercase block mt-[0.4vh]">Administration</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-[1.5vh] px-[1.1vh]">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-[1.1vh] px-[1.5vh] py-[1.1vh] mb-[0.4vh] text-[1.5vh] font-medium tracking-widest uppercase transition-all duration-200 rounded-sm ${
                  isActive
                    ? 'bg-surface text-gold border-l-2 border-gold'
                    : 'text-muted hover:text-cream hover:bg-surface/50'
                }`
              }
            >
              <span className="text-[3vh]">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Back to site */}
        <div className="px-[1.5vh] py-[1.9vh] border-t border-border">
          <NavLink
            to="/"
            className="flex items-center gap-[0.8vh] text-[1.5vh] font-medium tracking-[.14em] text-muted-dark uppercase transition-colors hover:text-cream"
          >
            ← Retour au site
          </NavLink>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="min-h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
