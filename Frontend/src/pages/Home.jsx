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

export default function Home() {
  const [products, setProducts] = useState([])
  const [bestSellers, setBestSellers] = useState([])

  useEffect(() => {
    fetchItems().then((all) => {
      const nouveautes = all.filter((p) => p.badge === 'new')
      const featured = all.filter((p) => p.featured)
      const rest = all.filter((p) => p.badge !== 'new' && !p.featured)
      setProducts(nouveautes.length > 0 ? nouveautes : all.slice(0, 4))
      setBestSellers(featured.length > 0 ? featured : rest.slice(0, 3))
    }).catch(() => {})
  }, [])
  return (
    <>
      <Hero />
      <StatsBar />

      <SectionHeader title="Nouveautés" />
      <ProductGrid products={products.slice(0, 4)} />

      <SectionHeader title="Best Sellers" className="!pt-[2px]" />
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
