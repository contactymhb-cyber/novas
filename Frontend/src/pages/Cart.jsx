import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { createOrder } from '../api/orders'

export default function Cart() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart()
  const { isLoggedIn, user } = useAuth()
  const navigate = useNavigate()
  const [ordering, setOrdering] = useState(false)
  const [error, setError] = useState('')

  const handleOrder = async () => {
    if (!isLoggedIn) { navigate('/login'); return }
    setOrdering(true)
    setError('')
    try {
      const orderItems = items.map((i) => ({ item_id: i.id, quantity: i.quantity, size: i.size }))
      const address = user?.adresse ? `${user.adresse}, ${user.ville} ${user.code_postal}` : ''
      await createOrder(orderItems, address)
      clearCart()
      navigate('/account')
    } catch (err) {
      setError(err.message)
    } finally {
      setOrdering(false)
    }
  }

  return (
    <div className="min-h-screen px-[3.4vw] py-[6vh] max-lg:px-[2.6vh] max-md:px-[1.9vh] max-md:py-[4vh]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-bebas text-[clamp(40px,6vw,64px)] tracking-[.06em] text-cream leading-[.92] mb-[0.8vh]">
          Panier <em className="text-gold not-italic">—</em>
        </h1>
        <p className="font-space text-[1.3vh] tracking-[.2em] text-muted uppercase mb-[4vh]">
          {totalItems} article{totalItems !== 1 ? 's' : ''}
        </p>
      </motion.div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-[7.4vh]"
        >
          <p className="font-cormorant text-[clamp(24px,3vw,36px)] font-light text-cream mb-[2.2vh]">
            Votre panier est <em className="italic text-gold">vide</em>
          </p>
          <Link
            to="/shop"
            className="border border-gold text-gold bg-transparent px-[2.8vw] py-[1.6vh] text-[1.4vh] font-semibold tracking-[.22em] uppercase inline-block transition-all duration-300 hover:bg-gold hover:text-black"
          >
            Découvrir la collection
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-[1fr_380px] gap-[5.9vh] max-lg:grid-cols-1 max-lg:gap-[3.7vh]">
          {/* Items */}
          <div>
            {/* Header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-[1vw] pb-[1.5vh] border-b border-border mb-0 max-md:hidden">
              {['Produit', 'Taille', 'Prix', 'Qté', ''].map((h) => (
                <span key={h} className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase">{h}</span>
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
                  className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-[1vw] py-[2vh] border-b border-border items-center max-md:grid-cols-[80px_1fr] max-md:gap-[3vw]"
                >
                  {/* Product */}
                  <div className="flex items-center gap-[1.5vh]">
                    <div className="w-18 h-22.5 bg-surface shrink-0 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain p-[0.4vh]" />
                    </div>
                    <div>
                      <p className="text-[1.4vh] font-semibold tracking-widest uppercase text-cream mb-[0.4vh]">{item.name}</p>
                      <p className="font-space text-[1.1vh] text-muted-dark tracking-widest uppercase">{item.subtitle}</p>
                    </div>
                  </div>

                  {/* Size */}
                  <span className="font-space text-[1.4vh] text-cream tracking-widest uppercase max-md:hidden">{item.size}</span>

                  {/* Price */}
                  <span className="font-bebas text-[2.3vh] text-cream tracking-[.04em] max-md:hidden">{item.price}€</span>

                  {/* Quantity */}
                  <div className="flex items-center gap-[0.6vh] max-md:hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      className="w-[3.2vh] h-[3.2vh] border border-border-light bg-transparent text-cream text-[1.5vh] cursor-pointer transition-colors hover:border-gold flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="font-space text-[1.4vh] text-cream w-[2.5vh] text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      className="w-[3.2vh] h-[3.2vh] border border-border-light bg-transparent text-cream text-[1.5vh] cursor-pointer transition-colors hover:border-gold flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id, item.size)}
                    className="font-space text-[1.2vh] tracking-[.14em] text-muted-dark uppercase bg-transparent border-none cursor-pointer transition-colors hover:text-gold max-md:hidden"
                  >
                    ✕
                  </button>

                  {/* Mobile details */}
                  <div className="hidden max-md:flex max-md:flex-col max-md:gap-[0.8vh] max-md:col-span-1">
                    <span className="font-space text-[1.3vh] text-muted-dark tracking-widest">Taille: {item.size}</span>
                    <span className="font-bebas text-[2.1vh] text-cream">{item.price}€ × {item.quantity}</span>
                    <div className="flex gap-[0.6vh] mt-[0.4vh]">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="w-[3.2vh] h-[3.2vh] border border-border-light bg-transparent text-cream text-[1.5vh] cursor-pointer"
                      >−</button>
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="w-[3.2vh] h-[3.2vh] border border-border-light bg-transparent text-cream text-[1.5vh] cursor-pointer"
                      >+</button>
                      <button
                        onClick={() => removeItem(item.id, item.size)}
                        className="text-[1.1vh] text-muted-dark uppercase bg-transparent border-none cursor-pointer hover:text-gold ml-auto"
                      >Retirer</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button
              onClick={clearCart}
              className="mt-[2vh] font-space text-[1.3vh] tracking-[.14em] text-muted-dark uppercase bg-transparent border-none cursor-pointer transition-colors hover:text-gold"
            >
              Vider le panier
            </button>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-linear-to-br from-[#0e0c0a] to-[#060605] border border-border p-[3vh] h-fit sticky top-[8vh] max-md:p-[2.2vh]"
          >
            <h3 className="font-bebas text-[3.2vh] tracking-[.06em] text-cream mb-[2.5vh]">Résumé</h3>

            <div className="space-y-[1.2vh] mb-[2.5vh] pb-[2.5vh] border-b border-border">
              <div className="flex justify-between">
                <span className="text-[1.4vh] font-light text-muted tracking-[.06em]">Sous-total</span>
                <span className="font-bebas text-[2.1vh] text-cream">{totalPrice}€</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[1.4vh] font-light text-muted tracking-[.06em]">Livraison</span>
                <span className="font-space text-[1.3vh] text-gold tracking-widest uppercase">
                  {totalPrice >= 150 ? 'Offerte' : '9€'}
                </span>
              </div>
            </div>

            <div className="flex justify-between mb-[3vh]">
              <span className="text-[1.4vh] font-semibold text-cream tracking-widest uppercase">Total</span>
              <span className="font-bebas text-[3.2vh] text-gold">
                {totalPrice >= 150 ? totalPrice : totalPrice + 9}€
              </span>
            </div>

            <button
              onClick={handleOrder}
              disabled={ordering}
              className="w-full bg-gold text-black py-[2vh] text-[1.4vh] font-bold tracking-[.24em] uppercase border-none cursor-pointer transition-all duration-300 hover:bg-cream font-montserrat disabled:opacity-50"
            >
              {ordering ? 'Traitement…' : 'Commander'}
            </button>

            {error && (
              <p className="text-red-400 text-[1.3vh] tracking-[.04em] text-center mt-[1vh]">{error}</p>
            )}

            <Link
              to="/shop"
              className="block text-center mt-[1.5vh] font-space text-[1.3vh] tracking-[.14em] text-muted uppercase transition-colors hover:text-cream"
            >
              Continuer mes achats →
            </Link>
          </motion.div>
        </div>
      )}
    </div>
  )
}
