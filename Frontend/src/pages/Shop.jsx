import { useState } from 'react'
import { motion } from 'motion/react'
import ProductCard from '../components/ProductCard'
import { allProducts } from '../data/products'

const categories = ['Tout', 'Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Sets']

export default function Shop() {
  const [active, setActive] = useState('Tout')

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
        className="px-[52px] pt-16 pb-8 max-lg:px-7 max-md:px-4 max-md:pt-10 max-md:pb-6"
      >
        <h1 className="font-bebas text-[clamp(48px,8vw,80px)] tracking-[.06em] text-cream leading-[.92]">
          Collections <em className="text-gold not-italic">—</em>
        </h1>
        <p className="mt-3 text-[11px] font-light text-muted tracking-[.1em] max-w-[400px]">
          Explorez l'ensemble de nos pièces. Éditions limitées, confection européenne.
        </p>
      </motion.div>

      {/* Filters */}
      <div className="px-[52px] pb-6 flex gap-4 flex-wrap max-lg:px-7 max-md:px-4 max-md:gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`font-space text-[9px] tracking-[.18em] uppercase px-5 py-[9px] border transition-all duration-200 cursor-pointer bg-transparent ${
              active === cat
                ? 'border-gold text-gold'
                : 'border-border-light text-muted hover:border-cream hover:text-cream'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-px bg-surface-light max-lg:grid-cols-2 max-md:grid-cols-2">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="font-space text-[10px] tracking-[.2em] text-muted uppercase">
            Aucun produit dans cette catégorie
          </p>
        </div>
      )}
    </div>
  )
}
