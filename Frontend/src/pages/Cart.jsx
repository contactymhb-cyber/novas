import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart()

  return (
    <div className="min-h-screen px-[52px] py-16 max-lg:px-7 max-md:px-4 max-md:py-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-bebas text-[clamp(40px,6vw,64px)] tracking-[.06em] text-cream leading-[.92] mb-2">
          Panier <em className="text-gold not-italic">—</em>
        </h1>
        <p className="font-space text-[9px] tracking-[.2em] text-muted uppercase mb-10">
          {totalItems} article{totalItems !== 1 ? 's' : ''}
        </p>
      </motion.div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <p className="font-cormorant text-[clamp(24px,3vw,36px)] font-light text-cream mb-6">
            Votre panier est <em className="italic text-gold">vide</em>
          </p>
          <Link
            to="/shop"
            className="border border-gold text-gold bg-transparent px-10 py-[13px] text-[10px] font-semibold tracking-[.22em] uppercase inline-block transition-all duration-300 hover:bg-gold hover:text-black"
          >
            Découvrir la collection
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-[1fr_380px] gap-16 max-lg:grid-cols-1 max-lg:gap-10">
          {/* Items */}
          <div>
            {/* Header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 pb-4 border-b border-border mb-0 max-md:hidden">
              {['Produit', 'Taille', 'Prix', 'Qté', ''].map((h) => (
                <span key={h} className="font-space text-[8px] tracking-[.18em] text-muted-dark uppercase">{h}</span>
              ))}
            </div>

            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={`${item.id}-${item.size}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 py-5 border-b border-border items-center max-md:grid-cols-[80px_1fr] max-md:gap-4"
                >
                  {/* Product */}
                  <div className="flex items-center gap-4">
                    <div className="w-[72px] h-[90px] bg-surface flex-shrink-0 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[.1em] uppercase text-cream mb-1">{item.name}</p>
                      <p className="font-space text-[8px] text-muted-dark tracking-[.1em] uppercase">{item.subtitle}</p>
                    </div>
                  </div>

                  {/* Size */}
                  <span className="font-space text-[10px] text-cream tracking-[.1em] uppercase max-md:hidden">{item.size}</span>

                  {/* Price */}
                  <span className="font-bebas text-[20px] text-cream tracking-[.04em] max-md:hidden">{item.price}€</span>

                  {/* Quantity */}
                  <div className="flex items-center gap-2 max-md:hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      className="w-7 h-7 border border-border-light bg-transparent text-cream text-[12px] cursor-pointer transition-colors hover:border-gold flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="font-space text-[10px] text-cream w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      className="w-7 h-7 border border-border-light bg-transparent text-cream text-[12px] cursor-pointer transition-colors hover:border-gold flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id, item.size)}
                    className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase bg-transparent border-none cursor-pointer transition-colors hover:text-gold max-md:hidden"
                  >
                    ✕
                  </button>

                  {/* Mobile details */}
                  <div className="hidden max-md:flex max-md:flex-col max-md:gap-2 max-md:col-span-1">
                    <span className="font-space text-[9px] text-muted-dark tracking-[.1em]">Taille: {item.size}</span>
                    <span className="font-bebas text-[18px] text-cream">{item.price}€ × {item.quantity}</span>
                    <div className="flex gap-2 mt-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="w-7 h-7 border border-border-light bg-transparent text-cream text-[12px] cursor-pointer"
                      >−</button>
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="w-7 h-7 border border-border-light bg-transparent text-cream text-[12px] cursor-pointer"
                      >+</button>
                      <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="text-[8px] text-muted-dark uppercase bg-transparent border-none cursor-pointer hover:text-gold ml-auto"
                      >Retirer</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button
              onClick={clearCart}
              className="mt-6 font-space text-[9px] tracking-[.14em] text-muted-dark uppercase bg-transparent border-none cursor-pointer transition-colors hover:text-gold"
            >
              Vider le panier
            </button>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-[#0e0c0a] to-[#060605] border border-border p-8 h-fit sticky top-[84px] max-md:p-6"
          >
            <h3 className="font-bebas text-[28px] tracking-[.06em] text-cream mb-6">Résumé</h3>

            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between">
                <span className="text-[10px] font-light text-muted tracking-[.06em]">Sous-total</span>
                <span className="font-bebas text-[18px] text-cream">{totalPrice}€</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[10px] font-light text-muted tracking-[.06em]">Livraison</span>
                <span className="font-space text-[9px] text-gold tracking-[.1em] uppercase">
                  {totalPrice >= 150 ? 'Offerte' : '9€'}
                </span>
              </div>
            </div>

            <div className="flex justify-between mb-8">
              <span className="text-[11px] font-semibold text-cream tracking-[.1em] uppercase">Total</span>
              <span className="font-bebas text-[28px] text-gold">
                {totalPrice >= 150 ? totalPrice : totalPrice + 9}€
              </span>
            </div>

            <button className="w-full bg-gold text-black py-4 text-[10px] font-bold tracking-[.24em] uppercase border-none cursor-pointer transition-all duration-300 hover:bg-cream font-montserrat">
              Commander
            </button>

            <Link
              to="/shop"
              className="block text-center mt-4 font-space text-[9px] tracking-[.14em] text-muted uppercase transition-colors hover:text-cream"
            >
              Continuer mes achats →
            </Link>
          </motion.div>
        </div>
      )}
    </div>
  )
}
