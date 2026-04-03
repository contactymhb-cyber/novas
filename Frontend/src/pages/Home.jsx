import { useState, useEffect } from 'react'
import Hero from '../components/Hero'
import StatsBar from '../components/StatsBar'
import SectionHeader from '../components/SectionHeader'
import ProductGrid from '../components/ProductGrid'
import Marquee from '../components/Marquee'
import Lookbook from '../components/Lookbook'
import Instagram from '../components/Instagram'
import Newsletter from '../components/Newsletter'
import { fetchItems } from '../api/items'
import { fetchSections } from '../api/boutique'

export default function Home() {
  const [products, setProducts] = useState([])
  const [bestSellers, setBestSellers] = useState([])
  const [allProducts, setAllProducts] = useState([])

  useEffect(() => {
    Promise.all([fetchItems(), fetchSections().catch(() => null)])
      .then(([all, sections]) => {
        setAllProducts(all)
        const byId = (id) => all.find((p) => p.id === id)

        if (sections && (sections.nouveautes.length > 0 || sections.bestsellers.main !== null)) {
          // Use persisted sections
          const nouveautes = sections.nouveautes.map(byId).filter(Boolean)
          setProducts(nouveautes.length > 0 ? nouveautes : all.filter((p) => p.badge === 'new').slice(0, 4))

          const bestItems = []
          if (sections.bestsellers.main) {
            const main = byId(sections.bestsellers.main)
            if (main) bestItems.push(main)
          }
          sections.bestsellers.secondary.forEach((id) => {
            const item = byId(id)
            if (item) bestItems.push(item)
          })
          setBestSellers(bestItems.length > 0 ? bestItems : all.filter((p) => p.featured).slice(0, 3))
        } else {
          // Fallback to badge/featured flags
          const nouveautes = all.filter((p) => p.badge === 'new')
          const featured = all.filter((p) => p.featured)
          const rest = all.filter((p) => p.badge !== 'new' && !p.featured)
          setProducts(nouveautes.length > 0 ? nouveautes : all.slice(0, 4))
          setBestSellers(featured.length > 0 ? featured : rest.slice(0, 3))
        }
      })
      .catch(() => {})
  }, [])
  return (
    <>
      <Hero />
      <StatsBar />

      <SectionHeader title="Nouveautés" />
      <ProductGrid products={products.slice(0, 4)} />

      <SectionHeader title="Best Sellers" className="pt-0.5!" />
      <ProductGrid products={bestSellers} variant="featured" />

      <Marquee />
      <Lookbook />

      <SectionHeader title="Toute la collection" />
      <ProductGrid products={products.slice(4)} />

      <Instagram />
      <Newsletter />
    </>
  )
}
