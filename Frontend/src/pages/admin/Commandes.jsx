import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { fetchOrders, updateOrderStatus } from '../../api/orders'

const statusConfig = {
  pending: { label: 'En attente', color: 'border-yellow-500 text-yellow-500' },
  confirmed: { label: 'Confirmée', color: 'border-blue-400 text-blue-400' },
  shipped: { label: 'Expédiée', color: 'border-gold text-gold' },
  delivered: { label: 'Livrée', color: 'border-green-500 text-green-500' },
  cancelled: { label: 'Annulée', color: 'border-red-400 text-red-400' },
}

const statusOptions = ['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled']

export default function Commandes() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)

  useEffect(() => {
    fetchOrders(true).then(setOrders).catch(() => {})
  }, [])

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  const stats = [
    { label: 'Total commandes', value: orders.length },
    { label: 'En attente', value: orders.filter((o) => o.status === 'pending').length, accent: true },
    { label: 'Expédiées', value: orders.filter((o) => o.status === 'shipped').length },
    { label: 'Revenu total', value: `${orders.reduce((s, o) => s + o.total, 0)}€`, accent: true },
  ]

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus)
      setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: newStatus } : o))
      if (selectedOrder?.id === orderId) setSelectedOrder((prev) => ({ ...prev, status: newStatus }))
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="p-[3vh] max-md:p-[1.9vh]">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="font-bebas text-[4vh] tracking-[.06em] text-cream leading-none mb-[0.4vh]">
          Commandes
        </h1>
        <p className="font-space text-[2vh] tracking-[.2em] text-muted uppercase mb-[3vh]">
          Gestion des commandes clients
        </p>

        {/* Stats */}
        <div className="grid grid-cols-4 mb-[3vh] max-lg:grid-cols-2 max-md:grid-cols-1">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="bg-linear-to-br from-[#0e0c0a] to-noir border border-border p-[2.2vh]"
            >
              <span className="font-space text-[1.5vh] text-center tracking-[.18em] text-muted-dark uppercase block mb-[1.1vh]">{stat.label}</span>
              <span className={`font-bebas text-[3vh] text-center tracking-[.04em] block leading-none ${stat.accent ? 'text-gold' : 'text-cream'}`}>{stat.value}</span>
            </motion.div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="grid grid-cols-6 mb-[2.2vh] flex-wrap">
          {statusOptions.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`font-space text-[1.5vh] tracking-[.14em] uppercase px-[1.5vh] py-[0.8vh] border transition-all cursor-pointer bg-transparent ${
                filter === s ? 'border-gold text-gold' : 'border-border text-muted hover:border-cream hover:text-cream'
              }`}
            >
              {s === 'all' ? 'Toutes' : statusConfig[s].label}
            </button>
          ))}
        </div>

        {/* Orders table */}
        <div className="bg-linear-to-br from-[#0e0c0a] to-noir border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['N° Commande', 'Client', 'Articles', 'Total', 'Statut', 'Date', 'Actions'].map((h) => (
                    <th key={h} className="px-[2.2vh] py-[1.1vh] text-center font-space text-[2vh] tracking-[.18em] text-muted-dark uppercase font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filtered.map((order) => {
                    const sc = statusConfig[order.status]
                    return (
                      <motion.tr
                        key={order.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-b border-border/50 hover:bg-surface/20 transition-colors"
                      >
                        <td className="px-[2.2vh] py-[1.5vh] text-center">
                          <span className="font-space text-[1.5vh] tracking-[.08em] text-gold font-semibold">{order.reference}</span>
                        </td>
                        <td className="px-[2.2vh] py-[1.5vh] text-center">
                          <p className="text-[1.5vh] font-semibold tracking-[.06em] text-cream">{order.customer}</p>
                          <p className="font-space text-[1.5vh] text-muted-dark tracking-[.08em]">{order.user_email}</p>
                        </td>
                        <td className="px-[2.2vh] py-[1.5vh] text-center">
                          <span className="font-space text-[1.5vh] text-cream">{order.items_count}</span>
                        </td>
                        <td className="px-[2.2vh] py-[1.5vh] text-center">
                          <span className="font-bebas text-[1.7vh] text-cream">{order.total}€</span>
                        </td>
                        <td className="px-[2.2vh] py-[1.5vh] text-center">
                          <span className={`font-space text-[1.5vh] tracking-[.14em] px-[0.8vh] py-[0.4vh] uppercase border ${sc.color}`}>
                            {sc.label}
                          </span>
                        </td>
                        <td className="px-[2.2vh] py-[1.5vh] text-center">
                          <span className="font-space text-[1.5vh] tracking-[.06em] text-muted">{new Date(order.created_at).toLocaleDateString('fr-FR')}</span>
                        </td>
                        <td className="px-[2.2vh] py-[1.5vh] text-center">
                          <div className="flex gap-[0.8vh] justify-center">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="font-space text-[1.5vh] tracking-[.12em] text-gold uppercase bg-transparent border border-gold px-[1.1vh] py-[0.6vh] cursor-pointer transition-all hover:bg-gold hover:text-black"
                            >
                              Détails
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    )
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <p className="font-space text-[1.5vh] text-muted-dark text-center py-[3.7vh] tracking-widest">
              Aucune commande correspondante
            </p>
          )}
        </div>

        {/* Order detail modal */}
        <AnimatePresence>
          {selectedOrder && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-[1.5vh]"
              onClick={() => setSelectedOrder(null)}
            >
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative bg-noir-card border border-border p-[3vh] w-full max-w-130 max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="absolute top-4 right-4 text-[1.7vh] text-muted hover:text-cream bg-transparent border-none cursor-pointer transition-colors"
                >
                  ×
                </button>

                <h3 className="font-bebas text-[2.6vh] tracking-[.06em] text-cream mb-[0.4vh]">
                  Commande {selectedOrder.reference}
                </h3>
                <p className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase mb-[2.2vh]">{new Date(selectedOrder.created_at).toLocaleDateString('fr-FR')}</p>

                <div className="space-y-[1.5vh] mb-[2.2vh]">
                  <div>
                    <span className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.4vh]">Client</span>
                    <p className="text-[1.2vh] text-cream font-medium">{selectedOrder.customer}</p>
                    <p className="font-space text-[1vh] text-muted tracking-[.06em]">{selectedOrder.user_email}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-[1.5vh]">
                    <div>
                      <span className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.4vh]">Articles</span>
                      <p className="font-bebas text-[2.2vh] text-cream">{selectedOrder.items_count}</p>
                    </div>
                    <div>
                      <span className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.4vh]">Total</span>
                      <p className="font-bebas text-[2.2vh] text-gold">{selectedOrder.total}€</p>
                    </div>
                  </div>
                  <div>
                    <span className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[0.8vh]">Statut</span>
                    <span className={`font-space text-[0.8vh] tracking-[.14em] px-[1.1vh] py-[0.6vh] uppercase border ${statusConfig[selectedOrder.status].color}`}>
                      {statusConfig[selectedOrder.status].label}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-[1.9vh]">
                  <span className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase block mb-[1.1vh]">Changer le statut</span>
                  <div className="flex gap-[0.8vh] flex-wrap">
                    {Object.entries(statusConfig).map(([key, cfg]) => (
                      <button
                        key={key}
                        onClick={() => handleUpdateStatus(selectedOrder.id, key)}
                        disabled={selectedOrder.status === key}
                        className={`font-space text-[0.8vh] tracking-[.12em] uppercase px-[1.1vh] py-[0.6vh] border cursor-pointer transition-all bg-transparent ${
                          selectedOrder.status === key
                            ? 'border-gold text-gold opacity-50 cursor-not-allowed'
                            : 'border-border text-muted hover:border-cream hover:text-cream'
                        }`}
                      >
                        {cfg.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
