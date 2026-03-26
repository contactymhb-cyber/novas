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
      <aside className="w-[260px] bg-noir-card border-r border-border flex flex-col shrink-0 max-md:w-[220px]">
        {/* Logo */}
        <div className="px-7 py-6 border-b border-border">
          <span className="font-bebas text-[24px] tracking-[.12em] text-cream/90">NOVA X</span>
          <span className="font-space text-[7px] tracking-[.2em] text-gold uppercase block mt-1">Administration</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 mb-1 text-[11px] font-medium tracking-[.1em] uppercase transition-all duration-200 rounded-sm ${
                  isActive
                    ? 'bg-surface text-gold border-l-2 border-gold'
                    : 'text-muted hover:text-cream hover:bg-surface/50'
                }`
              }
            >
              <span className="text-[14px]">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Back to site */}
        <div className="px-4 py-5 border-t border-border">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-[9px] font-medium tracking-[.14em] text-muted-dark uppercase transition-colors hover:text-cream"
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
