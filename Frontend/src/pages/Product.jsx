import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { allProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

export default function Product() {
  const { id } = useParams()
  const product = allProducts.find((p) => p.id === Number(id))
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState(null)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-bebas text-[48px] text-cream mb-4">Produit introuvable</h2>
          <Link to="/shop" className="font-space text-[10px] tracking-[.2em] text-gold uppercase border-b border-gold pb-1">
            Retour à la boutique
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    const size = selectedSize || product.sizes?.[0] || 'M'
    addItem(product, size)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const related = allProducts.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4)

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="px-[52px] pt-6 pb-2 max-lg:px-7 max-md:px-4 max-md:pt-4">
        <div className="flex gap-2 items-center font-space text-[8px] tracking-[.14em] text-muted-dark uppercase">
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
          className="bg-surface flex items-center justify-center p-8 max-md:aspect-square"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain max-h-[600px]"
          />
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-16 py-16 flex flex-col justify-center max-lg:px-10 max-md:px-4 max-md:py-8"
        >
          {product.badge && (
            <span className={`inline-block self-start font-space text-[7px] tracking-[.14em] px-[10px] py-1 uppercase border mb-4 ${
              product.badge === 'new' ? 'border-gold text-gold' : 'border-[#333] text-[#555]'
            }`}>
              {product.badge === 'new' ? 'New' : 'Soldé'}
            </span>
          )}

          <p className="font-space text-[9px] tracking-[.2em] text-muted-dark uppercase mb-2">
            {product.subtitle}
          </p>

          <h1 className="font-bebas text-[clamp(40px,5vw,64px)] tracking-[.06em] text-cream leading-[.92] mb-4">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-8">
            <span className="font-bebas text-[32px] tracking-[.04em] text-cream">
              {product.price}€
            </span>
            {product.oldPrice && (
              <s className="font-bebas text-[22px] text-muted-darker">{product.oldPrice}€</s>
            )}
          </div>

          <p className="text-[12px] font-light text-muted leading-[2] tracking-[.06em] mb-8">
            {product.description}
          </p>

          {/* Colors */}
          <div className="mb-6">
            <p className="font-space text-[8px] tracking-[.18em] text-muted-dark uppercase mb-3">Couleur</p>
            <div className="flex gap-3">
              {product.colors?.map((color, i) => (
                <span
                  key={i}
                  className={`w-[22px] h-[22px] rounded-full border-2 cursor-pointer ${
                    i === 0 ? 'border-gold' : 'border-border-light'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-8">
            <p className="font-space text-[8px] tracking-[.18em] text-muted-dark uppercase mb-3">Taille</p>
            <div className="flex gap-2 flex-wrap">
              {product.sizes?.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-[10px] text-[10px] tracking-[.14em] uppercase border transition-all duration-200 cursor-pointer bg-transparent font-montserrat ${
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
            className={`w-full py-4 text-[10px] font-bold tracking-[.24em] uppercase border-none cursor-pointer transition-all duration-300 font-montserrat ${
              added
                ? 'bg-gold text-black'
                : 'bg-surface text-white hover:bg-[#333]'
            }`}
          >
            {added ? 'Ajouté au panier ✓' : 'Ajouter au panier'}
          </button>

          {/* Details */}
          <div className="mt-8 pt-6 border-t border-border">
            {['Confection européenne', 'Livraison offerte dès 150€', 'Retours gratuits sous 30 jours'].map((text, i) => (
              <div key={i} className="flex items-center gap-3 mb-3">
                <span className="w-1 h-1 bg-gold rounded-full" />
                <span className="text-[10px] font-light text-muted tracking-[.08em]">{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <>
          <div className="px-[52px] pt-16 pb-6 max-lg:px-7 max-md:px-4 max-md:pt-10 max-md:pb-4">
            <h2 className="font-bebas text-[36px] tracking-[.06em] text-cream">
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
  )
}
