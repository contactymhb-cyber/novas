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
    <div className="p-[3vh] max-md:p-[1.9vh]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-bebas text-[4vh] tracking-[.06em] text-cream leading-none mb-[0.4vh]">
          Dashboard
        </h1>
        <p className="font-space text-[2vh] tracking-[.2em] text-muted uppercase mb-[3vh]">
          Vue d'ensemble
        </p>

        {/* Stats cards */}
        <div className="grid grid-cols-4 mb-[3.7vh] max-lg:grid-cols-2 max-md:grid-cols-1">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="bg-linear-to-br from-[#0e0c0a] to-noir border border-border p-[2.2vh]"
            >
              <span className="font-space text-[1.5vh] text-center tracking-[.18em] text-muted-dark uppercase block mb-[1.1vh]">
                {stat.label}
              </span>
              <span className={`font-bebas text-[3vh] text-center tracking-[.04em] block leading-none ${stat.accent ? 'text-gold' : 'text-cream'}`}>
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Recent products */}
        <div className="bg-linear-to-br from-[#0e0c0a] to-noir border border-border">
          <div className="px-[2.2vh] py-[1.5vh] border-b border-border flex items-center justify-between">
            <h2 className="font-bebas text-[3vh] tracking-[.06em] text-cream">
              Produits récents
            </h2>
            <span className="font-space text-[3vh] tracking-[.14em] text-muted-dark uppercase">
              {totalProducts} articles
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['Produit', 'Catégorie', 'Prix', 'Badge'].map((h) => (
                    <th key={h} className="px-[2.2vh] py-[1.1vh] text-center font-space text-[2vh] tracking-[.18em] text-muted-dark uppercase font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allProducts.slice(0, 6).map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-surface/30 transition-colors">
                    <td className="px-[2.2vh] py-[1.5vh]">
                      <div className="flex items-center gap-[1.1vh]">
                        <div className="w-[10vh] h-[10vh] bg-surface rounded-sm overflow-hidden shrink-0">
                          <img src={p.image} alt={p.name} className="w-full h-full object-contain p-[15vh]" />
                        </div>
                        <div>
                          <p className="text-[1.5vh] font-semibold tracking-[.06em] text-cream">{p.name}</p>
                          <p className="font-space text-[1.5vh] text-muted-dark tracking-[.08em]">{p.subtitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-[2.2vh] py-[1.5vh]">
                      <span className="font-space text-[0.9vh] tracking-widest text-muted uppercase">{p.category}</span>
                    </td>
                    <td className="px-[2.2vh] py-[1.5vh]">
                      <span className="font-bebas text-[1.7vh] text-cream">{p.price}€</span>
                    </td>
                    <td className="px-[2.2vh] py-[1.5vh]">
                      {p.badge && (
                        <span className={`font-space text-[0.7vh] tracking-[.14em] px-[0.8vh] py-[0.4vh] uppercase border ${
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
