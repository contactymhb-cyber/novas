import ProductCard from './ProductCard'

export default function ProductGrid({ products, variant = 'default' }) {
  if (variant === 'featured') {
    return (
      <div className="grid grid-cols-[2fr_1fr_1fr] gap-px bg-surface-light mt-px max-lg:grid-cols-2 max-md:grid-cols-2">
        {products.map((product, i) => (
          <div key={product.id} className={i === 0 ? 'max-md:col-span-full' : ''}>
            <ProductCard product={product} featured={i === 0} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-4 gap-px bg-surface-light max-lg:grid-cols-2 max-md:grid-cols-2">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
