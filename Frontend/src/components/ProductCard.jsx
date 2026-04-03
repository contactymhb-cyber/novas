import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import AuthModal from './AuthModal'

export default function ProductCard({ product, featured = false }) {
  const { addItem } = useCart()
  const { isLoggedIn } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)

  const handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isLoggedIn) {
      setAuthOpen(true)
      return
    }
    addItem(product, product.sizes?.[1] || product.sizes?.[0] || 'M')
  }

  return (
    <>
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
            featured ? 'h-[52vh] max-lg:h-[36vh] max-md:h-[50vw]' : 'aspect-3/4 max-md:aspect-square'
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
              featured
                ? 'object-cover brightness-50 saturate-50 group-hover:brightness-[.6] group-hover:saturate-[.6]'
                : 'object-contain p-[1.5vh] brightness-[.92] saturate-[.8] group-hover:brightness-100 group-hover:saturate-[.9]'
            }`}
          />

          {/* Badge */}
          {product.badge && (
            <span
              className={`absolute top-3 left-3 font-space text-[1.1vh] tracking-[.14em] px-[0.8vw] py-[0.5vh] uppercase border ${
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
            className="absolute bottom-0 left-0 right-0 bg-black/88 py-[1.5vh] text-center opacity-0 translate-y-1 transition-all duration-250 font-space text-[1.2vh] tracking-[.18em] text-gold uppercase cursor-pointer border-none w-full group-hover:opacity-100 group-hover:translate-y-0 touch-action:opacity-100 touch-action:translate-y-0 max-md:text-[1.1vh] max-md:py-[1.3vh] [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0"
          >
            Ajout rapide +
          </button>
        </div>

        {/* Info */}
        <div className="px-[1.2vw] py-[1.4vh] pb-[1.8vh] border-t border-surface-light max-md:px-[3vw] max-md:py-[1.2vh] max-md:pb-[1.6vh]">
          <p className="text-[1.4vh] font-semibold tracking-widest uppercase text-cream mb-[0.4vh] max-md:text-[1.3vh] max-md:tracking-[.08em]">
            {product.name}
          </p>
          <p className="font-space text-[1.1vh] text-muted-dark tracking-widest uppercase mb-[1.2vh] max-md:hidden">
            {product.subtitle}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-bebas text-[2.5vh] tracking-[.04em] text-cream max-md:text-[2.2vh]">
              {product.oldPrice && (
                <s className="text-[1.9vh] text-muted-darker mr-[0.4vh]">{product.oldPrice}€</s>
              )}
              {product.price}€
            </span>
            <div className="flex gap-[0.5vh]">
              {product.colors?.map((color, i) => (
                <span
                  key={i}
                  className={`w-[1.4vh] h-[1.4vh] rounded-full border-[1.5px] cursor-pointer ${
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
    <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
