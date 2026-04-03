import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import ProductCard from '../components/ProductCard'
import { fetchItems } from '../api/items'

const categories = ['Tout', 'Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Sets']

export default function Shop() {
  const [active, setActive] = useState('Tout')
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchItems().then((data) => { setAllProducts(data); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const filtered = active === 'Tout'
    ? allProducts
    : allProducts.filter((p) => p.category === active.toLowerCase())

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="px-[3.4vw] pt-[6vh] pb-[2vh] max-lg:px-[2.6vh] max-md:px-[1.9vh] max-md:pt-[4vh] max-md:pb-[1.5vh]"
      >
        <h1 className="font-bebas text-[clamp(48px,8vw,80px)] tracking-[.06em] text-cream leading-[.92]">
          Collections <em className="text-gold not-italic">—</em>
        </h1>
        <p className="mt-[1vh] text-[1.5vh] font-light text-muted tracking-widest max-w-100">
          Explorez l'ensemble de nos pièces. Éditions limitées, confection européenne.
        </p>
      </motion.div>

      {/* Filters — card style */}
      <div className="px-[3.4vw] pb-[3vh] grid grid-cols-6 gap-[1.1vh] max-lg:grid-cols-3 max-md:grid-cols-2 max-lg:px-[2.6vh] max-md:px-[1.9vh]">
        {categories.map((cat) => {
          const count = cat === 'Tout'
            ? allProducts.length
            : allProducts.filter((p) => p.category === cat.toLowerCase()).length
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-left bg-linear-to-br from-[#0e0c0a] to-noir border p-[1.5vh] cursor-pointer transition-all duration-200 ${
                active === cat
                  ? 'border-gold'
                  : 'border-border hover:border-border-light'
              }`}
            >
              <span className="font-space text-[0.8vh] tracking-[.18em] text-muted-dark uppercase block mb-[0.8vh]">{count} articles</span>
              <span className={`font-bebas text-[2.1vh] tracking-[.04em] block leading-none ${
                active === cat ? 'text-gold' : 'text-cream'
              }`}>{cat}</span>
            </button>
          )
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-px bg-surface-light max-lg:grid-cols-2 max-md:grid-cols-2">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-[7.4vh]">
          <p className="font-space text-[1.4vh] tracking-[.2em] text-muted uppercase">
            Aucun produit dans cette catégorie
          </p>
        </div>
      )}
    </div>
  )
}
