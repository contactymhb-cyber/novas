import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { fetchItem, fetchItems } from '../api/items'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import ProductCard from '../components/ProductCard'
import AuthModal from '../components/AuthModal'

export default function Product() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const { isLoggedIn } = useAuth()
  const [selectedSize, setSelectedSize] = useState(null)
  const [added, setAdded] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchItem(id).then((p) => {
      setProduct(p)
      setLoading(false)
      fetchItems().then((all) => setRelated(all.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4)))
    }).catch(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="font-space text-[1.4vh] tracking-[.2em] text-muted uppercase animate-pulse">Chargement…</span>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-bebas text-[5.4vh] text-cream mb-[1.5vh]">Produit introuvable</h2>
          <Link to="/shop" className="font-space text-[1.4vh] tracking-[.2em] text-gold uppercase border-b border-gold pb-[0.3vh]">
            Retour à la boutique
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      setAuthOpen(true)
      return
    }
    const size = selectedSize || product.sizes?.[0] || 'M'
    addItem(product, size)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <>
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="px-[3.4vw] pt-[2.5vh] pb-[1vh] max-lg:px-[2.6vh] max-md:px-[1.9vh] max-md:pt-[2vh]">
        <div className="flex gap-[0.6vh] items-center font-space text-[1.2vh] tracking-[.14em] text-muted-dark uppercase">
          <Link to="/" className="hover:text-cream transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-cream transition-colors">Collections</Link>
          <span>/</span>
          <span className="text-cream">{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <div className="grid grid-cols-2 gap-px min-h-[70vh] max-md:grid-cols-1">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-surface flex items-center justify-center p-[3vh] max-md:aspect-square"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain max-h-[62vh]"
          />
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-[3.4vw] py-[3.4vw] flex flex-col justify-center max-lg:px-[2.8vw] max-md:px-[1.9vh] max-md:py-[4vh]"
        >
          {product.badge && (
            <span className={`inline-block self-start font-space text-[1.1vh] tracking-[.14em] px-[0.8vw] py-[0.5vh] uppercase border mb-[1.5vh] ${
              product.badge === 'new' ? 'border-gold text-gold' : 'border-[#333] text-[#555]'
            }`}>
              {product.badge === 'new' ? 'New' : 'Soldé'}
            </span>
          )}

          <p className="font-space text-[1.3vh] tracking-[.2em] text-muted-dark uppercase mb-[1vh]">
            {product.subtitle}
          </p>

          <h1 className="font-bebas text-[clamp(40px,5vw,64px)] tracking-[.06em] text-cream leading-[.92] mb-[1.5vh]">
            {product.name}
          </h1>

          <div className="flex items-center gap-[1vw] mb-[3vh]">
            <span className="font-bebas text-[3.6vh] tracking-[.04em] text-cream">
              {product.price}€
            </span>
            {product.oldPrice && (
              <s className="font-bebas text-[2.5vh] text-muted-darker">{product.oldPrice}€</s>
            )}
          </div>

          <p className="text-[1.6vh] font-light text-muted leading-loose tracking-[.06em] mb-[3vh]">
            {product.description}
          </p>

          {/* Colors */}
          <div className="mb-[2.5vh]">
            <p className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase mb-[1vh]">Couleur</p>
            <div className="flex gap-[1vh]">
              {product.colors?.map((color, i) => (
                <span
                  key={i}
                  className={`w-[2.5vh] h-[2.5vh] rounded-full border-2 cursor-pointer ${
                    i === 0 ? 'border-gold' : 'border-border-light'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-[3vh]">
            <p className="font-space text-[1.2vh] tracking-[.18em] text-muted-dark uppercase mb-[1vh]">Taille</p>
            <div className="flex gap-[0.6vw] flex-wrap">
              {product.sizes?.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-[1.2vw] py-[1.2vh] text-[1.4vh] tracking-[.14em] uppercase border transition-all duration-200 cursor-pointer bg-transparent font-montserrat ${
                    selectedSize === size
                      ? 'border-gold text-gold'
                      : 'border-border-light text-muted hover:border-cream hover:text-cream'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-[2vh] text-[1.4vh] font-bold tracking-[.24em] uppercase border-none cursor-pointer transition-all duration-300 font-montserrat ${
              added
                ? 'bg-gold text-black'
                : 'bg-surface text-white hover:bg-[#333]'
            }`}
          >
            {added ? 'Ajouté au panier ✓' : 'Ajouter au panier'}
          </button>

          {/* Details */}
          <div className="mt-[3vh] pt-[2.5vh] border-t border-border">
            {['Confection européenne', 'Livraison offerte dès 150€', 'Retours gratuits sous 30 jours'].map((text, i) => (
              <div key={i} className="flex items-center gap-[1vh] mb-[1vh]">
                <span className="w-[0.5vh] h-[0.5vh] bg-gold rounded-full" />
                <span className="text-[1.4vh] font-light text-muted tracking-[.08em]">{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <>
          <div className="px-[3.4vw] pt-[7vh] pb-[2.5vh] max-lg:px-[2.6vh] max-md:px-[1.9vh] max-md:pt-[4.5vh] max-md:pb-[2vh]">
            <h2 className="font-bebas text-[4vh] tracking-[.06em] text-cream">
              Vous aimerez aussi <em className="text-gold not-italic">—</em>
            </h2>
          </div>
          <div className="grid grid-cols-4 gap-px bg-surface-light max-lg:grid-cols-2 max-md:grid-cols-2">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </div>
    <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
