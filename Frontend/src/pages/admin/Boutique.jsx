import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { fetchItems } from '../../api/items'
import { fetchSections, saveSections } from '../../api/boutique'

export default function Boutique() {
  const [allProducts, setAllProducts] = useState([])
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  useEffect(() => {
    fetchItems().then(setAllProducts).catch(() => {})
  }, [])

  const [nouveautes, setNouveautes] = useState([])
  const [bestMain, setBestMain] = useState(null)
  const [bestSecondary, setBestSecondary] = useState([])
  const [activeSection, setActiveSection] = useState('nouveautes')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (allProducts.length === 0) return
    fetchSections()
      .then((data) => {
        if (data.nouveautes.length > 0 || data.bestsellers.main !== null) {
          setNouveautes(data.nouveautes)
          setBestMain(data.bestsellers.main)
          setBestSecondary(data.bestsellers.secondary)
        } else {
          // Fallback: initialize from product data if no sections saved yet
          setNouveautes(allProducts.filter((p) => p.badge === 'new').slice(0, 4).map((p) => p.id))
          const feat = allProducts.find((p) => p.featured)
          setBestMain(feat?.id || allProducts[0]?.id || null)
          setBestSecondary(allProducts.filter((p) => !p.featured).slice(0, 2).map((p) => p.id))
        }
        setLoaded(true)
      })
      .catch(() => {
        // Fallback on API error
        setNouveautes(allProducts.filter((p) => p.badge === 'new').slice(0, 4).map((p) => p.id))
        const feat = allProducts.find((p) => p.featured)
        setBestMain(feat?.id || allProducts[0]?.id || null)
        setBestSecondary(allProducts.filter((p) => !p.featured).slice(0, 2).map((p) => p.id))
        setLoaded(true)
      })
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

  const handleSave = async () => {
    setSaving(true)
    setSaveMsg('')
    try {
      await saveSections({
        nouveautes,
        bestsellers: { main: bestMain, secondary: bestSecondary },
      })
      setSaveMsg('Sections sauvegardées !')
      setTimeout(() => setSaveMsg(''), 3000)
    } catch (err) {
      setSaveMsg('Erreur: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  const ProductSlot = ({ product, onRemove, label }) => (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-surface border border-border group relative overflow-hidden"
    >
      <div className="aspect-3/4 overflow-hidden relative">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        {label && (
          <span className="absolute top-2 left-2 bg-gold text-black font-space text-[0.7vh] tracking-[.18em] uppercase px-[0.8vh] py-[0.4vh]">
            {label}
          </span>
        )}
        <button
          onClick={() => onRemove(product.id)}
          className="absolute top-2 right-2 w-6 h-6 bg-black/70 text-cream flex items-center justify-center text-[1.1vh] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border-none hover:bg-red-600"
        >
          ×
        </button>
      </div>
      <div className="p-[1.1vh]">
        <p className="text-[1vh] font-semibold tracking-[.06em] text-cream truncate">{product.name}</p>
        <p className="font-space text-[0.8vh] text-muted-dark tracking-[.08em]">{product.subtitle}</p>
        <p className="font-bebas text-[1.5vh] text-cream mt-[0.4vh]">{product.price}€</p>
      </div>
    </motion.div>
  )

  const EmptySlot = ({ label }) => (
    <div className="bg-noir-light border border-dashed border-border-light flex items-center justify-center aspect-3/4">
      <div className="text-center">
        <span className="font-space text-[1.9vh] text-border-light block mb-[0.8vh]">+</span>
        <span className="font-space text-[0.8vh] tracking-[.14em] text-muted-darker uppercase">{label}</span>
      </div>
    </div>
  )

  return (
    <div className="p-[3vh] max-md:p-[1.9vh]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between mb-[3vh] gap-[1.5vh] flex-wrap">
          <div>
            <h1 className="font-bebas text-[4vh] tracking-[.06em] text-cream leading-none mb-[0.4vh]">
              Gérer la boutique
            </h1>
            <p className="font-space text-[2vh] tracking-[.2em] text-muted uppercase">
              Organisez les sections de votre page d'accueil
            </p>
          </div>
          <div className="flex items-center gap-[1.5vh]">
            {saveMsg && (
              <span className={`font-space text-[1.5vh] tracking-widest ${saveMsg.startsWith('Erreur') ? 'text-red-400' : 'text-green-400'}`}>
                {saveMsg}
              </span>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-gold text-black px-[2.2vh] py-[1.5vh] text-[1.5vh] font-bold tracking-[.2em] uppercase border-none cursor-pointer transition-all duration-200 hover:bg-cream font-montserrat disabled:opacity-50"
            >
              {saving ? 'Sauvegarde...' : 'Sauvegarder'}
            </button>
          </div>
        </div>

        {/* Section Tabs — card style like dashboard stats */}
        <div className="grid grid-cols-2 mb-[3vh] max-md:grid-cols-1">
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
              className={`text-left bg-linear-to-br from-[#0e0c0a] to-noir border p-[2.2vh] cursor-pointer transition-all duration-200 ${
                activeSection === tab.key
                  ? 'border-gold'
                  : 'border-border hover:border-border-light'
              }`}
            >
              <span className="font-space text-[1.5vh] text-center tracking-[.18em] text-muted-dark uppercase block mb-[1.1vh]">{tab.desc}</span>
              <span className={`font-bebas text-[3vh] text-center tracking-[.04em] block leading-none mb-[0.4vh] ${
                activeSection === tab.key ? 'text-gold' : 'text-cream'
              }`}>{tab.label}</span>
              <span className="font-space text-[1.5vh] text-center tracking-widest text-muted">{tab.count} sélectionnés</span>
            </motion.button>
          ))}
        </div>

        <div className="flex gap-[2.2vh] max-lg:flex-col">
          {/* Current Selection */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {activeSection === 'nouveautes' ? (
                <motion.div
                  key="nouveautes"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="font-space text-[2vh] text-center tracking-[.18em] text-muted-dark uppercase mb-[1.5vh]">
                    4 produits affichés dans la section Nouveautés
                  </p>
                  <div className="grid grid-cols-4 gap-[1.5vh] max-md:grid-cols-2">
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
                  <p className="font-space text-[2vh] text-center tracking-[.18em] text-muted-dark uppercase mb-[1.5vh]">
                    1 produit principal + 2 produits secondaires
                  </p>
                  <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-[1.5vh] max-md:grid-cols-1">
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
          <div className="bg-linear-to-br from-[#0e0c0a] to-noir border border-border p-[1.9vh] h-fit sticky top-4 max-h-[80vh] overflow-y-auto w-75 shrink-0 max-lg:w-full">
            <h3 className="font-bebas text-[1.9vh] text-center tracking-[.06em] text-cream mb-[0.4vh]">Produits disponibles</h3>
            <p className="font-space text-[1vh] text-center tracking-[.14em] text-muted-dark uppercase mb-[1.5vh]">
              Cliquez pour ajouter
            </p>
            <div className="space-y-[0.8vh]">
              {available.map((p) => {
                const disabled =
                  activeSection === 'nouveautes' ? !canAddNouveaute : !canAddSecondary && p.id !== bestMain

                return (
                  <motion.div
                    key={p.id}
                    layout
                    className={`flex items-center gap-[1.1vh] p-[0.9vh] border border-border/50 transition-colors ${
                      disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer hover:border-gold/40 hover:bg-surface/30'
                    }`}
                    onClick={() => {
                      if (disabled) return
                      if (activeSection === 'nouveautes') addToNouveautes(p.id)
                      else if (!bestMain) setBestSellerMain(p.id)
                      else addBestSecondary(p.id)
                    }}
                  >
                    <div className="w-[10vh] h-[10vh] bg-surface rounded-sm overflow-hidden shrink-0">
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain p-0.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[1.5vh] font-semibold tracking-[.04em] text-cream truncate">{p.name}</p>
                      <p className="font-space text-[1.2vh] text-muted-dark tracking-[.06em]">{p.category}</p>
                    </div>
                    <span className="font-bebas text-[1.4vh] text-cream shrink-0">{p.price}€</span>
                  </motion.div>
                )
              })}
              {available.length === 0 && (
                <p className="font-space text-[0.9vh] text-muted-dark text-center py-[2.2vh] tracking-widest">
                  Tous les produits sont assignés
                </p>
              )}
            </div>

            {activeSection === 'bestsellers' && (
              <div className="mt-[1.9vh] pt-[1.5vh] border-t border-border">
                <p className="font-space text-[0.8vh] tracking-[.14em] text-muted-dark uppercase mb-[1.1vh]">
                  Définir comme principal
                </p>
                <p className="font-space text-[0.8vh] text-muted-darker leading-relaxed">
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
