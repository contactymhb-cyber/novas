import Hero from '../components/Hero'
import StatsBar from '../components/StatsBar'
import SectionHeader from '../components/SectionHeader'
import ProductGrid from '../components/ProductGrid'
import Marquee from '../components/Marquee'
import Lookbook from '../components/Lookbook'
import Instagram from '../components/Instagram'
import Newsletter from '../components/Newsletter'
import { products, bestSellers } from '../data/products'

export default function Home() {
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
