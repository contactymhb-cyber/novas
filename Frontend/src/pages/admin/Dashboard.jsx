import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { fetchItems } from '../../api/items'
import { fetchStats } from '../../api/stats'

export default function Dashboard() {
  const [allProducts, setAllProducts] = useState([])
  const [apiStats, setApiStats] = useState(null)

  useEffect(() => {
    fetchItems().then(setAllProducts).catch(() => {})
    fetchStats().then(setApiStats).catch(() => {})
  }, [])

  const totalProducts = allProducts.length
  const newItems = allProducts.filter((p) => p.badge === 'new').length
  const onSale = allProducts.filter((p) => p.badge === 'sold').length

  const stats = [
    { label: 'Produits', value: totalProducts, accent: false },
    { label: 'Revenu total', value: apiStats ? `${apiStats.total_revenue}€` : '—', accent: true },
    { label: 'Commandes', value: apiStats?.total_orders ?? '—', accent: false },
    { label: 'Livraisons', value: apiStats?.total_deliveries ?? '—', accent: false },
  ]

  return (
    <div className="p-8 max-md:p-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-bebas text-[clamp(32px,4vw,48px)] tracking-[.06em] text-cream leading-none mb-1">
          Dashboard
        </h1>
        <p className="font-space text-[9px] tracking-[.2em] text-muted uppercase mb-8">
          Vue d'ensemble
        </p>

        {/* Stats cards */}
        <div className="grid grid-cols-4 gap-4 mb-10 max-lg:grid-cols-2 max-md:grid-cols-1">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="bg-gradient-to-br from-[#0e0c0a] to-noir border border-border p-6"
            >
              <span className="font-space text-[8px] tracking-[.18em] text-muted-dark uppercase block mb-3">
                {stat.label}
              </span>
              <span className={`font-bebas text-[36px] tracking-[.04em] block leading-none ${stat.accent ? 'text-gold' : 'text-cream'}`}>
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Recent products */}
        <div className="bg-gradient-to-br from-[#0e0c0a] to-noir border border-border">
          <div className="px-6 py-4 border-b border-border flex items-center justify-between">
            <h2 className="font-bebas text-[22px] tracking-[.06em] text-cream">
              Produits récents
            </h2>
            <span className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase">
              {totalProducts} articles
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['Produit', 'Catégorie', 'Prix', 'Badge'].map((h) => (
                    <th key={h} className="px-6 py-3 text-left font-space text-[8px] tracking-[.18em] text-muted-dark uppercase font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allProducts.slice(0, 6).map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-surface/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-surface rounded-sm overflow-hidden shrink-0">
                          <img src={p.image} alt={p.name} className="w-full h-full object-contain p-0.5" />
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold tracking-[.06em] text-cream">{p.name}</p>
                          <p className="font-space text-[8px] text-muted-dark tracking-[.08em]">{p.subtitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-space text-[9px] tracking-[.1em] text-muted uppercase">{p.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bebas text-[18px] text-cream">{p.price}€</span>
                    </td>
                    <td className="px-6 py-4">
                      {p.badge && (
                        <span className={`font-space text-[7px] tracking-[.14em] px-2 py-1 uppercase border ${
                          p.badge === 'new' ? 'border-gold text-gold' : 'border-[#333] text-[#555]'
                        }`}>
                          {p.badge === 'new' ? 'New' : 'Soldé'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
