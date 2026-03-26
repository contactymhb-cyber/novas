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
    <div className="p-8 max-md:p-5">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="font-bebas text-[clamp(32px,4vw,48px)] tracking-[.06em] text-cream leading-none mb-1">
          Commandes
        </h1>
        <p className="font-space text-[9px] tracking-[.2em] text-muted uppercase mb-8">
          Gestion des commandes clients
        </p>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8 max-lg:grid-cols-2 max-md:grid-cols-1">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="bg-gradient-to-br from-[#0e0c0a] to-noir border border-border p-6"
            >
              <span className="font-space text-[8px] tracking-[.18em] text-muted-dark uppercase block mb-3">{stat.label}</span>
              <span className={`font-bebas text-[36px] tracking-[.04em] block leading-none ${stat.accent ? 'text-gold' : 'text-cream'}`}>{stat.value}</span>
            </motion.div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {statusOptions.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`font-space text-[8px] tracking-[.14em] uppercase px-4 py-2 border transition-all cursor-pointer bg-transparent ${
                filter === s ? 'border-gold text-gold' : 'border-border text-muted hover:border-cream hover:text-cream'
              }`}
            >
              {s === 'all' ? 'Toutes' : statusConfig[s].label}
            </button>
          ))}
        </div>

        {/* Orders table */}
        <div className="bg-gradient-to-br from-[#0e0c0a] to-noir border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['N° Commande', 'Client', 'Articles', 'Total', 'Statut', 'Date', 'Actions'].map((h) => (
                    <th key={h} className="px-5 py-3 text-left font-space text-[8px] tracking-[.18em] text-muted-dark uppercase font-medium">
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
                        <td className="px-5 py-4">
                          <span className="font-space text-[11px] tracking-[.08em] text-gold font-semibold">{order.reference}</span>
                        </td>
                        <td className="px-5 py-4">
                          <p className="text-[11px] font-semibold tracking-[.06em] text-cream">{order.customer}</p>
                          <p className="font-space text-[8px] text-muted-dark tracking-[.08em]">{order.user_email}</p>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-space text-[11px] text-cream">{order.items_count}</span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-bebas text-[18px] text-cream">{order.total}€</span>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`font-space text-[7px] tracking-[.14em] px-2 py-1 uppercase border ${sc.color}`}>
                            {sc.label}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-space text-[9px] tracking-[.06em] text-muted">{new Date(order.created_at).toLocaleDateString('fr-FR')}</span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="font-space text-[8px] tracking-[.12em] text-gold uppercase bg-transparent border border-gold px-3 py-1.5 cursor-pointer transition-all hover:bg-gold hover:text-black"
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
            <p className="font-space text-[9px] text-muted-dark text-center py-10 tracking-[.1em]">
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
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedOrder(null)}
            >
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative bg-noir-card border border-border p-8 w-full max-w-[520px] max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="absolute top-4 right-4 text-[18px] text-muted hover:text-cream bg-transparent border-none cursor-pointer transition-colors"
                >
                  ×
                </button>

                <h3 className="font-bebas text-[28px] tracking-[.06em] text-cream mb-1">
                  Commande {selectedOrder.reference}
                </h3>
                <p className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase mb-6">{new Date(selectedOrder.created_at).toLocaleDateString('fr-FR')}</p>

                <div className="space-y-4 mb-6">
                  <div>
                    <span className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase block mb-1">Client</span>
                    <p className="text-[13px] text-cream font-medium">{selectedOrder.customer}</p>
                    <p className="font-space text-[10px] text-muted tracking-[.06em]">{selectedOrder.user_email}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase block mb-1">Articles</span>
                      <p className="font-bebas text-[24px] text-cream">{selectedOrder.items_count}</p>
                    </div>
                    <div>
                      <span className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase block mb-1">Total</span>
                      <p className="font-bebas text-[24px] text-gold">{selectedOrder.total}€</p>
                    </div>
                  </div>
                  <div>
                    <span className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase block mb-2">Statut</span>
                    <span className={`font-space text-[8px] tracking-[.14em] px-3 py-1.5 uppercase border ${statusConfig[selectedOrder.status].color}`}>
                      {statusConfig[selectedOrder.status].label}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-5">
                  <span className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase block mb-3">Changer le statut</span>
                  <div className="flex gap-2 flex-wrap">
                    {Object.entries(statusConfig).map(([key, cfg]) => (
                      <button
                        key={key}
                        onClick={() => handleUpdateStatus(selectedOrder.id, key)}
                        disabled={selectedOrder.status === key}
                        className={`font-space text-[8px] tracking-[.12em] uppercase px-3 py-1.5 border cursor-pointer transition-all bg-transparent ${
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
