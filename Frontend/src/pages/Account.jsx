import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { fetchOrders } from '../api/orders'

export default function Account() {
  const { user, logout } = useAuth()
  const { totalItems, totalPrice } = useCart()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])

  useEffect(() => {
    fetchOrders().then(setOrders).catch(() => {})
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-[80vh] px-[3.4vw] py-[6vh] max-lg:px-[2.6vh] max-md:px-[1.9vh] max-md:py-[4vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-bebas text-[clamp(40px,6vw,64px)] tracking-[.06em] text-cream leading-[.92] mb-[0.8vh]">
          Mon Compte <em className="text-gold not-italic">—</em>
        </h1>
        <p className="font-space text-[1.3vh] tracking-[.2em] text-muted uppercase mb-[4vh]">
          Bienvenue, {user?.prenom || user?.email}
        </p>

        <div className="grid grid-cols-3 gap-px bg-surface-light max-md:grid-cols-1">
          {[
            { title: 'Profil', desc: `Email: ${user?.email}`, detail: `${user?.prenom || ''} ${user?.nom || ''}` },
            { title: 'Panier', desc: `${totalItems} article${totalItems !== 1 ? 's' : ''}`, detail: `Total: ${totalPrice}€` },
            { title: 'Commandes', desc: `${orders.length} commande${orders.length !== 1 ? 's' : ''}`, detail: orders.length > 0 ? `Dernière: ${orders[0].reference}` : 'Aucune commande' },
          ].map((card, i) => (
            <div key={i} className="bg-noir p-[2.5vw] max-md:p-[4vw]">
              <span className="font-space text-[1.2vh] tracking-[.18em] text-gold uppercase block mb-[1.2vh]">{card.title}</span>
              <p className="text-[1.6vh] font-light text-cream tracking-[.06em] mb-[0.4vh]">{card.desc}</p>
              <p className="text-[1.4vh] font-light text-muted tracking-[.06em]">{card.detail}</p>
            </div>
          ))}
        </div>

        {orders.length > 0 && (
          <div className="mt-[3vh] bg-linear-to-br from-[#0e0c0a] to-noir border border-border overflow-hidden">
            <div className="px-[2.2vh] py-[1.5vh] border-b border-border">
              <h2 className="font-bebas text-[2.1vh] tracking-[.06em] text-cream">Mes commandes</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    {['Référence', 'Articles', 'Total', 'Statut', 'Date'].map((h) => (
                      <th key={h} className="px-[2.2vh] py-[1.1vh] text-left font-space text-[0.8vh] tracking-[.18em] text-muted-dark uppercase font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-border/50">
                      <td className="px-[2.2vh] py-[1.1vh] font-space text-[1vh] tracking-[.08em] text-gold font-semibold">{o.reference}</td>
                      <td className="px-[2.2vh] py-[1.1vh] font-space text-[1vh] text-cream">{o.items_count}</td>
                      <td className="px-[2.2vh] py-[1.1vh] font-bebas text-[1.7vh] text-cream">{o.total}€</td>
                      <td className="px-[2.2vh] py-[1.1vh]">
                        <span className="font-space text-[0.8vh] tracking-[.14em] uppercase text-muted">{o.status}</span>
                      </td>
                      <td className="px-[2.2vh] py-[1.1vh] font-space text-[0.9vh] text-muted">{new Date(o.created_at).toLocaleDateString('fr-FR')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="mt-[4vh] border border-border-light text-muted bg-transparent px-[2.2vw] py-[1.5vh] text-[1.4vh] font-medium tracking-[.2em] uppercase cursor-pointer transition-all duration-200 hover:border-gold hover:text-gold font-montserrat"
        >
          Se déconnecter
        </button>
      </motion.div>
    </div>
  )
}
