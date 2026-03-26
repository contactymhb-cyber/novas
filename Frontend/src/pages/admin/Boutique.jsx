import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { fetchItems } from '../../api/items'

export default function Boutique() {
  const [allProducts, setAllProducts] = useState([])

  useEffect(() => {
    fetchItems().then(setAllProducts).catch(() => {})
  }, [])

  const [nouveautes, setNouveautes] = useState([])
  const [bestMain, setBestMain] = useState(null)
  const [bestSecondary, setBestSecondary] = useState([])
  const [activeSection, setActiveSection] = useState('nouveautes')

  useEffect(() => {
    if (allProducts.length === 0) return
    setNouveautes(allProducts.filter((p) => p.badge === 'new').slice(0, 4).map((p) => p.id))
    const feat = allProducts.find((p) => p.featured)
    setBestMain(feat?.id || allProducts[0]?.id || null)
    setBestSecondary(allProducts.filter((p) => !p.featured).slice(0, 2).map((p) => p.id))
  }, [allProducts])

  const getProduct = (id) => allProducts.find((p) => p.id === id)
  const available = allProducts.filter(
    (p) =>
      (activeSection === 'nouveautes'
        ? !nouveautes.includes(p.id)
        : p.id !== bestMain && !bestSecondary.includes(p.id))
  )

  const canAddNouveaute = nouveautes.length < 4
  const canAddSecondary = bestSecondary.length < 2

  const addToNouveautes = (id) => {
    if (canAddNouveaute) setNouveautes((prev) => [...prev, id])
  }

  const removeFromNouveautes = (id) => {
    setNouveautes((prev) => prev.filter((x) => x !== id))
  }

  const setBestSellerMain = (id) => {
    setBestSecondary((prev) => prev.filter((x) => x !== id))
    setBestMain(id)
  }

  const addBestSecondary = (id) => {
    if (canAddSecondary && id !== bestMain) setBestSecondary((prev) => [...prev, id])
  }

  const removeBestSecondary = (id) => {
    setBestSecondary((prev) => prev.filter((x) => x !== id))
  }

  const ProductSlot = ({ product, onRemove, label }) => (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-surface border border-border group relative overflow-hidden"
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        {label && (
          <span className="absolute top-2 left-2 bg-gold text-black font-space text-[7px] tracking-[.18em] uppercase px-2 py-1">
            {label}
          </span>
        )}
        <button
          onClick={() => onRemove(product.id)}
          className="absolute top-2 right-2 w-6 h-6 bg-black/70 text-cream flex items-center justify-center text-[12px] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border-none hover:bg-red-600"
        >
          ×
        </button>
      </div>
      <div className="p-3">
        <p className="text-[11px] font-semibold tracking-[.06em] text-cream truncate">{product.name}</p>
        <p className="font-space text-[8px] text-muted-dark tracking-[.08em]">{product.subtitle}</p>
        <p className="font-bebas text-[16px] text-cream mt-1">{product.price}€</p>
      </div>
    </motion.div>
  )

  const EmptySlot = ({ label }) => (
    <div className="bg-noir-light border border-dashed border-border-light flex items-center justify-center aspect-[3/4]">
      <div className="text-center">
        <span className="font-space text-[20px] text-border-light block mb-2">+</span>
        <span className="font-space text-[8px] tracking-[.14em] text-muted-darker uppercase">{label}</span>
      </div>
    </div>
  )

  return (
    <div className="p-8 max-md:p-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-8">
          <h1 className="font-bebas text-[clamp(32px,4vw,48px)] tracking-[.06em] text-cream leading-none mb-1">
            Gérer la boutique
          </h1>
          <p className="font-space text-[9px] tracking-[.2em] text-muted uppercase">
            Organisez les sections de votre page d'accueil
          </p>
        </div>

        {/* Section Tabs — card style like dashboard stats */}
        <div className="grid grid-cols-2 gap-4 mb-8 max-md:grid-cols-1">
          {[
            { key: 'nouveautes', label: 'Nouveautés', count: `${nouveautes.length}/4`, desc: 'Produits affichés en page d\'accueil' },
            { key: 'bestsellers', label: 'Best Sellers', count: `${1 + bestSecondary.length}/3`, desc: 'Produits les plus populaires' },
          ].map((tab, i) => (
            <motion.button
              key={tab.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              onClick={() => setActiveSection(tab.key)}
              className={`text-left bg-gradient-to-br from-[#0e0c0a] to-noir border p-6 cursor-pointer transition-all duration-200 ${
                activeSection === tab.key
                  ? 'border-gold'
                  : 'border-border hover:border-border-light'
              }`}
            >
              <span className="font-space text-[8px] tracking-[.18em] text-muted-dark uppercase block mb-3">{tab.desc}</span>
              <span className={`font-bebas text-[36px] tracking-[.04em] block leading-none mb-1 ${
                activeSection === tab.key ? 'text-gold' : 'text-cream'
              }`}>{tab.label}</span>
              <span className="font-space text-[9px] tracking-[.1em] text-muted">{tab.count} sélectionnés</span>
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_300px] gap-6 max-lg:grid-cols-1">
          {/* Current Selection */}
          <div>
            <AnimatePresence mode="wait">
              {activeSection === 'nouveautes' ? (
                <motion.div
                  key="nouveautes"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="font-space text-[8px] tracking-[.18em] text-muted-dark uppercase mb-4">
                    4 produits affichés dans la section Nouveautés
                  </p>
                  <div className="grid grid-cols-4 gap-4 max-md:grid-cols-2">
                    <AnimatePresence>
                      {nouveautes.map((id, idx) => {
                        const p = getProduct(id)
                        return p ? (
                          <ProductSlot key={id} product={p} onRemove={removeFromNouveautes} label={`#${idx + 1}`} />
                        ) : null
                      })}
                    </AnimatePresence>
                    {Array.from({ length: 4 - nouveautes.length }).map((_, i) => (
                      <EmptySlot key={`empty-${i}`} label="Slot libre" />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="bestsellers"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="font-space text-[8px] tracking-[.18em] text-muted-dark uppercase mb-4">
                    1 produit principal + 2 produits secondaires
                  </p>
                  <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-4 max-md:grid-cols-1">
                    {/* Main best seller */}
                    {getProduct(bestMain) ? (
                      <div className="relative">
                        <ProductSlot
                          product={getProduct(bestMain)}
                          onRemove={() => {
                            if (bestSecondary.length > 0) {
                              setBestMain(bestSecondary[0])
                              setBestSecondary((prev) => prev.slice(1))
                            }
                          }}
                          label="Principal"
                        />
                      </div>
                    ) : (
                      <EmptySlot label="Principal" />
                    )}
                    {/* Secondary best sellers */}
                    <AnimatePresence>
                      {bestSecondary.map((id) => {
                        const p = getProduct(id)
                        return p ? (
                          <ProductSlot key={id} product={p} onRemove={removeBestSecondary} label="Secondaire" />
                        ) : null
                      })}
                    </AnimatePresence>
                    {Array.from({ length: 2 - bestSecondary.length }).map((_, i) => (
                      <EmptySlot key={`empty-bs-${i}`} label="Secondaire" />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Product picker */}
          <div className="bg-gradient-to-br from-[#0e0c0a] to-noir border border-border p-5 h-fit sticky top-4 max-h-[80vh] overflow-y-auto">
            <h3 className="font-bebas text-[20px] tracking-[.06em] text-cream mb-1">Produits disponibles</h3>
            <p className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase mb-4">
              Cliquez pour ajouter
            </p>
            <div className="space-y-2">
              {available.map((p) => {
                const disabled =
                  activeSection === 'nouveautes' ? !canAddNouveaute : !canAddSecondary && p.id !== bestMain

                return (
                  <motion.div
                    key={p.id}
                    layout
                    className={`flex items-center gap-3 p-2.5 border border-border/50 transition-colors ${
                      disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer hover:border-gold/40 hover:bg-surface/30'
                    }`}
                    onClick={() => {
                      if (disabled) return
                      if (activeSection === 'nouveautes') addToNouveautes(p.id)
                      else if (!bestMain) setBestSellerMain(p.id)
                      else addBestSecondary(p.id)
                    }}
                  >
                    <div className="w-9 h-11 bg-surface rounded-sm overflow-hidden shrink-0">
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain p-0.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-semibold tracking-[.04em] text-cream truncate">{p.name}</p>
                      <p className="font-space text-[8px] text-muted-dark tracking-[.06em]">{p.category}</p>
                    </div>
                    <span className="font-bebas text-[15px] text-cream shrink-0">{p.price}€</span>
                  </motion.div>
                )
              })}
              {available.length === 0 && (
                <p className="font-space text-[9px] text-muted-dark text-center py-6 tracking-[.1em]">
                  Tous les produits sont assignés
                </p>
              )}
            </div>

            {activeSection === 'bestsellers' && (
              <div className="mt-5 pt-4 border-t border-border">
                <p className="font-space text-[8px] tracking-[.14em] text-muted-dark uppercase mb-3">
                  Définir comme principal
                </p>
                <p className="font-space text-[8px] text-muted-darker leading-relaxed">
                  Cliquez sur un produit ci-dessus pour l'ajouter en secondaire. Pour changer le produit principal, retirez-le et ajoutez le nouveau — le premier ajouté devient le principal.
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
