import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product, featured = false }) {
  const { addItem } = useCart()

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, product.sizes?.[1] || product.sizes?.[0] || 'M')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <Link
        to={`/product/${product.id}`}
        className="block bg-noir cursor-pointer transition-colors duration-250 overflow-hidden group hover:bg-noir-card"
      >
        {/* Image */}
        <div
          className={`overflow-hidden relative bg-surface flex items-center justify-center ${
            featured ? 'h-[500px] max-lg:h-[360px] max-md:h-[50vw]' : 'aspect-[3/4] max-md:aspect-square'
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
              featured
                ? 'object-cover brightness-50 saturate-50 group-hover:brightness-[.6] group-hover:saturate-[.6]'
                : 'object-contain p-4 brightness-[.92] saturate-[.8] group-hover:brightness-100 group-hover:saturate-[.9]'
            }`}
          />

          {/* Badge */}
          {product.badge && (
            <span
              className={`absolute top-3 left-3 font-space text-[7px] tracking-[.14em] px-[10px] py-1 uppercase border ${
                product.badge === 'new'
                  ? 'border-gold text-gold'
                  : 'border-[#333] text-[#555]'
              }`}
            >
              {product.badge === 'new' ? 'New' : 'Soldé'}
            </span>
          )}

          {/* Quick Add */}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-0 left-0 right-0 bg-black/88 py-[13px] text-center opacity-0 translate-y-1 transition-all duration-250 font-space text-[8px] tracking-[.18em] text-gold uppercase cursor-pointer border-none w-full group-hover:opacity-100 group-hover:translate-y-0 touch-action:opacity-100 touch-action:translate-y-0 max-md:text-[8px] max-md:py-[11px] [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0"
          >
            Ajout rapide +
          </button>
        </div>

        {/* Info */}
        <div className="px-4 py-4 pb-5 border-t border-surface-light max-md:px-[10px] max-md:py-[10px] max-md:pb-[14px]">
          <p className="text-[11px] font-semibold tracking-[.1em] uppercase text-cream mb-1 max-md:text-[10px] max-md:tracking-[.08em]">
            {product.name}
          </p>
          <p className="font-space text-[8px] text-muted-dark tracking-[.1em] uppercase mb-[10px] max-md:hidden">
            {product.subtitle}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-bebas text-[22px] tracking-[.04em] text-cream max-md:text-[18px]">
              {product.oldPrice && (
                <s className="text-[16px] text-muted-darker mr-1">{product.oldPrice}€</s>
              )}
              {product.price}€
            </span>
            <div className="flex gap-[5px]">
              {product.colors?.map((color, i) => (
                <span
                  key={i}
                  className={`w-[11px] h-[11px] rounded-full border-[1.5px] cursor-pointer ${
                    i === 0 ? 'border-gold' : 'border-border-light'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
